const fighterNames = [
  "Шелли", "Нита", "Кольт", "Булл", "Брок", "Барли", "Эль Примо", "Поко", "Роза", "Рико",
  "Джесси", "Динамайк", "Дэррил", "Пенни", "Тик", "Карл", "8-Бит", "Джеки", "Гас", "Бо",
  "Пайпер", "Пэм", "Фрэнк", "Биби", "Беа", "Эмз", "Гейл", "Нани", "Колетт", "Эдгар",
  "Сту", "Белль", "Гром", "Грифф", "Эш", "Лола", "Бонни", "Сэм", "Мэнди", "Мэйси",
  "Хэнк", "Перл", "Ларри и Лори", "Анджело", "Берри", "Шейд", "Мипл", "Транк", "Мортис", "Тара",
  "Джин", "Макс", "Мистер П.", "Спраут", "Байрон", "Скуик", "Лу", "Руффс", "Базз", "Фэнг",
  "Ева", "Джанет", "Оттис", "Бастер", "Грей", "Честер", "Даг", "Корделиус", "Чарли", "Мико",
  "Мелоди", "Лили", "Клэнси", "Мо", "Джуджу", "Финкс", "Луми", "Алли", "Дамиан", "Спайк",
  "Ворон", "Леон", "Сэнди", "Эмбер", "Мэг", "Кит", "Драко"
];

const roleMap = {
  "Шелли": "Fighter",
  "Нита": "Fighter",
  "Кольт": "Sharpshooter",
  "Булл": "Tank",
  "Брок": "Sharpshooter",
  "Барли": "Artillery",
  "Эль Примо": "Tank",
  "Поко": "Support",
  "Роза": "Tank",
  "Рико": "Sharpshooter",
  "Джесси": "Controller",
  "Динамайк": "Artillery",
  "Дэррил": "Tank",
  "Пенни": "Controller",
  "Тик": "Artillery",
  "Карл": "Damage Dealer",
  "8-Бит": "Damage Dealer",
  "Джеки": "Tank",
  "Гас": "Support",
  "Бо": "Controller",
  "Пайпер": "Sharpshooter",
  "Пэм": "Support",
  "Фрэнк": "Tank",
  "Биби": "Tank",
  "Беа": "Marksman",
  "Эмз": "Controller",
  "Гейл": "Controller",
  "Нани": "Marksman",
  "Колетт": "Damage Dealer",
  "Эдгар": "Assassin",
  "Сту": "Assassin",
  "Белль": "Marksman",
  "Гром": "Artillery",
  "Грифф": "Damage Dealer",
  "Эш": "Tank",
  "Лола": "Damage Dealer",
  "Бонни": "Marksman",
  "Сэм": "Assassin",
  "Мэнди": "Marksman",
  "Мэйси": "Damage Dealer",
  "Хэнк": "Tank",
  "Перл": "Controller",
  "Ларри и Лори": "Controller",
  "Анджело": "Marksman",
  "Берри": "Support",
  "Шейд": "Assassin",
  "Мипл": "Support",
  "Транк": "Tank",
  "Мортис": "Assassin",
  "Тара": "Controller",
  "Джин": "Support",
  "Макс": "Support",
  "Мистер П.": "Controller",
  "Спраут": "Thrower",
  "Байрон": "Support",
  "Скуик": "Controller",
  "Лу": "Controller",
  "Руффс": "Support",
  "Базз": "Assassin",
  "Фэнг": "Assassin",
  "Ева": "Damage Dealer",
  "Джанет": "Marksman",
  "Оттис": "Controller",
  "Бастер": "Tank",
  "Грей": "Support",
  "Честер": "Damage Dealer",
  "Даг": "Support",
  "Корделиус": "Assassin",
  "Чарли": "Controller",
  "Мико": "Assassin",
  "Мелоди": "Assassin",
  "Лили": "Assassin",
  "Клэнси": "Damage Dealer",
  "Мо": "Controller",
  "Джуджу": "Controller",
  "Финкс": "Marksman",
  "Луми": "Support",
  "Алли": "Assassin",
  "Дамиан": "Damage Dealer",
  "Спайк": "Controller",
  "Ворон": "Assassin",
  "Леон": "Assassin",
  "Сэнди": "Controller",
  "Эмбер": "Damage Dealer",
  "Мэг": "Damage Dealer",
  "Кит": "Support",
  "Драко": "Tank"
};

const fighters = fighterNames.map((name) => ({
  name,
  role: roleMap[name] || "Fighter",
  desc: `${name} готов к бою в стиле DARKNEX.`,
  power: "Супер: Ульта арены"
}));

const fightersGrid = document.getElementById("fightersGrid");
const featuredName = document.getElementById("featuredName");
const featuredDesc = document.getElementById("featuredDesc");
const surpriseBtn = document.getElementById("surpriseBtn");
const giftBtn = document.getElementById("giftBtn");
const shareBtn = document.getElementById("shareBtn");
const sharePanel = document.getElementById("sharePanel");
const shareUrlAnchor = document.getElementById("shareUrlAnchor");
const shareLinkInput = document.getElementById("shareLinkInput");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const giftMessage = document.getElementById("giftMessage");
const registerForm = document.getElementById("registerForm");

const SHARE_URL = "https://isagi5250-png.github.io/darknex/"; // сайт будет доступен по этому адресу после включения GitHub Pages
const favoriteFighter = document.getElementById("favoriteFighter");
const formMessage = document.getElementById("formMessage");
const preloader = document.getElementById("preloader");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminEmailInput = document.getElementById("adminEmail");
const adminCodeInput = document.getElementById("adminCode");
const adminMessage = document.getElementById("adminMessage");
const adminPanel = document.getElementById("adminPanel");
const adminLoginCard = document.getElementById("adminLoginCard");
const adminTableBody = document.getElementById("adminTableBody");
const totalRegistrations = document.getElementById("totalRegistrations");
const uniqueFighters = document.getElementById("uniqueFighters");
const topMode = document.getElementById("topMode");
const adminPanelMessage = document.getElementById("adminPanelMessage");
const clearRegistrationsBtn = document.getElementById("clearRegistrationsBtn");
const adminLogoutBtn = document.getElementById("adminLogoutBtn");

const REGISTRATIONS_KEY = "darknex_registrations";
const ADMIN_SESSION_KEY = "darknex_admin_session";
const ADMIN_EMAIL = "darknex159@gmail.com";
const ADMIN_ACCESS_CODE = "DARKNEX2026";
const freeGifts = [
  "Подарок дня: 30 кристаллов",
  "Подарок дня: мегаящик",
  "Подарок дня: 500 монет",
  "Подарок дня: новый значок профиля",
  "Подарок дня: бустер опыта"
];

function getRegistrations() {
  return JSON.parse(localStorage.getItem(REGISTRATIONS_KEY) || "[]");
}

function saveRegistrations(registrations) {
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
}

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleString("ru-RU");
}

function getTopMode(registrations) {
  if (!registrations.length) {
    return "-";
  }

  const counts = registrations.reduce((accumulator, item) => {
    accumulator[item.mode] = (accumulator[item.mode] || 0) + 1;
    return accumulator;
  }, {});

  return Object.entries(counts).sort((first, second) => second[1] - first[1])[0][0];
}

function updateAdminStats(registrations) {
  totalRegistrations.textContent = registrations.length;
  uniqueFighters.textContent = new Set(registrations.map((item) => item.fighter)).size;
  topMode.textContent = getTopMode(registrations);
}

function renderFighters() {
  fightersGrid.innerHTML = fighters
    .slice(0, 6)
    .map(
      (fighter) => `
        <article class="fighter-card">
          <span class="fighter-badge">${fighter.role}</span>
          <h3>${fighter.name}</h3>
          <p>${fighter.desc}</p>
          <span class="fighter-power">${fighter.power}</span>
        </article>
      `
    )
    .join("");
}

function fillFighterOptions() {
  favoriteFighter.innerHTML += fighters
    .map((fighter) => `<option value="${fighter.name}">${fighter.name}</option>`)
    .join("");
}

function pickRandomFighter() {
  const fighter = fighters[Math.floor(Math.random() * fighters.length)];
  featuredName.textContent = fighter.name;
  featuredDesc.textContent = fighter.desc;
}

function showFreeGift() {
  window.location.href = "gifts.html";
}

function renderAdminTable() {
  const registrations = getRegistrations();

  updateAdminStats(registrations);

  if (!registrations.length) {
    adminTableBody.innerHTML = `
      <tr>
        <td colspan="6">Пока нет регистраций.</td>
      </tr>
    `;
    return;
  }

  adminTableBody.innerHTML = registrations
    .map(
      (item) => `
        <tr>
          <td>${item.nickname}</td>
          <td>${item.email}</td>
          <td>${item.fighter}</td>
          <td>${item.mode}</td>
          <td>${formatDate(item.createdAt)}</td>
          <td><button class="table-delete-btn" type="button" data-id="${item.id}">Удалить</button></td>
        </tr>
      `
    )
    .join("");
}

function openAdminPanel() {
  adminLoginCard.classList.add("hidden");
  adminPanel.classList.remove("hidden");
  localStorage.setItem(ADMIN_SESSION_KEY, ADMIN_EMAIL);
  renderAdminTable();
}

function closeAdminPanel() {
  adminPanel.classList.add("hidden");
  adminLoginCard.classList.remove("hidden");
  localStorage.removeItem(ADMIN_SESSION_KEY);
  adminLoginForm.reset();
  adminMessage.textContent = "";
  adminPanelMessage.textContent = "";
}

function handleRegistration(event) {
  event.preventDefault();

  const formData = new FormData(registerForm);
  const nickname = formData.get("nickname");
  const email = formData.get("email");
  const fighter = formData.get("favoriteFighter");
  const mode = formData.get("favoriteMode");
  const registrations = getRegistrations();

  registrations.unshift({
    id: crypto.randomUUID(),
    nickname,
    email,
    fighter,
    mode,
    createdAt: new Date().toISOString()
  });

  saveRegistrations(registrations);
  renderAdminTable();

  formMessage.textContent = `Игрок ${nickname} зарегистрирован. Боец: ${fighter}. Режим: ${mode}.`;
  formMessage.classList.add("is-success");
  registerForm.reset();
}

function handleAdminLogin(event) {
  event.preventDefault();

  if (adminEmailInput.value.trim().toLowerCase() !== ADMIN_EMAIL) {
    adminMessage.textContent = "Доступ разрешён только для darknex159@gmail.com.";
    adminMessage.classList.remove("is-success");
    return;
  }

  if (adminCodeInput.value !== ADMIN_ACCESS_CODE) {
    adminMessage.textContent = "Неверный код доступа.";
    adminMessage.classList.remove("is-success");
    return;
  }

  adminMessage.textContent = "Доступ разрешён.";
  adminMessage.classList.add("is-success");
  openAdminPanel();
}

function getShareUrl() {
  if (window.location.protocol.startsWith("http")) {
    return window.location.href;
  }

  return SHARE_URL;
}

function handleShareLink() {
  const url = getShareUrl();
  shareLinkInput.value = url;
  shareUrlAnchor.href = url;
  shareUrlAnchor.textContent = url;
  shareUrlAnchor.title = url;
  sharePanel.classList.remove("hidden");

  const shareData = {
    title: "DARKNEX | Бравл Старс",
    text: "Заходи в DARKNEX и играй в Brawl Stars вместе со мной!",
    url
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {
      giftMessage.textContent = "Не удалось открыть меню шаринга. Скопируй ссылку вручную.";
      giftMessage.classList.remove("is-success");
    });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      giftMessage.textContent = "Ссылка скопирована в буфер обмена! Отправь друзьям.";
      giftMessage.classList.add("is-success");
    }).catch(() => {
      giftMessage.textContent = "Не удалось скопировать ссылку. Попробуй ещё раз.";
      giftMessage.classList.remove("is-success");
    });
  } else {
    giftMessage.textContent = "Твой браузер не поддерживает шаринг. Скопируй ссылку вручную.";
    giftMessage.classList.remove("is-success");
  }
}

function handleCopyLink() {
  const url = shareLinkInput.value || window.location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      giftMessage.textContent = "Ссылка скопирована! Отправь друзьям.";
      giftMessage.classList.add("is-success");
    }).catch(() => {
      giftMessage.textContent = "Не удалось скопировать ссылку. Попробуй ещё раз.";
      giftMessage.classList.remove("is-success");
    });
  } else {
    shareLinkInput.select();
    document.execCommand("copy");
    giftMessage.textContent = "Ссылка выделена — скопируй её вручную.";
    giftMessage.classList.remove("is-success");
  }
}

function handleTableActions(event) {
  const button = event.target.closest("[data-id]");

  if (!button) {
    return;
  }

  const registrations = getRegistrations().filter((item) => item.id !== button.dataset.id);
  saveRegistrations(registrations);
  adminPanelMessage.textContent = "Запись удалена.";
  adminPanelMessage.classList.add("is-success");
  renderAdminTable();
}

function handleClearRegistrations() {
  saveRegistrations([]);
  adminPanelMessage.textContent = "Все регистрации очищены.";
  adminPanelMessage.classList.add("is-success");
  renderAdminTable();
}

function hidePreloader() {
  if (!preloader) {
    return;
  }

  preloader.classList.add("is-hidden");
}

renderFighters();
fillFighterOptions();
renderAdminTable();
surpriseBtn.addEventListener("click", pickRandomFighter);
if (giftBtn) {
  giftBtn.addEventListener("click", showFreeGift);
}
if (shareBtn) {
  shareBtn.addEventListener("click", handleShareLink);
}
if (copyLinkBtn) {
  copyLinkBtn.addEventListener("click", handleCopyLink);
}
registerForm.addEventListener("submit", handleRegistration);
adminLoginForm.addEventListener("submit", handleAdminLogin);
adminTableBody.addEventListener("click", handleTableActions);
clearRegistrationsBtn.addEventListener("click", handleClearRegistrations);
adminLogoutBtn.addEventListener("click", closeAdminPanel);

if (localStorage.getItem(ADMIN_SESSION_KEY) === ADMIN_EMAIL) {
  openAdminPanel();
}

window.addEventListener("load", () => {
  window.setTimeout(hidePreloader, 900);
});
