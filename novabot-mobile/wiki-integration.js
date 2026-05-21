/* ═══════════════════════════════════════════════
   NovaBot — Wikipedia Integration v1.0
   ═══════════════════════════════════════════════
   API pública y gratuita de Wikipedia en español.
   Sin API key. Sin límite estricto.
   
   Endpoint: https://es.wikipedia.org/api/rest_v1/page/summary/{topic}
   ═══════════════════════════════════════════════ */

const WIKI_INTEGRATION = (function() {

  const WIKI_BASE = 'https://es.wikipedia.org/api/rest_v1/page/summary/';
  const WIKI_SEARCH = 'https://es.wikipedia.org/w/api.php';
  const CACHE_KEY = 'novabot_wiki_cache_v1';
  const CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 días

  // Términos técnicos relevantes al proyecto que SÍ aceptamos buscar
  const TECHNICAL_WHITELIST = [
    'unity', 'blender', 'c#', 'csharp', 'fbx', 'opengl', 'directx',
    'javascript', 'python', 'java', 'kotlin', 'swift',
    'android', 'ios', 'pwa', 'progressive web app',
    'realidad virtual', 'realidad aumentada', 'realidad mixta',
    'inteligencia artificial', 'machine learning', 'deep learning',
    'algoritmo', 'estructura de datos', 'arreglo', 'lista enlazada',
    'pila', 'cola', 'arbol', 'grafo', 'hash',
    'programacion orientada a objetos', 'poo', 'encapsulamiento',
    'herencia', 'polimorfismo', 'interfaz', 'abstraccion',
    'compilador', 'interprete', 'bytecode',
    'gpu', 'cpu', 'ram', 'rom', 'ssd',
    'opengl es', 'vulkan', 'directx', 'metal',
    'shader', 'render', 'renderizado', 'pipeline grafico',
    'mesh', 'malla 3d', 'poligono', 'textura', 'mapeo uv',
    'rigging', 'esqueleto', 'animacion', 'keyframe',
    'colision', 'fisica', 'gravedad', 'rigidbody',
    'inteligencia artificial', 'redes neuronales',
    'scratch', 'app inventor', 'blockly',
    'github', 'git', 'control de versiones',
    'agile', 'scrum', 'devops',
    'figma', 'photoshop', 'illustrator',
    'css', 'html', 'react', 'angular', 'vue',
    'docker', 'kubernetes', 'cloud computing',
    'sql', 'mysql', 'mongodb', 'postgresql',
    'ciberseguridad', 'criptografia', 'hash',
    'iot', 'internet de las cosas', 'arduino', 'raspberry pi'
  ];

  // ───────────────────────────────────────────────
  // Cache en localStorage
  // ───────────────────────────────────────────────
  function getCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  }

  function saveCache(cache) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch {}
  }

  function getCached(query) {
    const cache = getCache();
    const entry = cache[query];
    if (!entry) return null;
    if (Date.now() - entry.t > CACHE_TTL) {
      delete cache[query];
      saveCache(cache);
      return null;
    }
    return entry.data;
  }

  function setCached(query, data) {
    const cache = getCache();
    cache[query] = { t: Date.now(), data };
    // Limitar a 50 entradas
    const keys = Object.keys(cache);
    if (keys.length > 50) {
      const oldest = keys.sort((a, b) => cache[a].t - cache[b].t)[0];
      delete cache[oldest];
    }
    saveCache(cache);
  }

  // ───────────────────────────────────────────────
  // Verificar si el término es válido para buscar en Wiki
  // ───────────────────────────────────────────────
  function isTechnicalTerm(query) {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    return TECHNICAL_WHITELIST.some(term => {
      const t = term.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return q.includes(t) || t.includes(q);
    });
  }

  // Extrae el término más relevante para buscar
  function extractTopic(userQuery) {
    const q = userQuery.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:"']/g, '');

    // Buscar el término técnico más largo dentro de la query
    let bestMatch = null;
    let bestLen = 0;
    for (const term of TECHNICAL_WHITELIST) {
      const t = term.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (q.includes(t) && t.length > bestLen) {
        bestMatch = term;
        bestLen = t.length;
      }
    }
    return bestMatch;
  }

  // ───────────────────────────────────────────────
  // Llamada a la API REST de Wikipedia
  // ───────────────────────────────────────────────
  async function fetchSummary(topic) {
    // Capitalizar primera letra (Wikipedia es case-sensitive en el path)
    const formatted = topic.charAt(0).toUpperCase() + topic.slice(1);
    const encoded = encodeURIComponent(formatted.replace(/ /g, '_'));
    const url = WIKI_BASE + encoded;

    try {
      const response = await fetch(url, {
        headers: { 'Accept': 'application/json' },
        // Cache del navegador como respaldo
        cache: 'default'
      });
      if (!response.ok) return null;
      const data = await response.json();
      if (data.type === 'disambiguation' || !data.extract) return null;
      return {
        title: data.title,
        extract: data.extract,
        thumbnail: data.thumbnail ? data.thumbnail.source : null,
        url: data.content_urls ? data.content_urls.desktop.page : null
      };
    } catch (err) {
      console.warn('Wikipedia fetch error:', err);
      return null;
    }
  }

  // ───────────────────────────────────────────────
  // Función pública: intenta enriquecer una pregunta
  // que no fue resuelta por el banco local
  // ───────────────────────────────────────────────
  async function tryEnrich(userQuery) {
    if (!isTechnicalTerm(userQuery)) return null;

    const topic = extractTopic(userQuery);
    if (!topic) return null;

    // Cache
    const cached = getCached(topic);
    if (cached) return formatResponse(cached, topic);

    // Sin internet → no podemos buscar
    if (!navigator.onLine) return null;

    const result = await fetchSummary(topic);
    if (!result) return null;

    setCached(topic, result);
    return formatResponse(result, topic);
  }

  function formatResponse(data, topic) {
    // Limitar a 2-3 oraciones para que sea breve
    const sentences = data.extract.split('. ').slice(0, 3).join('. ');
    const extract = sentences.endsWith('.') ? sentences : sentences + '.';

    return {
      isWiki: true,
      topic,
      formatted: `📘 RESPUESTA DIRECTA\n\n${extract}\n\n🔗 FUENTE\n\nEsta información proviene de **Wikipedia en español**. ${data.url ? `Puedes leer más en: ${data.url}` : ''}\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se usa ${data.title} en NovaBlocks?\n▶ ¿Qué tecnologías usa NovaBlocks?\n▶ ¿Qué es NovaBlocks?`,
      raw: data
    };
  }

  // ───────────────────────────────────────────────
  // API PÚBLICA
  // ───────────────────────────────────────────────
  return {
    tryEnrich,
    isTechnicalTerm,
    extractTopic,
    clearCache: () => { try { localStorage.removeItem(CACHE_KEY); } catch {} }
  };

})();

if (typeof window !== 'undefined') window.WIKI_INTEGRATION = WIKI_INTEGRATION;
