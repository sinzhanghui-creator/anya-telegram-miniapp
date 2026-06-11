const tg = window.Telegram?.WebApp;
tg?.ready?.();
tg?.expand?.();
tg?.setHeaderColor?.('#0b1020');
tg?.setBackgroundColor?.('#0b1020');

const state = {
  quota: Number(localStorage.getItem('anya_quota') || 10),
  language: localStorage.getItem('anya_lang') || 'RU',
};

const homeView = document.querySelector('#homeView');
const chatView = document.querySelector('#chatView');
const startChatBtn = document.querySelector('#startChatBtn');
const uploadFromHomeBtn = document.querySelector('#uploadFromHomeBtn');
const backBtn = document.querySelector('#backBtn');
const messages = document.querySelector('#messages');
const composer = document.querySelector('#composer');
const messageInput = document.querySelector('#messageInput');
const imageInput = document.querySelector('#imageInput');
const attachBtn = document.querySelector('#attachBtn');
const quotaText = document.querySelector('#quotaText');
const pricingBtn = document.querySelector('#pricingBtn');
const pricingModal = document.querySelector('#pricingModal');
const closePricingBtn = document.querySelector('#closePricingBtn');
const inviteBtn = document.querySelector('#inviteBtn');
const languageBtn = document.querySelector('#languageBtn');
const quickPrompts = document.querySelector('#quickPrompts');
const template = document.querySelector('#messageTemplate');

function updateQuota() {
  quotaText.textContent = `${state.quota} сообщений`;
  pricingBtn.textContent = `⭐ ${state.quota}`;
  localStorage.setItem('anya_quota', String(state.quota));
}

function showChat() {
  homeView.classList.add('hidden');
  chatView.classList.remove('hidden');
  tg?.BackButton?.show?.();
  setTimeout(() => messageInput.focus(), 120);
}

function showHome() {
  chatView.classList.add('hidden');
  homeView.classList.remove('hidden');
  tg?.BackButton?.hide?.();
}

function addMessage(role, text, imageUrl) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.classList.add(role);
  const bubble = node.querySelector('.bubble');
  bubble.textContent = text;
  if (imageUrl) {
    const img = document.createElement('img');
    img.className = 'image-preview';
    img.src = imageUrl;
    img.alt = 'Uploaded image preview';
    bubble.appendChild(img);
  }
  messages.appendChild(node);
  messages.scrollTop = messages.scrollHeight;
  return node;
}

function mockAnyaReply(userText, hasImage = false) {
  const clean = userText.trim();
  if (hasImage) {
    return 'Я получила изображение. В полной версии я смогу анализировать фото, скриншоты, документы и дизайн. Сейчас это MVP: интерфейс готов, следующий шаг — подключить vision-модель.';
  }
  if (/пост|telegram|канал/i.test(clean)) {
    return 'Конечно. Вот структура поста: 1) сильный хук, 2) короткая проблема, 3) практическое решение, 4) пример, 5) призыв к действию. В следующей версии я буду генерировать полный текст через AI API.';
  }
  if (/план|недел/i.test(clean)) {
    return 'Давай сделаем простой план: понедельник — цели, вторник/среда — глубокая работа, четверг — проверка прогресса, пятница — итоги. Могу адаптировать под работу, учёбу или запуск продукта.';
  }
  return `Поняла запрос: «${clean}». В MVP я показываю сценарий диалога. Следующий этап — подключить backend и AI-модель, чтобы Anya отвечала как полноценный ассистент.`;
}

function sendText(text) {
  if (!text.trim()) return;
  if (state.quota <= 0) {
    openPricing();
    addMessage('bot', 'Бесплатные сообщения закончились. Открой тарифы, чтобы продолжить.');
    return;
  }
  addMessage('user', text.trim());
  state.quota -= 1;
  updateQuota();
  tg?.HapticFeedback?.impactOccurred?.('light');
  setTimeout(() => addMessage('bot', mockAnyaReply(text)), 520);
}

function sendImage(file) {
  if (!file) return;
  if (state.quota <= 0) {
    openPricing();
    return;
  }
  const url = URL.createObjectURL(file);
  addMessage('user', 'Изображение для анализа', url);
  state.quota -= 1;
  updateQuota();
  tg?.HapticFeedback?.impactOccurred?.('medium');
  setTimeout(() => addMessage('bot', mockAnyaReply('', true)), 680);
}

function openPricing() {
  pricingModal.classList.remove('hidden');
  tg?.HapticFeedback?.selectionChanged?.();
}

function closePricing() {
  pricingModal.classList.add('hidden');
}

function shareInvite() {
  const text = encodeURIComponent('Попробуй Anya — AI-помощника в Telegram');
  const url = encodeURIComponent('https://t.me/share/url?url=https://example.com/anya&text=Anya AI');
  const shareUrl = `https://t.me/share/url?url=${url}&text=${text}`;
  tg?.openTelegramLink?.(shareUrl) || window.open(shareUrl, '_blank');
}

startChatBtn.addEventListener('click', showChat);
uploadFromHomeBtn.addEventListener('click', () => { showChat(); setTimeout(() => imageInput.click(), 120); });
backBtn.addEventListener('click', showHome);
tg?.BackButton?.onClick?.(showHome);

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = messageInput.value;
  messageInput.value = '';
  sendText(text);
});

attachBtn.addEventListener('click', () => imageInput.click());
imageInput.addEventListener('change', (event) => sendImage(event.target.files?.[0]));
pricingBtn.addEventListener('click', openPricing);
closePricingBtn.addEventListener('click', closePricing);
pricingModal.addEventListener('click', (event) => {
  if (event.target === pricingModal) closePricing();
});
inviteBtn.addEventListener('click', shareInvite);
languageBtn.addEventListener('click', () => {
  state.language = state.language === 'RU' ? 'EN' : 'RU';
  languageBtn.textContent = state.language;
  localStorage.setItem('anya_lang', state.language);
  tg?.HapticFeedback?.selectionChanged?.();
});

quickPrompts.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') sendText(event.target.textContent);
});

document.querySelectorAll('.plans button').forEach((btn) => {
  btn.addEventListener('click', () => {
    addMessage('bot', 'Платёж через Telegram Stars будет подключён в следующем спринте. Для MVP мы проверяем интерес к тарифам.');
    closePricing();
  });
});

updateQuota();
languageBtn.textContent = state.language;
