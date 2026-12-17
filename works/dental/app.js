// Perlamo — демо онлайн-записи. Ничего не отправляет и не сохраняет: выбор живёт в переменной state.
const RU_UI = {
  keep: "Оставить как было",
  undoGone: "Вернуть запись",
  noteKept: "Запись осталась прежней: {when}.",
  noteTime: "Для этой услуги нужно больше времени, а рядом занято. Выберите другое окно.",
  l_back: "Запись восстановлена",
  menuOpen: "Открыть меню",
  menuClose: "Закрыть меню",
  s_check: "Осмотр и план лечения",
  s_check_d: "Снимок, разговор и понятный план",
  s_clean: "Профессиональная гигиена",
  s_clean_d: "Снимаем налёт и камень, полируем",
  s_fill: "Лечение кариеса",
  s_fill_d: "С анестезией и паузами по вашему знаку",
  s_white: "Отбеливание",
  s_white_d: "После осмотра и гигиены",
  s_impl: "Консультация имплантолога",
  s_impl_d: "Варианты, этапы и стоимость",
  s_kids: "Детский приём",
  s_kids_d: "Знакомство с креслом и бережный осмотр",
  aylin: "Айлин Сапарова",
  aylin_r: "Терапевт. Лечит кариес и каналы",
  dan: "Данияр Омаров",
  dan_r: "Хирург-имплантолог",
  mira: "Мира Ким",
  mira_r: "Гигиенист. Чистка и отбеливание",
  timur: "Тимур Ахметов",
  timur_r: "Детский стоматолог",
  any: "Любой врач",
  min: "{n} мин",
  bookDoc: "Выбрать врача",
  tomorrow: "завтра",
  pickService: "Выберите услугу",
  pickTime: "Выберите время",
  confirm: "Подтвердить запись",
  toCal: "Добавить в календарь",
  saveMove: "Сохранить изменения",
  none: "не выбрана",
  noteIdle: "Талон заполняется по мере выбора.",
  noteReady: "Всё готово: проверьте талон и подтвердите.",
  noteDone: "Демо-запись готова: {when}. Ниже видно, как она встала в расписание клиники. Здесь ничего не отправлено.",
  noteDoc: "Эту услугу ведёт другой врач, поэтому выбран «Любой врач».",
  full: "На этот день свободных окон нет. Выберите другой.",
  noteMove: "Вы меняете запись. Прежнее время держится за вами, пока не сохраните новое.",
  noteGone: "Запись отменена, окно снова свободно.",
  n_pain: "Болит зуб",
  n_long: "Давно без осмотра",
  n_white: "Хочу улыбку светлее",
  n_lost: "Нет зуба",
  n_kid: "Нужно ребёнку",
  yours: "Вы",
  taken: "занято",
  free: "свободно",
  l_new: "Новая запись с сайта",
  l_moved: "Запись изменена",
  l_gone: "Запись отменена",
  feedNone: "Пока тихо",
  feedHint: "Подтвердите запись выше, и она появится здесь.",
  remind: "Здравствуйте! Ждём вас {day} в {time}. Врач: {doc}.",
  openNow: "Сейчас открыто",
  closedNow: "Сейчас закрыто, запись работает",
  icsNote: "Демонстрация Qadam Digital, приём не состоится.",
};
const KK = {
  keep: "Бұрынғысын қалдыру",
  undoGone: "Жазбаны қайтару",
  noteKept: "Жазба бұрынғыша қалды: {when}.",
  noteTime: "Бұл қызметке көбірек уақыт керек, ал жанындағы уақыт бос емес. Басқа уақытты таңдаңыз.",
  l_back: "Жазба қалпына келді",
  metaTitle: "Perlamo — онлайн жазылуы бар стоматология · демо",
  metaDesc: "Perlamo — ойдан шығарылған стоматологияның демо-сайты: қызметтер, дәрігерлер және ыңғайлы уақытқа онлайн жазылу.",
  skip: "Мазмұнға өту",
  navServices: "Қызметтер",
  navDoctors: "Дәрігерлер",
  navVisit: "Қабылдау қалай өтеді",
  navFaq: "Сұрақтар",
  cta: "Жазылу",
  menuOpen: "Мәзірді ашу",
  menuClose: "Мәзірді жабу",
  demoTag: "ДЕМО",
  demoText: "Ойдан шығарылған клиника · Qadam Digital",
  heroTitle: "Тіс дәрігеріне<br><em>қорықпай</em>",
  heroText: "Қызметті, дәрігерді және уақытты сайтта бірден таңдаңыз. Қоңыраусыз және жауап күтпей.",
  heroCta: "Уақыт таңдау",
  heroMore: "Қызметтер мен бағалар",
  nextLabel: "Ең жақын бос уақыт · мысал",
  servicesTitle: "Қандай <em>көмек керек?</em>",
  servicesLead: "Қызметті басыңыз, ол бірден жазылуға түседі. Бағалар — шартты мысал.",
  doctorsTitle: "Сенуге болатын<br><em>дәрігер</em>",
  doctorsLead:
    "Дәрігерлер ойдан шығарылған, фотоларын ЖИ жасаған. Нақты сайтта мұнда клиниканың өз дәрігерлері мен олардың құжаттары болады.",
  aiNote: "Суретті ЖИ жасаған, адамдар мен кабинет ойдан шығарылған.",
  bookTitle: "Үш таңдаумен <em>жазылу</em>",
  bookLead: "Телефон мен аты-жөн керек емес: бұл — демонстрация, деректер ешқайда жіберілмейді.",
  stepService: "Қызмет",
  stepDoctor: "Дәрігер",
  stepTime: "Күн мен уақыт",
  ticketLabel: "қабылдау талоны",
  stamp: "демо<br>жазба",
  visitTitle: "Әрі қарай не болатынын <em>білесіз</em>",
  visitLead: "Түсініксіз нәрсе қорқытады. Сондықтан қабылдаудың әр қадамы алдын ала жазылған.",
  v1t: "Алдымен әңгіме",
  v1d: "Дәрігер не мазалайтынын тыңдайды, содан кейін ғана қарайды. Құралдар үстелде қалады.",
  v2t: "Сурет пен жоспар экранда",
  v2d: "Не көрінетінін көрсетіп, нұсқаларды қарапайым тілмен түсіндіреміз.",
  v3t: "Бағасы — басталғанға дейін",
  v3d: "Құнын емге дейін айтамыз. Бүгін бастау не ойлану — өз шешіміңіз.",
  v4t: "Үзіліспен емдеу",
  v4d: "Қолыңызды көтерсеңіз, дәрігер тоқтайды. Қанша рет керек болса, сонша рет.",
  faqTitle: "Маңыздысы <em>қысқаша</em>",
  q1: "Бұл нақты клиника ма?",
  a1: "Жоқ. Perlamo онлайн жазылуы бар стоматология сайты қалай жұмыс істейтінін көрсету үшін ойлап табылған. Дәрігерлер, кесте және бағалар ойдан шығарылған.",
  q2: "Жазба бір жерге жіберіле ме?",
  a2: "Жоқ. Бәрі браузеріңізде өтеді және бет қайта жүктелгенде жоғалады.",
  q3: "Ал нақты сайтта ше?",
  a3: "Жазбаны әкімшіге мессенджерге немесе клиника бағдарламасына жіберуге болады. Тәсілі клиника қазір не қолданатынына байланысты.",
  closing: "Тек <em>уақытты таңдау</em> қалды",
  footer: "Ойдан шығарылған клиника. Qadam Digital демонстрациялық жобасы, 2026. Медициналық қызмет көрсетілмейді.",
  toTop: "Жоғары",
  s_check: "Тексеру және емдеу жоспары",
  s_check_d: "Сурет, әңгіме және түсінікті жоспар",
  s_clean: "Кәсіби гигиена",
  s_clean_d: "Қақ пен тасты алып, жылтыратамыз",
  s_fill: "Тісжегіні емдеу",
  s_fill_d: "Жансыздандырумен және белгіңіз бойынша үзіліспен",
  s_white: "Ағарту",
  s_white_d: "Тексеру мен гигиенадан кейін",
  s_impl: "Имплантолог кеңесі",
  s_impl_d: "Нұсқалар, кезеңдер және құны",
  s_kids: "Балаларды қабылдау",
  s_kids_d: "Кресломен танысу және ұқыпты тексеру",
  aylin: "Айлин Сапарова",
  aylin_r: "Терапевт. Тісжегі мен түбір өзектерін емдейді",
  dan: "Данияр Омаров",
  dan_r: "Хирург-имплантолог",
  mira: "Мира Ким",
  mira_r: "Гигиенист. Тазалау және ағарту",
  timur: "Тимур Ахметов",
  timur_r: "Балалар стоматологы",
  any: "Кез келген дәрігер",
  min: "{n} мин",
  bookDoc: "Дәрігерді таңдау",
  tomorrow: "ертең",
  pickService: "Қызметті таңдаңыз",
  pickTime: "Уақытты таңдаңыз",
  confirm: "Жазылуды растау",
  toCal: "Күнтізбеге қосу",
  saveMove: "Өзгерісті сақтау",
  none: "таңдалмаған",
  noteIdle: "Талон таңдау барысында толады.",
  noteReady: "Бәрі дайын: талонды тексеріп, растаңыз.",
  noteDone: "Демо-жазба дайын: {when}. Төменде оның клиника кестесіне қалай түскені көрінеді. Мұнда ештеңе жіберілген жоқ.",
  noteDoc: "Бұл қызметті басқа дәрігер жүргізеді, сондықтан «Кез келген дәрігер» таңдалды.",
  full: "Бұл күні бос уақыт жоқ. Басқа күнді таңдаңыз.",
  noteMove: "Жазбаны өзгертіп жатырсыз. Жаңасын сақтағанша бұрынғы уақыт сізде қалады.",
  noteGone: "Жазба жойылды, уақыт қайта босады.",
  n_pain: "Тісім ауырады",
  n_long: "Дәрігерге көптен бармадым",
  n_white: "Тісім ағарғанын қалаймын",
  n_lost: "Тісім жоқ",
  n_kid: "Балаға керек",
  yours: "Сіз",
  taken: "бос емес",
  free: "бос",
  l_new: "Сайттан жаңа жазба",
  l_moved: "Жазба өзгертілді",
  l_gone: "Жазба жойылды",
  feedNone: "Әзірге тыныш",
  feedHint: "Жоғарыда жазбаны растаңыз, ол осында шығады.",
  remind: "Сәлеметсіз бе! Сізді {day}, сағат {time} күтеміз. Дәрігер: {doc}.",
  openNow: "Қазір ашық",
  closedNow: "Қазір жабық, жазылу жұмыс істейді",
  icsNote: "Qadam Digital демонстрациясы, қабылдау болмайды.",
  needsTitle: "Не таңдарыңызды білмейсіз бе?",
  navClinic: "Клиника жағы",
  move: "Ауыстыру",
  cancel: "Жазбаны жою",
  clinicTitle: "Ал мұны <em>клиника көреді</em>",
  clinicLead: "Жазба кестеге өзі түседі. Әкімші ештеңе көшірмейді, ал бос уақыт сайтта бірден жабылады.",
  feedTitle: "Әкімшіге хабарлама",
  remindTitle: "Пациентке еске салу",
  clinicNote: "Басқа жазбалар — шартты мысал.",
  placeTitle: "Бізді <em>оңай табасыз</em>",
  placeAddr: "Інжу көшесі, 12",
  placeFake: "Ойдан шығарылған мекенжай, карта да салынған.",
  hoursT: "Дүйсенбі – сенбі",
  hoursD: "09:00 – 20:00, жексенбі — демалыс",
  entryT: "Кіреберіс",
  entryD: "Аула жағынан, 2-қабат, лифт бар",
  parkT: "Көлік қою",
  parkD: "Үй жанында, пациенттерге тегін",
  tgT: "Дәл осындай жазылу — <em>Telegram ішінде</em>",
  tgD: "Ауырған тісті картадан көрсетіп, чаттан шықпай жазылуға болады.",
  tgB: "Қосымшаны ашу",
  madeT: "Клиникаңызға осындай сайт керек пе?",
  madeD: "Демоны Qadam Digital жасады. Қызметтеріңіз бен кестеңізге бейімдейміз.",
  madeB: "Жобаны талқылау",
};
// Где человек находится: выбранный язык на все демо, «Назад» на телефоне закрывает окно или возвращает раздел, обновление страницы раздел не теряет.
// Исходник — demos-src/where.js: сборка кладёт его модулем в works/land/ и вклеивает в стоматологию, бота и Mini App.
const LANG_KEY = "qadam-demo-lang";
// порядок: явная ссылка #kk, прежний выбор, казахская версия сайта, с которой пришли
function startLang() {
  if (location.hash === "#kk") return "kk";
  let saved;
  try {
    saved = localStorage.getItem(LANG_KEY);
  } catch {
    /* приватный режим */
  }
  if (saved === "kk" || saved === "ru") return saved;
  try {
    const r = new URL(document.referrer);
    return r.origin === location.origin && r.pathname.includes("/kz/") ? "kk" : "ru";
  } catch {
    return "ru";
  }
}
function keepLang(next) {
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    /* приватный режим */
  }
  if (location.hash === "#kk") history.replaceState(history.state, "", location.pathname + location.search); // иначе после обновления ссылка пересилит выбор
}
// get() → { k: имя места, d: глубина (0 — раздел, 1 и больше — окно поверх), data }; set(data) возвращает туда; boot — восстановить раздел после обновления
function route({ get, set, boot }) {
  const was = history.state?.place;
  if (was && boot) boot(was.data);
  const write = (how, p) => {
    const { k, d, data } = get();
    cur = { k, d, data, p };
    try {
      history[how]({ ...history.state, place: cur }, "");
    } catch {
      /* файл открыт с диска или слишком частые переходы */
    }
  };
  let cur;
  write("replaceState", was?.p);
  const sync = () => {
    const n = get();
    if (n.k === cur.k) {
      if (JSON.stringify(n.data) !== JSON.stringify(cur.data)) write("replaceState", cur.p);
      return;
    }
    if (n.d < cur.d || cur.k === cur.p) write("replaceState", cur.p);
    else write("pushState", cur.k); // закрыли окно — новой записи нет
  };
  const later = () => setTimeout(sync);
  for (const e of ["click", "keydown", "close"]) addEventListener(e, later, true);
  addEventListener("popstate", (e) => {
    const p = e.state?.place;
    if (!p) return;
    if (p.k === cur.k) {
      cur = p;
      history.back();
      return;
    } // след закрытого окна: человеку он не нужен
    cur = p;
    set(p.data);
    write("replaceState", p.p);
  });
  return sync; // для переходов по таймеру, без нажатия
}
// ── основа: язык, меню ──
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const RU = { ...RU_UI };
$$("[data-i18n]").forEach((e) => {
  RU[e.dataset.i18n] ??= e.innerHTML;
});
let lang = "ru";
const t = (k, v = {}) => String((lang === "kk" ? KK : RU)[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const META = { title: document.title, desc: $('meta[name="description"]').content };
const langBtn = $(".language-switch"),
  menuBtn = $(".menu-toggle"),
  menu = $("#mobile-nav");

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = lang === "kk" ? KK.metaTitle : META.title;
  $('meta[name="description"]').content = lang === "kk" ? KK.metaDesc : META.desc;
  $$("[data-i18n]").forEach((e) => {
    e.innerHTML = t(e.dataset.i18n);
  });
  $$("[data-home]").forEach((e) => {
    e.href = lang === "kk" ? "../../kz/#contact" : "../../#contact";
  });
  langBtn.textContent = lang === "kk" ? "РУС" : "ҚАЗ";
  langBtn.setAttribute("aria-label", lang === "kk" ? "Тілді орысшаға ауыстыру" : "Переключить язык на казахский");
  render();
}
langBtn.addEventListener("click", () => {
  setLang(lang === "ru" ? "kk" : "ru");
  keepLang(lang);
});

const setMenu = (open) => {
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
};
menuBtn.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
addEventListener(
  "pointerdown",
  (e) => {
    if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  },
  true,
); // нажали мимо — меню закрылось
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !menu.hidden) {
    setMenu(false);
    menuBtn.focus();
  }
});
// ── данные демо (вымышленные) ──
const SERVICES = [
  ["check", 30, 5000, ["aylin", "dan"]],
  ["clean", 60, 18000, ["mira"]],
  ["fill", 60, 22000, ["aylin"]],
  ["white", 90, 60000, ["mira"]],
  ["impl", 45, 8000, ["dan"]],
  ["kids", 40, 9000, ["timur"]],
].map(([id, dur, price, docs]) => ({ id, dur, price, docs }));
// портреты созданы ИИ, врачи вымышлены: это подписано на странице
const face = (id) => `<img src="img/${id}-face.webp" width="168" height="168" alt="" decoding="sync">`;
const DOCTORS = [
  { id: "aylin", tone: "#f0b9a4", svg: face("aylin") },
  { id: "dan", tone: "#b9a6bd", svg: face("dan") },
  { id: "mira", tone: "#e6cf9f", svg: face("mira") },
  { id: "timur", tone: "#a9bfb2", svg: face("timur") },
];
const TIMES = ["09:00", "09:40", "10:30", "11:20", "12:10", "14:00", "14:50", "15:40", "16:30", "17:20", "18:10"];
const days = [];
for (let i = 1, d = new Date(); days.length < 6; i++) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
  if (x.getDay()) days.push(x);
}
// занятость условная, но постоянная: зависит от врача, даты и времени
const busy = (doc, day, time) => {
  let h = 7;
  for (const c of doc + day.getDate() + time) h = (h * 31 + c.charCodeAt(0)) % 997;
  return ((h * h + 13 * h) % 997) % 100 < 36;
};
// услуга занимает все окна, которые начинаются до её конца: 90 минут не влезут между двумя приёмами
const mins = (x) => +x.slice(0, 2) * 60 + +x.slice(3);
const covers = (time, dur) => TIMES.filter((x) => mins(x) >= mins(time) && mins(x) < mins(time) + dur);
const OPEN = 9,
  CLOSE = 20;
const WD = { ru: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], kk: ["жс", "дс", "сс", "ср", "бс", "жм", "сб"] };
const MON = {
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  kk: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"],
};
const money = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₸";
const dayName = (d) => `${d.getDate()} ${MON[lang][d.getMonth()]}`;

// booked — подтверждённая запись, она же стоит в расписании клиники; log — что увидел администратор
const EMPTY = { service: null, doctor: "any", day: 0, time: null, done: false, note: null, booked: null, was: null };
let log = [];
const state = { ...EMPTY };
const svc = () => SERVICES.find((x) => x.id === state.service);
const able = () => (svc() ? svc().docs : DOCTORS.map((d) => d.id));
const pool = () => (state.doctor === "any" ? able() : [state.doctor]);
const freeDoc = (day, time) => pool().find((d) => covers(time, svc()?.dur || 30).every((x) => !busy(d, day, x)));

// ближайшее окно на первом экране — из того же расписания, что и запись
const near = (() => {
  for (let i = 0; i < days.length; i++)
    for (const time of TIMES.slice(1))
      for (const doc of SERVICES[0].docs) if (!busy(doc, days[i], time)) return { day: i, time, doctor: doc };
})();

function lists() {
  $("[data-services]").innerHTML = SERVICES.map(
    (s) =>
      `<li><button class="service-row" type="button" data-go-service="${s.id}"><strong>${t("s_" + s.id)}</strong><span class="desc">${t(`s_${s.id}_d`)}</span><span class="dur">${t("min", { n: s.dur })}</span><b>${money(s.price)}</b><i aria-hidden="true">→</i></button></li>`,
  ).join("");
  $("[data-doctors]").innerHTML = DOCTORS.map(
    (d, i) =>
      `<li class="${lists.ready ? "" : "reveal"}" style="--d:${i * 90}ms"><button class="doctor-card" type="button" data-go-doctor="${d.id}"><span class="portrait" style="--tone:${d.tone}"><img src="img/${d.id}.webp" width="640" height="774" alt="" loading="lazy"></span><strong>${t(d.id)}</strong><span class="role">${t(d.id + "_r")}</span><u>${t("bookDoc")}</u></button></li>`,
  ).join("");
  $("[data-needs]").innerHTML = NEEDS.map(([k, id]) => `<button class="need" type="button" data-go-service="${id}">${t(k)}</button>`).join(
    "",
  );
  lists.ready = true;
  const tm = new Date();
  tm.setDate(tm.getDate() + 1);
  $("[data-next-time]").textContent =
    `${days[near.day].getDate() === tm.getDate() ? t("tomorrow") : dayName(days[near.day])}, ${near.time}`;
  $("[data-next-doc]").textContent = t(near.doctor);
}

const NEEDS = [
  ["n_pain", "check"],
  ["n_long", "check"],
  ["n_white", "white"],
  ["n_lost", "impl"],
  ["n_kid", "kids"],
];
let shownTimes = "";
function drawBooking() {
  const s = svc(),
    day = days[state.day],
    keep = document.activeElement?.dataset?.key;
  const pick = (attr, key, on, html, cls = "", off = false) =>
    `<button type="button" class="pick ${cls}" ${attr} data-key="${key}" aria-pressed="${on}"${off ? " disabled" : ""}>${html}</button>`;
  $("[data-opt-services]").innerHTML = SERVICES.map((x) =>
    pick(`data-service="${x.id}"`, "s" + x.id, x.id === state.service, t("s_" + x.id)),
  ).join("");
  $("[data-opt-doctors]").innerHTML =
    pick('data-doctor="any"', "dany", state.doctor === "any", t("any"), "any") +
    DOCTORS.map((d) =>
      pick(
        `data-doctor="${d.id}"`,
        "d" + d.id,
        state.doctor === d.id,
        `<span class="ava" style="--tone:${d.tone}">${d.svg}</span>${t(d.id)}`,
        "",
        !able().includes(d.id),
      ),
    ).join("");
  $("[data-days]").innerHTML = days
    .map((d, i) =>
      pick(
        `data-day="${i}" aria-label="${dayName(d)}, ${WD[lang][d.getDay()]}"`,
        "y" + i,
        i === state.day,
        `<small>${WD[lang][d.getDay()]}</small><b>${d.getDate()}</b>`,
        "day",
      ),
    )
    .join("");
  const free = TIMES.map((x) => !!freeDoc(day, x)),
    box = $("[data-times]"),
    sig = state.day + pool().join();
  box.innerHTML = free.some(Boolean)
    ? TIMES.map((x, i) => pick(`data-time="${x}" style="--i:${i}"`, "t" + x, x === state.time, x, "", !free[i])).join("")
    : `<p>${t("full")}</p>`;
  box.classList.toggle("swap", sig !== shownTimes);
  shownTimes = sig;
  if (keep) $(`[data-key="${keep}"]`)?.focus({ preventScroll: true });

  const who = state.done ? state.booked.doctor : state.time ? freeDoc(day, state.time) : state.doctor,
    ready = s && state.time,
    b = $("[data-confirm]");
  $("[data-t-day]").textContent = day.getDate();
  $("[data-t-month]").textContent = `${MON[lang][day.getMonth()]}, ${WD[lang][day.getDay()]}`;
  $("[data-t-time]").textContent = state.time || "— : —";
  $("[data-t-service]").textContent = t(s ? "s_" + s.id : "none");
  $("[data-t-doctor]").textContent = t(who);
  $("[data-t-dur]").textContent = s ? t("min", { n: s.dur }) : "";
  $("[data-t-price]").textContent = s ? money(s.price) : "";
  b.disabled = !ready;
  b.textContent = t(state.done ? "toCal" : !s ? "pickService" : !state.time ? "pickTime" : state.booked ? "saveMove" : "confirm");
  $("[data-ticket]").classList.toggle("done", state.done);
  $("[data-after]").hidden = !state.booked;
  $("[data-move]").hidden = !state.done;
  $("[data-keep]").hidden = state.done;
  $("[data-undo]").hidden = !state.was;
  $("[data-note]").textContent = t(
    state.done ? state.note || "noteDone" : state.note || (state.booked ? "noteMove" : ready ? "noteReady" : "noteIdle"),
    { when: ready ? `${dayName(day)}, ${state.time}` : "" },
  );
}
// ── сторона клиники: то же расписание, что видит пациент, плюс его запись ──
let arrived = false;
function drawClinic() {
  const k = state.booked,
    day = days[k && state.done ? k.day : state.day],
    mine = k && days[k.day] === day,
    its = k && SERVICES.find((x) => x.id === k.service),
    held = mine ? covers(k.time, its.dur) : [];
  $("[data-board-day]").textContent = `${dayName(day)}, ${WD[lang][day.getDay()]}`;
  const head = `<tr><th><span class="sr">${t("stepTime")}</span></th>${DOCTORS.map((d) => `<th scope="col"><span class="ava" style="--tone:${d.tone}">${d.svg}</span><span>${t(d.id).split(" ")[0]}</span></th>`).join("")}</tr>`;
  const cell = (d, x) => {
    if (mine && d.id === k.doctor && held.includes(x))
      return x === k.time
        ? `<td class="mine${arrived ? "" : " in"}" rowspan="${held.length}"><b>${t("yours")}</b><span>${t("s_" + k.service)}</span></td>`
        : "";
    return busy(d.id, day, x)
      ? `<td class="busy"><span>${t("taken")}</span></td>`
      : `<td class="free"><span class="sr">${t("free")}</span></td>`;
  };
  $("[data-board]").innerHTML =
    `<thead>${head}</thead><tbody>${TIMES.map((x) => `<tr><th scope="row">${x}</th>${DOCTORS.map((d) => cell(d, x)).join("")}</tr>`).join("")}</tbody>`;
  if (mine) arrived = true;
  $("[data-feed]").innerHTML = log.length
    ? log
        .map(
          (e, i) =>
            `<li class="${i ? "" : "fresh"} ${e.k}"><b>${t("l_" + e.k)}</b><span>${t("s_" + e.service)}</span><span>${dayName(days[e.day])}, ${e.time} · ${t(e.doctor)}</span></li>`,
        )
        .join("")
    : `<li class="none"><b>${t("feedNone")}</b><span>${t("feedHint")}</span></li>`;
  $("[data-remind]").hidden = !k;
  if (k) {
    const b = remindAt(k);
    $("[data-remind-text]").textContent = t("remind", { day: dayName(days[k.day]), time: k.time, doc: t(k.doctor) });
    $("[data-remind-when]").textContent = `${dayName(b)}, ${b.getHours()}:00`;
  }
}
// накануне в 18:00; если записались уже позже этого, то утром в день приёма
function remindAt(k) {
  const d = days[k.day],
    b = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, 18);
  return b > new Date() ? b : new Date(d.getFullYear(), d.getMonth(), d.getDate(), 8);
}
function drawOpen() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Almaty", weekday: "short", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  const on = p.weekday !== "Sun" && +p.hour >= OPEN && +p.hour < CLOSE;
  $("[data-open]").textContent = t(on ? "openNow" : "closedNow");
  $("[data-open]").classList.toggle("on", on);
}
function render() {
  lists();
  drawBooking();
  drawClinic();
  drawOpen();
}

// настоящий файл календаря; в описании сказано, что это демонстрация
function calendar() {
  const k = state.booked,
    d = days[k.day],
    z = (n) => String(n).padStart(2, "0"),
    end = mins(k.time) + SERVICES.find((x) => x.id === k.service).dur;
  const at = (m) => `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}T${z(Math.floor(m / 60))}${z(m % 60)}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Qadam Digital//Perlamo demo//RU",
    "BEGIN:VEVENT",
    `UID:perlamo-demo-${at(mins(k.time))}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;TZID=Asia/Almaty:${at(mins(k.time))}`,
    `DTEND;TZID=Asia/Almaty:${at(end)}`,
    `SUMMARY:Perlamo (${t("demoTag")}): ${t("s_" + k.service)}`,
    `DESCRIPTION:${t(k.doctor)}. ${t("icsNote")}`,
    "BEGIN:VALARM",
    remindAt(k).getHours() === 18 ? "TRIGGER:-P1D" : "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Perlamo",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "perlamo-demo.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function confirmBooking() {
  const was = state.booked;
  if (was && was.service === state.service && was.day === state.day && was.time === state.time && pool().includes(was.doctor))
    return keep(); // ничего не поменяли
  state.booked = { service: state.service, doctor: freeDoc(days[state.day], state.time), day: state.day, time: state.time };
  Object.assign(state, { done: true, note: null, was: null });
  log = [{ k: was ? "moved" : "new", ...state.booked }, ...log].slice(0, 3);
  arrived = false;
  drawBooking();
  drawClinic();
}

const keep = () => {
  Object.assign(state, state.booked, { done: true, note: "noteKept" });
  drawBooking();
  drawClinic();
};
function set(patch) {
  Object.assign(state, { done: false, note: null, was: null }, patch);
  if (state.doctor !== "any" && !able().includes(state.doctor)) Object.assign(state, { doctor: "any", note: "noteDoc" });
  if (state.time && !freeDoc(days[state.day], state.time))
    Object.assign(state, { time: null, note: patch.service ? "noteTime" : state.note });
  drawBooking();
  drawClinic();
}
const toBooking = () => $("#booking").scrollIntoView({ behavior: still ? "auto" : "smooth" });

document.addEventListener("click", (e) => {
  const b = e.target.closest("button, [data-next-slot]");
  if (!b) return;
  const d = b.dataset;
  if (d.goService) {
    set({ service: d.goService });
    toBooking();
  } else if (d.goDoctor) {
    set({ doctor: d.goDoctor, service: svc()?.docs.includes(d.goDoctor) ? state.service : null });
    toBooking();
  } else if (d.service)
    set({ service: d.service === state.service ? null : d.service }); // повторное нажатие снимает выбор
  else if (d.doctor) set({ doctor: d.doctor === state.doctor ? "any" : d.doctor });
  else if (d.day) set({ day: +d.day });
  else if (d.time) set({ time: d.time === state.time ? null : d.time });
  else if ("nextSlot" in d) set({ service: "check", ...near });
  else if ("confirm" in d) {
    if (state.done) calendar();
    else confirmBooking();
  } else if ("move" in d) {
    set({ time: null });
    $("[data-days] .pick")?.focus({ preventScroll: true });
    $("[data-days]").scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
  } else if ("cancel" in d) {
    log = [{ k: "gone", ...state.booked }, ...log].slice(0, 3);
    set({ ...EMPTY, note: "noteGone", was: state.booked });
    $("[data-undo]").focus({ preventScroll: true });
  } else if ("keep" in d) keep();
  else if ("undo" in d) {
    const k = state.was;
    log = [{ k: "back", ...k }, ...log].slice(0, 3);
    arrived = false;
    Object.assign(state, k, { booked: k, was: null, done: true, note: null });
    drawBooking();
    drawClinic();
  }
});

// верхняя дуга на карточке приложения
{
  const W = [28, 24, 27, 28, 29, 37, 35],
    out = [];
  for (const side of [-1, 1]) {
    let a = 0;
    W.forEach((w, i) => {
      const r = 150,
        st = w / r;
      a += st / 2;
      const x = 180 + side * 138 * Math.sin(a),
        y = 204 - 168 * Math.cos(a),
        h = i < 3 ? 24 : 34;
      out.push(
        `<rect x="${-w / 2 + 1.5}" y="${-h / 2}" width="${w - 3}" height="${h}" rx="9" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((side * a * 180) / Math.PI).toFixed(1)})"${side > 0 && i === 4 ? ' class="hot"' : ""}/>`,
      );
      a += st / 2;
    });
  }
  $("[data-arch]").innerHTML = `<path d="M42 250V204A138 168 0 0 1 318 204V250"/>${out.join("")}`;
}

// кнопка записи на телефоне: появляется после первого экрана и прячется у самой записи
if ("IntersectionObserver" in window) {
  const bar = $(".book-bar"),
    seen = new Map();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => seen.set(e.target, e.isIntersecting));
    bar.classList.toggle("on", ![...seen.values()].some(Boolean));
  });
  [".hero", "#booking", "#clinic", ".made"].forEach((q) => io.observe($(q)));
}
if (startLang() === "kk") setLang("kk");
else render();

// ── появление блоков и параллакс (только transform, пока сцена на экране) ──
if (still || !("IntersectionObserver" in window)) $$(".reveal").forEach((e) => e.classList.add("is-visible"));
else {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  $$(".reveal").forEach((e) => io.observe(e));
}
const scene = $("[data-scene]");
if (scene && !still) {
  // data-k — скорость слоя, минус — встречное движение
  const layers = $$("[data-k]", scene).map((e) => [e, +e.dataset.k]);
  let on = true,
    raf = 0,
    y = scrollY;
  const draw = () => {
    raf = 0;
    for (const [e, k] of layers) e.style.transform = `translate3d(0, ${(y * k).toFixed(1)}px, 0)`;
  };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
  }).observe(scene);
  addEventListener(
    "scroll",
    () => {
      y = scrollY;
      if (on && !raf) raf = requestAnimationFrame(draw);
    },
    { passive: true },
  );
  draw();
}
