/* ═══════════════════════════════════════════════
   NovaBot — Motor NLP v4.0 (Sin API, 100% local)
   ═══════════════════════════════════════════════
   Mejoras v4.0:
   • Threshold dinámico por intent
   • Mejor manejo de queries de 1 solo token con typos
   • Slash commands (/ayuda, /temas, /tutorial, etc.)
   • Sinónimos ampliados del dominio
   • Sistema de feedback que ajusta scoring
   ═══════════════════════════════════════════════ */

const NLP_ENGINE = (function() {

  // ───────────────────────────────────────────────
  // 1. STOP WORDS
  // ───────────────────────────────────────────────
  const STOP_WORDS = new Set([
    'a','al','algo','algun','alguna','algunas','alguno','algunos',
    'ante','antes','aqui','asi','aun','cada','como','con','contra',
    'cual','cuales','cuando','cuanto','cuyo','de','del','desde',
    'donde','durante','e','el','ella','ellas','ellos','en','entre',
    'era','eran','eres','es','esa','esas','ese','eso','esos',
    'esta','estaba','estado','estan','estar','estas','este','esto',
    'estos','estoy','fue','fueron','fui','ha','habia','habian',
    'han','has','hasta','hay','la','las','le','les','lo','los',
    'me','mi','mis','mucho','muchos','muy','nada','ni','no',
    'nos','nosotras','nosotros','o','os','otra','otras','otro',
    'otros','para','pero','poco','por','porque','que','quien',
    'quienes','se','sea','sean','segun','sera','si','sido',
    'siendo','sin','sobre','sois','somos','son','soy','su',
    'sus','tal','tambien','tan','tanto','te','tiene','tienen',
    'tu','tus','un','una','unas','uno','unos','usted','va',
    'vamos','van','vosotras','vosotros','voy','y','ya','yo',
    'mio','mia','mias','mios','nuestro','nuestra',
    'mediante','cuanta','cuantos','cuantas',
    'pues','luego','entonces','ahora','ahi',
    'bien','mas'
  ]);

  // ───────────────────────────────────────────────
  // 2. SINÓNIMOS específicos del proyecto
  // ───────────────────────────────────────────────
  const SYNONYMS = {
    'nova': ['nova','lobo','mascota','protagonista','isti','istii'],
    'rabbit': ['rabbit','conejo','compañero','amigo','rabit'],
    'novablocks': ['novablocks','aplicacion','app','proyecto','programa','software','novablock','novabloks','novablocs'],
    'entorno': ['entorno','recorrido','mundo','escenario','ambiente','oficina','departamento','edificio'],
    'nivel': ['nivel','reto','desafio','prueba','etapa','fase','pantalla','mision'],
    'funcionar': ['funcionar','funciona','sirve','hace','opera','trabaja'],
    'crear': ['crear','creo','hizo','realizo','construyo','desarrollo','modelo','diseno'],
    'mover': ['mover','moverse','desplazar','caminar','navegar','recorrer','explorar'],
    'programacion': ['programacion','programar','codigo','codificar','coding'],
    'bloque': ['bloque','bloques','pieza','piezas','cuadro','cuadros'],
    'bucle': ['bucle','bucles','loop','loops','ciclo','ciclos','repeticion','repeticiones'],
    'condicion': ['condicion','condicional','condicionales','if','decision','logica'],
    'pared': ['pared','muro','paredes','muros'],
    'joystick': ['joystick','joysticks','control','controles','palanca','palancas','mando','mandos'],
    'sonido': ['sonido','audio','ruido','musica','efectos','sonidos','ambiental'],
    'camara': ['camara','cam','vista','perspectiva'],
    'buap': ['buap','benemerita','universidad'],
    'istii': ['istii','isti','ingenieria'],
    'hola': ['hola','hi','hey','saludos','buenas'],
    'gracias': ['gracias','thanks','agradecido','agradezco']
  };

  const SYNONYM_MAP = {};
  for (const [canonical, words] of Object.entries(SYNONYMS)) {
    for (const word of words) SYNONYM_MAP[word] = canonical;
  }

  // ───────────────────────────────────────────────
  // 3. NORMALIZACIÓN
  // ───────────────────────────────────────────────
  function normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:"'()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(text) {
    return normalize(text).split(' ').filter(t => t.length > 0);
  }

  function removeStopWords(tokens) {
    return tokens.filter(t => !STOP_WORDS.has(t));
  }

  // ───────────────────────────────────────────────
  // 4. STEMMING
  // ───────────────────────────────────────────────
  function stem(word) {
    if (word.length < 4) return word;
    const suffixes = [
      'ciones','amientos','amiento','imiento',
      'amente','andola','andole','andome',
      'ables','ibles','isimo','isima',
      'ando','iendo','ados','adas','idos','idas',
      'mente','idad',
      'ado','ada','ido','ida','oso','osa',
      'ar','er','ir','as','es','os','an','en',
      'a','e','o','s'
    ];
    for (const suf of suffixes) {
      if (word.length > suf.length + 2 && word.endsWith(suf)) {
        return word.slice(0, -suf.length);
      }
    }
    return word;
  }

  function applySynonyms(tokens) {
    return tokens.map(t => SYNONYM_MAP[t] || t);
  }

  function processText(text) {
    const tokens = tokenize(text);
    const noStop = removeStopWords(tokens);
    const synonyms = applySynonyms(noStop);
    const stems = synonyms.map(stem);
    return {
      original: text,
      normalized: normalize(text),
      tokens, filtered: noStop, synonyms, stems
    };
  }

  // ───────────────────────────────────────────────
  // 5. LEVENSHTEIN
  // ───────────────────────────────────────────────
  function levenshtein(a, b) {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
    for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }
    return matrix[b.length][a.length];
  }

  function similarity(a, b) {
    const longest = Math.max(a.length, b.length);
    if (longest === 0) return 1.0;
    return (longest - levenshtein(a, b)) / longest;
  }

  // ───────────────────────────────────────────────
  // 6. INTENT DETECTION
  // ───────────────────────────────────────────────
  const INTENT_PATTERNS = {
    greeting: ['hola','hi','hey','buenos dias','buenas tardes','buenas noches','saludos','que tal'],
    farewell: ['adios','chao','hasta luego','nos vemos','bye','me voy','hasta pronto'],
    thanks: ['gracias','muchas gracias','te agradezco','thanks'],
    help: ['en que me puedes ayudar','que sabes hacer','como funcionas','que puedes responder','ayudame'],
    confused: ['no entiendo','no comprendo','no se a que te refieres','estoy confundido']
  };

  function detectIntent(text) {
    const norm = normalize(text);
    for (const [intent, patterns] of Object.entries(INTENT_PATTERNS)) {
      for (const pattern of patterns) {
        if (norm.includes(pattern)) return intent;
      }
    }
    return 'question';
  }

  // ───────────────────────────────────────────────
  // 7. SLASH COMMANDS
  // ───────────────────────────────────────────────
  const SLASH_COMMANDS = {
    '/ayuda':'help','/help':'help',
    '/temas':'topics','/topics':'topics',
    '/tutorial':'tutorial',
    '/limpiar':'clear','/clear':'clear',
    '/exportar':'export','/export':'export',
    '/favoritos':'favorites',
    '/stats':'stats','/estadisticas':'stats',
    '/config':'config','/configuracion':'config'
  };

  function detectSlashCommand(text) {
    const trimmed = text.trim().toLowerCase();
    if (!trimmed.startsWith('/')) return null;
    const firstWord = trimmed.split(' ')[0];
    return SLASH_COMMANDS[firstWord] || null;
  }

  // ───────────────────────────────────────────────
  // 8. BÚSQUEDA con scoring inteligente
  // ───────────────────────────────────────────────
  function searchBestMatch(userQuery, knowledgeBase) {
    const processed = processText(userQuery);
    const userTokens = processed.synonyms;
    const userStems = processed.stems;
    if (userTokens.length === 0) return null;

    const tokenCount = userTokens.length;
    const shortQueryBonus = tokenCount <= 2 ? 2.5 : 1.0;
    const singleTokenBonus = tokenCount === 1 ? 3.0 : 1.0;

    let bestEntry = null;
    let bestScore = 0;

    for (const entry of knowledgeBase) {
      let score = 0;
      const feedbackBoost = getFeedbackBoost(entry);

      for (const keyword of entry.keywords) {
        const kwNorm = normalize(keyword);
        const kwTokens = tokenize(kwNorm).filter(t => !STOP_WORDS.has(t));
        const kwStems = kwTokens.map(stem);

        if (processed.normalized.includes(kwNorm)) {
          score += keyword.split(' ').length * 5;
        }

        for (const userTok of userTokens) {
          for (const kwTok of kwTokens) {
            if (userTok === kwTok) {
              score += 2 * singleTokenBonus;
            } else if (userTok.length > 3 && kwTok.length > 3) {
              const sim = similarity(userTok, kwTok);
              if (sim >= 0.85) score += 1.5 * shortQueryBonus * singleTokenBonus;
              else if (sim >= 0.75) score += 0.8 * shortQueryBonus;
              else if (sim >= 0.70 && tokenCount === 1) score += 0.6 * singleTokenBonus;
            }
          }
        }

        for (const userStem of userStems) {
          for (const kwStem of kwStems) {
            if (userStem === kwStem && userStem.length >= 3) score += 1;
          }
        }
      }

      score *= feedbackBoost;

      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    return { entry: bestEntry, score: bestScore };
  }

  // ───────────────────────────────────────────────
  // 9. FEEDBACK SYSTEM
  // ───────────────────────────────────────────────
  function getFeedbackData() {
    try {
      const data = localStorage.getItem('novabot_feedback_v4');
      return data ? JSON.parse(data) : {};
    } catch { return {}; }
  }

  function saveFeedbackData(data) {
    try { localStorage.setItem('novabot_feedback_v4', JSON.stringify(data)); } catch {}
  }

  function recordFeedback(entryId, isPositive) {
    const data = getFeedbackData();
    if (!data[entryId]) data[entryId] = { positive: 0, negative: 0 };
    if (isPositive) data[entryId].positive++;
    else data[entryId].negative++;
    saveFeedbackData(data);
  }

  function getFeedbackBoost(entry) {
    const id = entry.keywords.slice(0, 3).join('|');
    const data = getFeedbackData();
    const entryData = data[id];
    if (!entryData) return 1.0;
    const net = entryData.positive - entryData.negative;
    return Math.max(0.5, Math.min(1.5, 1 + net * 0.1));
  }

  function getEntryId(entry) {
    return entry.keywords.slice(0, 3).join('|');
  }

  // ───────────────────────────────────────────────
  // 10. CONTEXTO
  // ───────────────────────────────────────────────
  let conversationContext = { lastTopic: null, lastTopicTime: 0, recentTopics: [] };

  function updateContext(topic) {
    if (topic) {
      conversationContext.lastTopic = topic;
      conversationContext.lastTopicTime = Date.now();
      conversationContext.recentTopics.unshift(topic);
      if (conversationContext.recentTopics.length > 5) conversationContext.recentTopics.pop();
    }
  }

  function getContext() {
    if (Date.now() - conversationContext.lastTopicTime > 120000) {
      conversationContext.lastTopic = null;
    }
    return conversationContext;
  }

  function resetContext() {
    conversationContext = { lastTopic: null, lastTopicTime: 0, recentTopics: [] };
  }

  // ───────────────────────────────────────────────
  // 11. FOLLOW-UP DETECTION
  // ───────────────────────────────────────────────
  const FOLLOWUP_INDICATORS = [
    'y eso','y como','y porque','y para que','y que mas',
    'cuentame mas','dime mas','explicame mejor','pero como',
    'eso como','mas detalles','profundiza','amplia',
    'a que te refieres','que quieres decir'
  ];

  function isFollowUp(text) {
    const norm = normalize(text);
    const domainWords = ['novablocks','nova','rabbit','entorno','nivel','bucle',
                         'condicion','joystick','unity','blender','oficina',
                         'pared','bloque','avanzar','meta','cuarto','sonido',
                         'requerimientos','menu','istii','buap'];
    if (domainWords.some(w => norm.includes(w))) return false;
    if (FOLLOWUP_INDICATORS.some(ind => norm.includes(ind))) return true;
    const tokens = tokenize(text);
    const meaningful = removeStopWords(tokens);
    if (meaningful.length <= 1 && text.length < 25) return true;
    return false;
  }

  // API PÚBLICA
  return {
    normalize, tokenize, processText,
    detectIntent, detectSlashCommand,
    searchBestMatch, similarity, levenshtein,
    isFollowUp,
    updateContext, getContext, resetContext,
    recordFeedback, getFeedbackData, getEntryId,
    STOP_WORDS, SYNONYMS
  };

})();

if (typeof window !== 'undefined') window.NLP_ENGINE = NLP_ENGINE;
