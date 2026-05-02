// ---- CHAT ----
const SYSTEM_PROMPT = `Ты — NEXA AI, ИИ-консультант стартапа NexaVenture. NexaVenture — это платформа для ИИ-инвестиционного анализа.`;

let isLoading = false;

function sendMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg || isLoading) return;

  input.value = '';
  appendMsg('user', msg);
  getAIResponse(msg);
}

function sendQuickMsg(text) {
  const input = document.getElementById('chatInput');
  input.value = text;
  sendMessage();
}

function appendMsg(role, text) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'bot' ? '🤖' : '👤';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = text;

  div.appendChild(avatar);
  div.appendChild(bubble);
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

function localAIResponse(userMsg) {
  const q = userMsg.toLowerCase();

  if (q.includes('раунд') || q.includes('инвест')) {
    return 'NexaVenture проводит Series A раунд с целью $5M. Уже привлечено $3.25M при оценке $28M, минимальный чек — $25,000.';
  }

  if (q.includes('технолог') || q.includes('gpt') || q.includes('claude')) {
    return 'Платформа использует GPT-4o, Claude, TensorFlow, FinBERT и Bloomberg API. Основная ценность — автоматизация анализа рынка, рисков и инвестиционных сигналов.';
  }

  if (q.includes('рын') || q.includes('рост') || q.includes('fintech')) {
    return 'Рынок ИИ в финансах быстро растёт, потому что инвесторам нужны быстрые прогнозы, риск-анализ и обработка больших массивов данных. NexaVenture позиционируется как B2B/B2C платформа для этого сегмента.';
  }

  if (q.includes('риск') || q.includes('защит') || q.includes('данн')) {
    return 'Ключевые риски — точность прогнозов, безопасность данных и регуляторные требования. Для защиты данных нужны шифрование, контроль доступа, аудит действий и юридически корректная политика конфиденциальности.';
  }

  if (q.includes('команд')) {
    return 'Команда проекта закрывает основные зоны стартапа: CEO отвечает за стратегию и инвестиции, CTO — за технологию, CPO — за продукт, CRO — за рост и выручку.';
  }

  return 'NexaVenture — платформа для ИИ-инвестиционного анализа. Она помогает инвесторам быстрее оценивать рынок, риски и потенциальную доходность активов.';
}

async function getAIResponse(userMsg) {
  isLoading = true;
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.disabled = true;
  showTyping();

  try {
    // ВАЖНО: прямой запрос к Anthropic/OpenAI из браузера обычно не работает:
    // нужен backend/proxy с API-ключом. Поэтому здесь стоит локальный демо-ответ,
    // чтобы сайт работал без сервера и без ошибок.
    await new Promise(resolve => setTimeout(resolve, 700));
    const text = localAIResponse(userMsg);
    removeTyping();
    appendMsg('bot', text);
  } catch (err) {
    removeTyping();
    appendMsg('bot', 'Произошла ошибка. Попробуйте ещё раз или свяжитесь с нами по email: invest@nexaventure.ai');
  } finally {
    isLoading = false;
    sendBtn.disabled = false;
  }
}

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- FORM SUBMIT ----
function submitForm(btn) {
  const orig = btn.textContent;
  btn.textContent = '✓ Заявка отправлена!';
  btn.style.background = '#00e5b4';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}
