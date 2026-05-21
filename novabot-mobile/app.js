/* ═══════════════════════════════════════════════
   NovaBot Mobile v4.0 — Frontend completo
   ═══════════════════════════════════════════════
   • NLP local + Wikipedia opcional
   • Historial persistente
   • Favoritos + Feedback
   • Slash commands
   • Tutorial guiado
   • Exportar / Compartir
   • Modo oscuro + 4 temas
   • Tamaño de fuente
   ═══════════════════════════════════════════════ */

(function() {
'use strict';

// ───────────────────────────────────────────────
// CONSTANTES
// ───────────────────────────────────────────────
const STORAGE = {
  HISTORY: 'novabot_history_v4',
  LEVEL: 'novabot_user_level_v4',
  THEME: 'novabot_theme_v4',
  ACCENT: 'novabot_accent_v4',
  FONT: 'novabot_font_v4',
  FAVORITES: 'novabot_favorites_v4',
  STATS: 'novabot_stats_v4',
  TUTORIAL_DONE: 'novabot_tutorial_v4'
};

const MAX_HISTORY = 50;

const SLASH_HELP = [
  { cmd: '/ayuda', desc: 'Ver todos los comandos' },
  { cmd: '/temas', desc: 'Ver temas disponibles' },
  { cmd: '/tutorial', desc: 'Tutorial guiado paso a paso' },
  { cmd: '/limpiar', desc: 'Nueva conversación' },
  { cmd: '/exportar', desc: 'Exportar conversación' },
  { cmd: '/favoritos', desc: 'Ver favoritos' },
  { cmd: '/stats', desc: 'Estadísticas de uso' },
  { cmd: '/config', desc: 'Configuración' }
];

// ───────────────────────────────────────────────
// ESTADO GLOBAL
// ───────────────────────────────────────────────
let conversationHistory = [];
let isLoading = false;
let currentUtterance = null;
let tutorialStep = 0;
let tutorialActive = false;

const TUTORIAL_STEPS = [
  {
    msg: '👋 ¡Empecemos el tutorial!\n\nVoy a guiarte por los temas principales del proyecto NovaBlocks. Te haré preguntas y tú elige las opciones que aparecen.\n\nPrimero: **¿Qué quieres aprender primero?**',
    suggestions: ['¿Qué es NovaBlocks?', '¿Quiénes son Nova y Rabbit?', '¿Cómo funciona el Entorno Virtual?']
  },
  {
    msg: 'Excelente. Ahora veamos algo más técnico:',
    suggestions: ['¿Qué tecnologías usa?', '¿Cómo funcionan los joysticks?', '¿Qué es Unity?']
  },
  {
    msg: 'Vamos a los niveles del juego:',
    suggestions: ['¿Cómo es el Nivel 1?', '¿Cómo es el Nivel 2?', '¿Cómo es el Nivel 3?']
  },
  {
    msg: '¡Casi terminamos! Pregúntame sobre los conceptos de programación:',
    suggestions: ['¿Qué es un bucle?', '¿Qué es un algoritmo?', '¿Qué es una condición?']
  }
];

// ───────────────────────────────────────────────
// REFERENCIAS DOM
// ───────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const chatMessages = $('chatMessages');
const inputField = $('inputField');
const sendBtn = $('sendBtn');
const micBtn = $('micBtn');
const typingIndicator = $('typingIndicator');
const typingText = $('typingText');
const suggestionsContainer = $('suggestionsContainer');
const slashHints = $('slashHints');
const toastContainer = $('toastContainer');

// ───────────────────────────────────────────────
// INICIALIZACIÓN
// ───────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  loadPreferences();
  loadHistory();
  setupEventListeners();
  setupSpeechRecognition();
  setupKeyboardShortcuts();
  setupModals();
  incrementStat('sessionsStarted');
});

// ───────────────────────────────────────────────
// PREFERENCIAS (tema, acento, fuente)
// ───────────────────────────────────────────────
function loadPreferences() {
  const theme = localStorage.getItem(STORAGE.THEME) || 'auto';
  const accent = localStorage.getItem(STORAGE.ACCENT) || 'cyan';
  const font = localStorage.getItem(STORAGE.FONT) || 'md';

  applyTheme(theme);
  applyAccent(accent);
  applyFont(font);

  // Actualizar selección visual en modal (cuando se abra)
  setTimeout(() => {
    document.querySelectorAll('[data-theme]').forEach(b => {
      b.classList.toggle('active', b.dataset.theme === theme);
    });
    document.querySelectorAll('[data-accent]').forEach(b => {
      b.classList.toggle('active', b.dataset.accent === accent);
    });
    document.querySelectorAll('[data-font]').forEach(b => {
      b.classList.toggle('active', b.dataset.font === font);
    });
  }, 0);
}

function applyTheme(theme) {
  if (theme === 'auto') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
  localStorage.setItem(STORAGE.THEME, theme);
}

function applyAccent(accent) {
  if (accent === 'cyan') {
    document.documentElement.removeAttribute('data-accent');
  } else {
    document.documentElement.setAttribute('data-accent', accent);
  }
  localStorage.setItem(STORAGE.ACCENT, accent);
}

function applyFont(font) {
  if (font === 'md') {
    document.documentElement.removeAttribute('data-font');
  } else {
    document.documentElement.setAttribute('data-font', font);
  }
  localStorage.setItem(STORAGE.FONT, font);
}

// ───────────────────────────────────────────────
// HISTORIAL
// ───────────────────────────────────────────────
function saveHistory() {
  try {
    const toSave = conversationHistory.slice(-MAX_HISTORY);
    localStorage.setItem(STORAGE.HISTORY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('No se pudo guardar historial:', e);
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE.HISTORY);
    const stored = raw ? JSON.parse(raw) : [];

    if (stored && stored.length > 0) {
      conversationHistory = stored;
      // Restaurar UI silenciosamente
      stored.forEach(msg => appendMessage(msg.role, msg.content, true));
      // Sugerencias contextuales
      const last = stored[stored.length - 1];
      if (last.role === 'assistant') extractAndRenderSuggestions(last.content);
      else renderDefaultSuggestions();
    } else {
      initializeChat();
    }
  } catch (e) {
    console.warn('No se pudo cargar historial:', e);
    initializeChat();
  }
}

function clearHistory() {
  conversationHistory = [];
  chatMessages.innerHTML = '';
  suggestionsContainer.innerHTML = '';
  try { localStorage.removeItem(STORAGE.HISTORY); } catch {}
  if (window.NLP_ENGINE) window.NLP_ENGINE.resetContext();
}

function initializeChat() {
  const welcome = `👋 ¡Bienvenido a **NovaBlocks**!

Soy **NovaBot**, tu asistente virtual del proyecto educativo de la carrera **ISTII** — Ingeniería en Sistemas y Tecnologías de la Información Industrial, **BUAP · Centro Regional San José Chiapa**.

Puedo ayudarte con:

📘 Cómo funciona NovaBlocks y su menú
🌐 El **Entorno Virtual** (oficina de TI en primera persona)
🐺 Los personajes **Nova** y **Rabbit**
🧩 Los niveles de programación en las paredes
🔧 Tecnologías: Unity, Blender, C#, FBX

**Tips:**
🎙️ Toca el micrófono para hablarme
🔊 Toca el altavoz en mis respuestas para escucharlas
⌨️ Escribe \`/\` para ver comandos rápidos

¿En qué nivel de aprendizaje te encuentras?`;

  appendMessage('assistant', welcome);
  conversationHistory.push({ role: 'assistant', content: welcome, t: Date.now() });
  saveHistory();
  renderSuggestions([
    '🟢 Soy principiante',
    '🔵 Tengo conocimientos medios',
    '🟣 Soy usuario técnico'
  ]);
}

function renderDefaultSuggestions() {
  renderSuggestions([
    '¿Qué es NovaBlocks?',
    '¿Quiénes son Nova y Rabbit?',
    '¿Cómo funciona el Entorno Virtual?'
  ]);
}

// ───────────────────────────────────────────────
// EVENT LISTENERS
// ───────────────────────────────────────────────
function setupEventListeners() {
  sendBtn.addEventListener('click', handleSend);

  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      hideSlashHints();
      handleSend();
    } else if (e.key === 'Escape') {
      hideSlashHints();
    }
  });

  inputField.addEventListener('input', () => {
    const val = inputField.value;
    if (val.startsWith('/')) showSlashHints(val);
    else hideSlashHints();
  });

  inputField.addEventListener('blur', () => {
    // Pequeño delay para permitir clic en hint
    setTimeout(() => hideSlashHints(), 200);
  });

  // Header buttons
  $('searchBtn').addEventListener('click', () => openModal('searchModal'));
  $('favBtn').addEventListener('click', () => { renderFavorites(); openModal('favModal'); });
  $('menuBtn').addEventListener('click', () => openModal('menuModal'));
}

// ───────────────────────────────────────────────
// SLASH HINTS
// ───────────────────────────────────────────────
function showSlashHints(query) {
  const q = query.toLowerCase();
  const matches = SLASH_HELP.filter(s => s.cmd.startsWith(q) || q === '/');
  if (matches.length === 0) {
    hideSlashHints();
    return;
  }
  slashHints.innerHTML = '';
  matches.forEach(s => {
    const div = document.createElement('div');
    div.className = 'slash-hint';
    div.innerHTML = `<span class="slash-hint-cmd">${s.cmd}</span><span class="slash-hint-desc">${s.desc}</span>`;
    div.addEventListener('click', () => {
      inputField.value = s.cmd;
      hideSlashHints();
      handleSend();
    });
    slashHints.appendChild(div);
  });
  slashHints.hidden = false;
}

function hideSlashHints() {
  slashHints.hidden = true;
}

// ───────────────────────────────────────────────
// ENVÍO DE MENSAJES
// ───────────────────────────────────────────────
async function handleSend() {
  const text = inputField.value.trim();
  if (!text || isLoading) return;

  inputField.value = '';
  hideSlashHints();
  suggestionsContainer.innerHTML = '';

  appendMessage('user', text);
  conversationHistory.push({ role: 'user', content: text, t: Date.now() });
  saveHistory();
  incrementStat('messagesAsked');

  setLoading(true);

  // Pequeño delay para simular pensar
  await sleep(300 + Math.random() * 300);

  try {
    // 1) Slash command?
    const cmd = window.NLP_ENGINE && window.NLP_ENGINE.detectSlashCommand(text);
    if (cmd) {
      setLoading(false);
      handleSlashCommand(cmd);
      return;
    }

    // 2) Tutorial activo?
    if (tutorialActive) {
      const handled = handleTutorialStep(text);
      if (handled) { setLoading(false); return; }
    }

    // 3) Detección de nivel
    const lower = text.toLowerCase();
    if (lower.includes('principiante') || lower.includes('🟢')) {
      localStorage.setItem(STORAGE.LEVEL, 'beginner');
      respond(NOVABOT_DATA.welcomePrincipiante);
      return;
    }
    if (lower.includes('medio') || lower.includes('intermedio') || lower.includes('🔵')) {
      localStorage.setItem(STORAGE.LEVEL, 'medium');
      respond(NOVABOT_DATA.welcomeMedio);
      return;
    }
    if ((lower.includes('tecnico') || lower.includes('técnico') || lower.includes('avanzado') || lower.includes('🟣')) && !lower.includes('nivel tecnico')) {
      localStorage.setItem(STORAGE.LEVEL, 'tech');
      respond(NOVABOT_DATA.welcomeTecnico);
      return;
    }

    // 4) Intent puro (saludo, despedida, gracias, ayuda)
    const intent = window.NLP_ENGINE && window.NLP_ENGINE.detectIntent(text);
    const intentResponse = getIntentResponse(intent, text);

    // 5) Búsqueda en banco local
    const match = window.NLP_ENGINE && window.NLP_ENGINE.searchBestMatch(text, NOVABOT_DATA.responses);
    const scoreThreshold = 2.0;

    if (match && match.entry && match.score >= scoreThreshold) {
      // Match local fuerte
      respond(match.entry.response, match.entry);
      window.NLP_ENGINE.updateContext(window.NLP_ENGINE.getEntryId(match.entry));
      return;
    }

    // 6) Si el intent es puro y el match es débil, devolver intent
    if (intentResponse && intent !== 'question') {
      respond(intentResponse);
      return;
    }

    // 7) Intentar Wikipedia para términos técnicos
    if (window.WIKI_INTEGRATION && navigator.onLine) {
      typingText.textContent = 'Buscando en Wikipedia...';
      const wiki = await window.WIKI_INTEGRATION.tryEnrich(text);
      typingText.textContent = 'Escribiendo...';
      if (wiki) {
        respond(wiki.formatted);
        incrementStat('wikiQueries');
        return;
      }
    }

    // 8) Match local débil como respaldo
    if (match && match.entry && match.score >= 1.0) {
      respond(match.entry.response, match.entry);
      return;
    }

    // 9) Fallback
    respond(NOVABOT_DATA.default);
  } catch (err) {
    console.error('Error:', err);
    appendMessage('assistant', `⚠ Error inesperado: ${err.message}`);
  } finally {
    setLoading(false);
  }
}

function respond(text, sourceEntry = null) {
  conversationHistory.push({
    role: 'assistant',
    content: text,
    t: Date.now(),
    entryId: sourceEntry ? window.NLP_ENGINE.getEntryId(sourceEntry) : null
  });
  saveHistory();
  appendMessage('assistant', text, false, sourceEntry);
  extractAndRenderSuggestions(text);
  incrementStat('messagesAnswered');
}

function getIntentResponse(intent, originalText) {
  switch(intent) {
    case 'greeting':
      return '📘 RESPUESTA DIRECTA\n\n¡Hola! 👋 Soy **NovaBot**, tu asistente virtual del proyecto NovaBlocks.\n\n🔗 EN NOVABLOCKS\n\nPuedo responderte sobre el proyecto, sus personajes Nova y Rabbit, el Entorno Virtual, los niveles de programación y las tecnologías usadas.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es NovaBlocks?\n▶ ¿Quiénes son Nova y Rabbit?\n▶ ¿Cómo funciona el Entorno Virtual?';
    case 'farewell':
      return '📘 RESPUESTA DIRECTA\n\n¡Hasta luego! 👋 Fue un gusto ayudarte.\n\nSi vuelves después, recuerda que tu historial queda guardado y podemos retomar donde lo dejamos.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ Una pregunta más antes de irme\n▶ Ver mis favoritos\n▶ Mis estadísticas';
    case 'thanks':
      return '📘 RESPUESTA DIRECTA\n\n¡Con mucho gusto! 😊 Para eso estoy aquí.\n\n🔗 EN NOVABLOCKS\n\nSi tienes más dudas sobre cualquier aspecto del proyecto, no dudes en preguntarme. También puedes usar el botón 👍 en mis respuestas para indicarme cuáles te fueron útiles.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué tecnologías usa NovaBlocks?\n▶ ¿Cómo se diseñaron Nova y Rabbit?\n▶ ¿Qué nivel es más difícil?';
    case 'help':
      return '📘 RESPUESTA DIRECTA\n\nClaro, te muestro lo que puedo hacer.\n\n🔗 EN NOVABLOCKS\n\n**Temas que conozco:**\n- El proyecto NovaBlocks (qué es, cómo funciona)\n- El Entorno Virtual y la oficina de TI\n- Los personajes Nova (lobo) y Rabbit (conejo)\n- Los niveles 1, 2 y 3 con sus diferencias\n- Bloques, bucles y condiciones\n- Tecnologías: Unity, Blender, C#, FBX\n- Conceptos de programación básicos\n\n**Comandos rápidos:**\n- `/temas` — Lista de temas\n- `/tutorial` — Tutorial guiado paso a paso\n- `/favoritos` — Respuestas guardadas\n- `/exportar` — Exportar la conversación\n- `/limpiar` — Iniciar nueva conversación\n\n**Otras funciones:**\n🎙️ Hablar con voz (botón del micrófono)\n🔊 Escuchar respuestas (botón en cada respuesta)\n⭐ Guardar respuestas en favoritos\n👍 👎 Dar feedback para mejorar resultados\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ Empezar tutorial guiado\n▶ ¿Qué es NovaBlocks?\n▶ Ver todos los temas';
    case 'confused':
      return '📘 RESPUESTA DIRECTA\n\nNo te preocupes, vamos paso a paso. 🙂\n\nPuedes hacerme preguntas en lenguaje natural — por ejemplo: "¿qué es el Entorno Virtual?", "¿cómo funcionan los joysticks?", o simplemente "explícame los niveles".\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ Empezar tutorial guiado\n▶ Ver todos los temas disponibles\n▶ ¿Qué es NovaBlocks?';
    default:
      return null;
  }
}

// ───────────────────────────────────────────────
// SLASH COMMANDS
// ───────────────────────────────────────────────
function handleSlashCommand(cmd) {
  switch(cmd) {
    case 'help':
      respond(getIntentResponse('help', '/ayuda'));
      break;
    case 'topics':
      respond(getTopicsList());
      break;
    case 'tutorial':
      startTutorial();
      break;
    case 'clear':
      if (confirm('¿Iniciar una nueva conversación? Se perderá el historial.')) {
        stopSpeaking();
        clearHistory();
        initializeChat();
        showToast('Conversación reiniciada', 'success');
      }
      break;
    case 'export':
      exportConversation('txt');
      break;
    case 'favorites':
      renderFavorites();
      openModal('favModal');
      break;
    case 'stats':
      renderStats();
      openModal('statsModal');
      break;
    case 'config':
      openModal('menuModal');
      break;
  }
}

function getTopicsList() {
  return `📘 RESPUESTA DIRECTA

Estos son todos los temas que conozco sobre **NovaBlocks**:

🔗 EN NOVABLOCKS

**🎮 El proyecto**
- ¿Qué es NovaBlocks?
- Menú principal (Entorno Virtual + Requerimientos)
- Tecnologías usadas

**🌐 Entorno Virtual**
- Oficina de TI en primera persona
- Joysticks virtuales (movimiento + cámara)
- Sonido ambiental
- Cuartos y departamentos

**🐺 Personajes**
- Nova (el lobo protagonista)
- Rabbit (el conejo compañero)
- Modelado en Blender

**🧩 Niveles**
- Nivel 1: bloques básicos
- Nivel 2: verde→amarillo con 2 bloques avanzar
- Nivel 3: ida y vuelta con bucle
- Progresión de dificultad

**🔧 Conceptos**
- Bucles e iteraciones
- Condiciones y lógica
- Algoritmos y depuración
- Programación visual

**⚙️ Tecnologías**
- Unity, Blender, C#
- Formato FBX
- Canvas UI

💡 ¿QUIERES SABER MÁS?

▶ Empezar tutorial guiado
▶ ¿Qué es NovaBlocks?
▶ ¿Cómo funciona el Entorno Virtual?`;
}

// ───────────────────────────────────────────────
// TUTORIAL
// ───────────────────────────────────────────────
function startTutorial() {
  tutorialActive = true;
  tutorialStep = 0;
  const step = TUTORIAL_STEPS[0];
  respond(`🎓 **MODO TUTORIAL ACTIVADO**\n\n${step.msg}`);
  renderSuggestions(step.suggestions);
  incrementStat('tutorialsStarted');
}

function handleTutorialStep(userText) {
  // Avanzar paso al siguiente
  tutorialStep++;
  if (tutorialStep >= TUTORIAL_STEPS.length) {
    tutorialActive = false;
    // Dejar que el flujo normal responda la última pregunta
    return false;
  }
  // Permitir que el flujo normal responda primero
  // y luego mostrar el siguiente paso del tutorial
  setTimeout(() => {
    const step = TUTORIAL_STEPS[tutorialStep];
    if (step) {
      appendMessage('assistant', `🎓 ${step.msg}`);
      conversationHistory.push({ role: 'assistant', content: `🎓 ${step.msg}`, t: Date.now() });
      saveHistory();
      renderSuggestions(step.suggestions);
    }
  }, 1500);
  return false; // false = sigue con flujo normal
}

// ───────────────────────────────────────────────
// RENDERIZADO DE MENSAJES
// ───────────────────────────────────────────────
function appendMessage(role, content, silent = false, sourceEntry = null) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${role === 'user' ? 'user' : 'bot'}`;

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';

  if (role === 'assistant') {
    const img = document.createElement('img');
    img.src = 'lobo-istii.jpg';
    img.alt = 'Nova';
    avatar.appendChild(img);
  } else {
    avatar.textContent = '👤';
  }

  const wrap = document.createElement('div');
  wrap.className = 'msg-wrap';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = formatContent(content);

  wrap.appendChild(bubble);

  if (role === 'assistant') {
    const actions = document.createElement('div');
    actions.className = 'msg-actions';

    // Altavoz
    const spk = makeActionBtn('speak', 'Escuchar', `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
      </svg>`);
    spk.addEventListener('click', () => toggleSpeech(content, spk));
    actions.appendChild(spk);

    // Copiar
    const copy = makeActionBtn('copy', 'Copiar', `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
      </svg>`);
    copy.addEventListener('click', () => copyToClipboard(content));
    actions.appendChild(copy);

    // Favorito
    const fav = makeActionBtn('fav', 'Guardar', `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>`);
    if (isFavorite(content)) fav.classList.add('active');
    fav.addEventListener('click', () => toggleFavorite(content, fav));
    actions.appendChild(fav);

    // Feedback positivo
    const up = makeActionBtn('positive', 'Útil', `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
      </svg>`);
    up.addEventListener('click', () => giveFeedback(sourceEntry, true, up, msgDiv));
    actions.appendChild(up);

    // Feedback negativo
    const down = makeActionBtn('negative', 'No útil', `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>
      </svg>`);
    down.addEventListener('click', () => giveFeedback(sourceEntry, false, down, msgDiv));
    actions.appendChild(down);

    wrap.appendChild(actions);
  }

  msgDiv.appendChild(avatar);
  msgDiv.appendChild(wrap);
  chatMessages.appendChild(msgDiv);

  if (!silent) {
    requestAnimationFrame(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  } else {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

function makeActionBtn(kind, title, svg) {
  const btn = document.createElement('button');
  btn.className = `msg-action-btn ${kind}`;
  btn.setAttribute('aria-label', title);
  btn.setAttribute('title', title);
  btn.innerHTML = svg;
  return btn;
}

function formatContent(text) {
  let h = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  h = h.replace(/(📘 RESPUESTA DIRECTA|🔗 EN NOVABLOCKS|🔗 FUENTE|💡 ¿QUIERES SABER MÁS\?)/g,
    '<span class="section-divider">$1</span>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/(?<!\*)\*([^\*\n]+?)\*(?!\*)/g, '<em>$1</em>');
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Auto-linkificar URLs
  h = h.replace(/(https?:\/\/[^\s)]+)/g, '<a class="wiki-link" href="$1" target="_blank" rel="noopener">$1</a>');
  return h;
}

// ───────────────────────────────────────────────
// FAVORITOS
// ───────────────────────────────────────────────
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.FAVORITES) || '[]');
  } catch { return []; }
}

function saveFavorites(favs) {
  try { localStorage.setItem(STORAGE.FAVORITES, JSON.stringify(favs)); } catch {}
}

function isFavorite(content) {
  return getFavorites().some(f => f.content === content);
}

function toggleFavorite(content, btn) {
  const favs = getFavorites();
  const idx = favs.findIndex(f => f.content === content);
  if (idx >= 0) {
    favs.splice(idx, 1);
    btn.classList.remove('active');
    showToast('Eliminado de favoritos', 'info');
  } else {
    favs.unshift({ content, t: Date.now() });
    if (favs.length > 30) favs.pop();
    btn.classList.add('active');
    showToast('⭐ Guardado en favoritos', 'success');
    incrementStat('favoritesAdded');
  }
  saveFavorites(favs);
}

function renderFavorites() {
  const list = $('favoritesList');
  const favs = getFavorites();
  if (favs.length === 0) {
    list.innerHTML = '<div class="fav-empty">No tienes respuestas guardadas todavía.<br>Toca ⭐ en cualquier respuesta para guardarla.</div>';
    return;
  }
  list.innerHTML = '';
  favs.forEach((f, i) => {
    const item = document.createElement('div');
    item.className = 'favorite-item';
    const txt = document.createElement('div');
    txt.className = 'favorite-item-text';
    txt.textContent = cleanForFavorites(f.content);
    const actions = document.createElement('div');
    actions.className = 'favorite-item-actions';

    const viewBtn = document.createElement('button');
    viewBtn.className = 'favorite-action';
    viewBtn.textContent = 'Ver completo';
    viewBtn.addEventListener('click', () => {
      closeAllModals();
      // Mostrar mensaje de nuevo
      appendMessage('assistant', f.content);
      conversationHistory.push({ role: 'assistant', content: f.content, t: Date.now() });
      saveHistory();
      extractAndRenderSuggestions(f.content);
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'favorite-action danger';
    delBtn.textContent = 'Eliminar';
    delBtn.addEventListener('click', () => {
      const all = getFavorites();
      all.splice(i, 1);
      saveFavorites(all);
      renderFavorites();
      showToast('Eliminado', 'info');
    });

    actions.appendChild(viewBtn);
    actions.appendChild(delBtn);
    item.appendChild(txt);
    item.appendChild(actions);
    list.appendChild(item);
  });
}

function cleanForFavorites(text) {
  return text
    .replace(/📘 RESPUESTA DIRECTA/g, '')
    .replace(/🔗 EN NOVABLOCKS/g, '')
    .replace(/🔗 FUENTE/g, '')
    .replace(/💡 ¿QUIERES SABER MÁS\?[\s\S]*$/g, '')
    .replace(/▶.*$/gm, '')
    .replace(/\*\*/g, '')
    .replace(/\n{2,}/g, ' ')
    .trim();
}

// ───────────────────────────────────────────────
// FEEDBACK (👍 👎)
// ───────────────────────────────────────────────
function giveFeedback(sourceEntry, isPositive, btn, msgDiv) {
  // Quitar el otro feedback si estaba activo
  const otherKind = isPositive ? 'negative' : 'positive';
  const other = msgDiv.querySelector(`.msg-action-btn.${otherKind}`);
  if (other) other.classList.remove('active');

  btn.classList.add('active');

  if (sourceEntry && window.NLP_ENGINE) {
    const id = window.NLP_ENGINE.getEntryId(sourceEntry);
    window.NLP_ENGINE.recordFeedback(id, isPositive);
  }

  showToast(isPositive ? '👍 ¡Gracias por tu feedback!' : '👎 Tomado en cuenta', isPositive ? 'success' : 'info');
  incrementStat(isPositive ? 'feedbackPositive' : 'feedbackNegative');
}

// ───────────────────────────────────────────────
// EXPORTAR
// ───────────────────────────────────────────────
function exportConversation(format) {
  if (conversationHistory.length === 0) {
    showToast('No hay conversación que exportar', 'info');
    return;
  }
  const date = new Date().toISOString().split('T')[0];
  let content, mime, ext;
  if (format === 'json') {
    content = JSON.stringify({
      app: 'NovaBot',
      version: '4.0',
      exported: new Date().toISOString(),
      messages: conversationHistory
    }, null, 2);
    mime = 'application/json';
    ext = 'json';
  } else {
    content = `Conversación NovaBot — ${date}\n`;
    content += `═══════════════════════════════════════════\n\n`;
    conversationHistory.forEach(m => {
      const role = m.role === 'user' ? '👤 USUARIO' : '🤖 NOVABOT';
      const time = m.t ? new Date(m.t).toLocaleTimeString('es-MX') : '';
      content += `${role}  ${time}\n${m.content}\n\n${'─'.repeat(50)}\n\n`;
    });
    mime = 'text/plain';
    ext = 'txt';
  }
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `novabot-${date}.${ext}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`✓ Exportado como .${ext}`, 'success');
  incrementStat('exports');
  closeAllModals();
}

async function shareConversation() {
  if (conversationHistory.length === 0) {
    showToast('No hay conversación que compartir', 'info');
    return;
  }
  let text = `Conversación con NovaBot (NovaBlocks · ISTII · BUAP)\n\n`;
  conversationHistory.slice(-10).forEach(m => {
    const role = m.role === 'user' ? '🙋 ' : '🤖 ';
    text += `${role}${cleanForFavorites(m.content).slice(0, 200)}\n\n`;
  });
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Conversación NovaBot', text });
      showToast('✓ Compartido', 'success');
    } catch (e) {
      if (e.name !== 'AbortError') showToast('No se pudo compartir', 'error');
    }
  } else {
    // Fallback: copiar al portapapeles
    await copyToClipboard(text);
  }
}

// ───────────────────────────────────────────────
// CLIPBOARD
// ───────────────────────────────────────────────
async function copyToClipboard(text) {
  const clean = cleanForFavorites(text);
  try {
    await navigator.clipboard.writeText(clean);
    showToast('✓ Copiado al portapapeles', 'success');
  } catch {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = clean;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('✓ Copiado al portapapeles', 'success');
    } catch {
      showToast('No se pudo copiar', 'error');
    }
    document.body.removeChild(ta);
  }
}

// ───────────────────────────────────────────────
// ESTADÍSTICAS
// ───────────────────────────────────────────────
function getStats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.STATS) || '{}');
  } catch { return {}; }
}

function incrementStat(key) {
  const stats = getStats();
  stats[key] = (stats[key] || 0) + 1;
  try { localStorage.setItem(STORAGE.STATS, JSON.stringify(stats)); } catch {}
}

function renderStats() {
  const stats = getStats();
  const favs = getFavorites().length;
  const histLen = conversationHistory.length;
  const grid = $('statsGrid');
  const data = [
    { v: stats.messagesAsked || 0, l: 'Preguntas' },
    { v: stats.messagesAnswered || 0, l: 'Respuestas' },
    { v: favs, l: 'Favoritos' },
    { v: stats.feedbackPositive || 0, l: '👍 Útiles' },
    { v: stats.wikiQueries || 0, l: 'Wikipedia' },
    { v: stats.sessionsStarted || 1, l: 'Sesiones' }
  ];
  grid.innerHTML = '';
  data.forEach(d => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `<div class="stat-value">${d.v}</div><div class="stat-label">${d.l}</div>`;
    grid.appendChild(card);
  });
}

// ───────────────────────────────────────────────
// MODALES
// ───────────────────────────────────────────────
function setupModals() {
  // Cerrar al hacer click en backdrop
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  // Settings buttons
  $('exportTxtBtn').addEventListener('click', () => exportConversation('txt'));
  $('exportJsonBtn').addEventListener('click', () => exportConversation('json'));
  $('shareBtn').addEventListener('click', shareConversation);
  $('statsBtn').addEventListener('click', () => { closeAllModals(); setTimeout(() => { renderStats(); openModal('statsModal'); }, 250); });
  $('tutorialBtn').addEventListener('click', () => { closeAllModals(); setTimeout(() => startTutorial(), 250); });
  $('resetBtn').addEventListener('click', () => {
    closeAllModals();
    setTimeout(() => {
      if (confirm('¿Iniciar una nueva conversación? Se perderá el historial.')) {
        stopSpeaking();
        clearHistory();
        initializeChat();
        showToast('Conversación reiniciada', 'success');
      }
    }, 250);
  });

  // Theme picker
  document.querySelectorAll('.theme-swatch').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.theme-swatch').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      applyTheme(b.dataset.theme);
    });
  });

  // Accent picker
  document.querySelectorAll('.accent-swatch').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.accent-swatch').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      applyAccent(b.dataset.accent);
    });
  });

  // Font picker
  document.querySelectorAll('.font-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.font-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      applyFont(b.dataset.font);
    });
  });

  // Búsqueda
  $('searchInput').addEventListener('input', (e) => doSearch(e.target.value));
}

function openModal(id) {
  const m = $(id);
  if (m) {
    m.hidden = false;
    if (id === 'searchModal') {
      $('searchInput').value = '';
      $('searchResults').innerHTML = '';
      setTimeout(() => $('searchInput').focus(), 100);
    }
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.hidden = true);
}

// ───────────────────────────────────────────────
// BÚSQUEDA EN HISTORIAL
// ───────────────────────────────────────────────
function doSearch(query) {
  const results = $('searchResults');
  results.innerHTML = '';
  if (!query || query.length < 2) return;
  const q = query.toLowerCase();
  const matches = conversationHistory
    .map((m, i) => ({ ...m, idx: i }))
    .filter(m => m.content.toLowerCase().includes(q));

  if (matches.length === 0) {
    results.innerHTML = '<div class="search-empty">Sin resultados</div>';
    return;
  }
  matches.slice(-20).reverse().forEach(m => {
    const div = document.createElement('div');
    div.className = 'search-result';
    const role = document.createElement('div');
    role.className = 'search-result-role';
    role.textContent = m.role === 'user' ? '👤 Tú' : '🤖 NovaBot';
    const text = document.createElement('div');
    text.className = 'search-result-text';
    const cleaned = cleanForFavorites(m.content);
    const safe = cleaned.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    text.innerHTML = safe.replace(regex, '<mark>$1</mark>');
    div.appendChild(role);
    div.appendChild(text);
    div.addEventListener('click', () => {
      closeAllModals();
      // Scroll al mensaje
      const allMsgs = chatMessages.querySelectorAll('.message');
      const target = allMsgs[m.idx];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('highlight');
        setTimeout(() => target.classList.remove('highlight'), 1500);
      }
    });
    results.appendChild(div);
  });
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ───────────────────────────────────────────────
// TOAST
// ───────────────────────────────────────────────
function showToast(text, kind = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${kind}`;
  toast.textContent = text;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ───────────────────────────────────────────────
// TEXT-TO-SPEECH
// ───────────────────────────────────────────────
function cleanForSpeech(text) {
  let c = text;
  c = c.replace(/📘 RESPUESTA DIRECTA/g, '');
  c = c.replace(/🔗 EN NOVABLOCKS/g, 'En NovaBlocks.');
  c = c.replace(/🔗 FUENTE/g, 'Fuente.');
  c = c.replace(/💡 ¿QUIERES SABER MÁS\?/g, '¿Quieres saber más?');
  c = c.replace(/▶\s+/g, '');
  c = c.replace(/\*\*/g, '').replace(/\*/g, '').replace(/`/g, '');
  c = c.replace(/[📘🌐🔧🧩🐺🟢🔵🟣🎙️👋😊🔊⭐👍👎🎓🤖🙋]/g, '');
  c = c.replace(/\n{3,}/g, '\n\n').replace(/  +/g, ' ').trim();
  return c;
}

function toggleSpeech(text, btn) {
  const synth = window.speechSynthesis;
  if (!synth) {
    showToast('Tu navegador no soporta lectura por voz', 'error');
    return;
  }
  if (synth.speaking && btn.classList.contains('speaking')) {
    stopSpeaking();
    btn.classList.remove('speaking');
    return;
  }
  stopSpeaking();
  document.querySelectorAll('.msg-action-btn.speak.speaking').forEach(b => b.classList.remove('speaking'));
  const clean = cleanForSpeech(text);
  const chunks = splitChunks(clean, 180);
  btn.classList.add('speaking');
  speakChunks(chunks, 0, btn);
  incrementStat('speechPlays');
}

function splitChunks(text, max) {
  const chunks = [];
  const sentences = text.split(/(?<=[.!?:;\n])\s+/);
  let cur = '';
  for (const s of sentences) {
    if ((cur + ' ' + s).length > max && cur.length > 0) {
      chunks.push(cur.trim());
      cur = s;
    } else {
      cur += ' ' + s;
    }
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks.length > 0 ? chunks : [text];
}

function speakChunks(chunks, i, btn) {
  if (i >= chunks.length) {
    btn.classList.remove('speaking');
    return;
  }
  const synth = window.speechSynthesis;
  const utt = new SpeechSynthesisUtterance(chunks[i]);
  utt.lang = 'es-MX';
  utt.rate = 1.0;
  utt.pitch = 1.0;
  const voices = synth.getVoices();
  const esVoice = voices.find(v => v.lang.startsWith('es-MX')) || voices.find(v => v.lang.startsWith('es'));
  if (esVoice) utt.voice = esVoice;
  utt.onend = () => speakChunks(chunks, i + 1, btn);
  utt.onerror = () => btn.classList.remove('speaking');
  currentUtterance = utt;
  synth.speak(utt);
}

function stopSpeaking() {
  if (window.speechSynthesis && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;
}

if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ───────────────────────────────────────────────
// SUGERENCIAS
// ───────────────────────────────────────────────
function extractAndRenderSuggestions(text) {
  const matches = [...text.matchAll(/▶\s+(.+)/g)];
  const suggestions = matches.map(m => m[1].trim()).slice(0, 3);
  if (suggestions.length > 0) renderSuggestions(suggestions);
}

function renderSuggestions(suggestions) {
  suggestionsContainer.innerHTML = '';
  suggestions.forEach(text => {
    const btn = document.createElement('button');
    btn.className = 'suggestion-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      inputField.value = text;
      handleSend();
    });
    suggestionsContainer.appendChild(btn);
  });
}

// ───────────────────────────────────────────────
// LOADING
// ───────────────────────────────────────────────
function setLoading(on) {
  isLoading = on;
  sendBtn.disabled = on;
  micBtn.disabled = on;
  inputField.disabled = on;
  typingIndicator.classList.toggle('hidden', !on);
  if (on) {
    typingText.textContent = 'Escribiendo...';
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

// ───────────────────────────────────────────────
// ATAJOS DE TECLADO
// ───────────────────────────────────────────────
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      inputField.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
      e.preventDefault();
      openModal('searchModal');
    }
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

// ───────────────────────────────────────────────
// RECONOCIMIENTO DE VOZ
// ───────────────────────────────────────────────
let recognition = null;
let finalTranscript = '';

function setupSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    micBtn.disabled = true;
    micBtn.setAttribute('aria-label', 'Reconocimiento de voz no soportado');
    micBtn.style.opacity = '0.3';
    return;
  }
  recognition = new SR();
  recognition.lang = 'es-MX';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    finalTranscript = '';
    micBtn.classList.add('recording');
    inputField.placeholder = '🎙 Escuchando...';
    inputField.value = '';
    stopSpeaking();
  };
  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const t = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += t;
      else interim += t;
    }
    inputField.value = finalTranscript || interim;
  };
  recognition.onerror = (event) => {
    micBtn.classList.remove('recording');
    inputField.placeholder = 'Escribe tu pregunta o usa / para comandos...';
    if (event.error === 'not-allowed') {
      showToast('Permiso de micrófono denegado', 'error');
    } else if (event.error === 'no-speech') {
      showToast('No se detectó voz', 'info');
    }
  };
  recognition.onend = () => {
    micBtn.classList.remove('recording');
    inputField.placeholder = 'Escribe tu pregunta o usa / para comandos...';
    const captured = finalTranscript.trim() || inputField.value.trim();
    if (captured) {
      inputField.value = captured;
      setTimeout(() => handleSend(), 400);
    }
  };

  micBtn.addEventListener('click', () => {
    if (isLoading) return;
    if (micBtn.classList.contains('recording')) {
      recognition.stop();
    } else {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then((stream) => {
          stream.getTracks().forEach(track => track.stop());
          try { recognition.start(); } catch (e) { console.warn(e); }
        })
        .catch(() => {
          showToast('No se pudo acceder al micrófono', 'error');
        });
    }
  });
}

// ───────────────────────────────────────────────
// UTILS
// ───────────────────────────────────────────────
function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

})();