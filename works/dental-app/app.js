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
const face = (id) => `<img src="../dental/img/${id}-face.webp" width="168" height="168" alt="" decoding="sync">`;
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
const WD = { ru: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], kk: ["жс", "дс", "сс", "ср", "бс", "жм", "сб"] };
const MON = {
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  kk: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"],
};
const money = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₸";
const dayName = (d) => `${d.getDate()} ${MON[lang][d.getMonth()]}`;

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
// Perlamo Mini App — демо. Работает внутри Telegram и в обычном браузере. Ничего не отправляет и не сохраняет.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const RU = {
  ...RU_UI,
  demoTag: "ДЕМО",
  sideTitle: "Клиника <em>внутри Telegram</em>",
  sideText: "Пациент показывает больной зуб на карте и записывается, не выходя из мессенджера. Попробуйте прямо в телефоне справа.",
  side1: "Проведите по зубам",
  side2: "Скажите, что с зубом",
  side3: "Выберите время",
  sideBadge: "Вымышленная клиника · портфолио Qadam Digital",
  sideLink: "Обсудить своё приложение",
  sideSite: "Смотреть сайт клиники",
  hi: "Какой зуб беспокоит?",
  hiName: "{name}, какой зуб беспокоит?",
  hint: "Проведите пальцем. Карта как в зеркале: правая сторона справа.",
  left: "левая",
  right: "правая",
  other: "Вопрос не про зуб",
  o_clean: "Чистка",
  o_white: "Отбеливание",
  o_kids: "Ребёнку",
  numFor: "у врача это зуб {n}",
  up: "Верхний",
  low: "Нижний",
  sr: "правый",
  sl: "левый",
  k1: "центральный резец",
  k2: "боковой резец",
  k3: "клык",
  k4: "первый премоляр",
  k5: "второй премоляр",
  k6: "первый моляр",
  k7: "второй моляр",
  k8: "зуб мудрости",
  what: "Что с ним?",
  y_pain: "Болит",
  y_cold: "Ноет от холодного",
  y_chip: "Скололся",
  y_gone: "Зуба нет",
  y_look: "Просто проверить",
  notDiag: "Это подсказка врачу, а не диагноз.",
  close: "Закрыть",
  back: "Назад",
  when: "Когда удобно?",
  doctor: "Врач",
  stepService: "Услуга",
  stepTime: "День и время",
  choose: "Выберите время",
  book: "Записаться на {time}",
  tooth: "Зуб",
  seen: "Врач увидит заранее",
  doneT: "Вы записаны",
  doneD: "Демо-запись: ничего не отправлено.",
  chat: "Такое сообщение пришлёт бот",
  msg: "{service}. {day} в {time}, {doc}. Напомним заранее.",
  again: "Новая запись",
  move: "Перенести",
  lang: "ҚАЗ",
  langA: "Переключить язык на казахский",
  map: "Карта зубов",
  made: "Нужно такое приложение?",
  fullDay: "На этот день окон нет. Выберите другой.",
  cancel: "Отменить запись",
  gone: "Запись отменена",
  goneD: "Окно снова свободно для других.",
  goneMsg: "Вы отменили запись: {day} в {time}. Если передумаете, запишитесь снова.",
  restore: "Вернуть запись",
  saveMove: "Перенести на {time}",
  keepNote: "Прежняя запись держится за вами: {day}, {time}.",
  keepT: "Оставить как было",
};
Object.assign(KK, {
  cancel: "Жазбаны жою",
  gone: "Жазба жойылды",
  goneD: "Уақыт басқаларға қайта босады.",
  goneMsg: "Сіз жазбаны жойдыңыз: {day}, сағат {time}. Ойыңыз өзгерсе, қайта жазылыңыз.",
  restore: "Жазбаны қайтару",
  saveMove: "{time} уақытына ауыстыру",
  keepNote: "Бұрынғы жазба сізде қалады: {day}, {time}.",
  keepT: "Бұрынғысын қалдыру",
  sideTitle: "Клиника <em>Telegram ішінде</em>",
  sideText: "Пациент ауырған тісін картадан көрсетіп, мессенджерден шықпай жазылады. Оң жақтағы телефоннан байқап көріңіз.",
  side1: "Тістердің үстінен жүргізіңіз",
  side2: "Тіске не болғанын айтыңыз",
  side3: "Уақытты таңдаңыз",
  sideBadge: "Ойдан шығарылған клиника · Qadam Digital",
  sideLink: "Өз қосымшаңызды талқылау",
  sideSite: "Клиника сайтын көру",
  hi: "Қай тіс мазалайды?",
  hiName: "{name}, қай тіс мазалайды?",
  hint: "Саусағыңызды жүргізіңіз. Карта айнадағыдай: оң жақ оң жақта.",
  left: "сол жақ",
  right: "оң жақ",
  other: "Сұрақ тіс туралы емес",
  o_clean: "Тазалау",
  o_white: "Ағарту",
  o_kids: "Балаға",
  numFor: "дәрігерде бұл {n}-тіс",
  up: "Жоғарғы",
  low: "Төменгі",
  sr: "оң жақ",
  sl: "сол жақ",
  k1: "орталық күрек тіс",
  k2: "бүйір күрек тіс",
  k3: "сойдақ тіс",
  k4: "бірінші кіші азу",
  k5: "екінші кіші азу",
  k6: "бірінші үлкен азу",
  k7: "екінші үлкен азу",
  k8: "ақыл тіс",
  what: "Оған не болды?",
  y_pain: "Ауырады",
  y_cold: "Суыққа сыздайды",
  y_chip: "Сынып қалды",
  y_gone: "Тіс жоқ",
  y_look: "Жай тексеру",
  notDiag: "Бұл дәрігерге кеңес, диагноз емес.",
  close: "Жабу",
  back: "Артқа",
  when: "Қашан ыңғайлы?",
  doctor: "Дәрігер",
  choose: "Уақытты таңдаңыз",
  book: "{time} уақытына жазылу",
  tooth: "Тіс",
  seen: "Дәрігер алдын ала көреді",
  doneT: "Сіз жазылдыңыз",
  doneD: "Демо-жазба: ештеңе жіберілген жоқ.",
  chat: "Бот осындай хабарлама жібереді",
  msg: "{service}. {day}, сағат {time}, {doc}. Алдын ала еске саламыз.",
  again: "Жаңа жазба",
  lang: "РУС",
  langA: "Тілді орысшаға ауыстыру",
  map: "Тістер картасы",
  made: "Осындай қосымша керек пе?",
  fullDay: "Бұл күні бос уақыт жоқ. Басқа күнді таңдаңыз.",
});
let place = () => {},
  lang = startLang(),
  tg = null;
const t = (k, v = {}) => String((lang === "kk" ? KK : RU)[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const buzz = (kind) => {
  const h = tg?.isVersionAtLeast("6.1") && tg.HapticFeedback;
  if (!h) return;
  if (kind === "tick") h.selectionChanged();
  else if (kind === "ok") h.notificationOccurred("success");
  else h.impactOccurred("light");
};

// ── карта: 32 зуба стоят по дуге, ширина каждого пропорциональна настоящей ──
const W_UP = [8.5, 6.5, 7.5, 7, 7, 10, 9, 8.5],
  W_LOW = [6, 6, 7, 7, 7, 10.6, 10, 9],
  DEEP = [7.5, 7.5, 9, 10, 10.5, 12, 12, 11];
const A = 132,
  B = 168,
  END = 1.62,
  CX = 180,
  arc = [];
for (let i = 0, len = 0, px = 0, py = -B; i <= 400; i++) {
  const a = (END * i) / 400,
    x = A * Math.sin(a),
    y = -B * Math.cos(a);
  len += Math.hypot(x - px, y - py);
  arc.push([len, x, y, a]);
  px = x;
  py = y;
}
const LEN = arc[400][0],
  TEETH = [];
for (const up of [true, false])
  for (const right of [true, false]) {
    const w = up ? W_UP : W_LOW,
      k = LEN / w.reduce((x, y) => x + y);
    let from = 0;
    w.forEach((v, i) => {
      const mid = (from + v / 2) * k;
      from += v;
      const [, x, y, a] = arc.find((p) => p[0] >= mid),
        turn = (Math.atan2(Math.sin(a) / A, Math.cos(a) / B) * 180) / Math.PI;
      TEETH.push({
        id: (up ? (right ? 1 : 2) : right ? 4 : 3) * 10 + i + 1,
        n: i + 1,
        up,
        right,
        x: CX + (right ? x : -x),
        y: up ? 200 + y : 292 - y,
        rot: up ? (right ? turn : -turn) : 180 - (right ? turn : -turn),
        w: v * k * 0.94,
        h: DEEP[i] * 3.05,
      });
    });
  }
const name = (o) => `${t(o.up ? "up" : "low")} ${t(o.right ? "sr" : "sl")} ${t("k" + o.n)}`;
// вид сверху: резцы — лопатки, клыки — ромбы, жевательные — с бороздками
const above = ({ n, w, h }) => {
  const a = w / 2,
    b = h / 2;
  if (n < 3)
    return `<path d="M${-a} ${b * 0.25}Q${-a} ${-b * 0.7} 0 ${-b * 0.78}T${a} ${b * 0.25}Q${a * 0.5} ${b * 0.8} 0 ${b * 0.8}T${-a} ${b * 0.25}Z"/><path class="fs" d="M${-a * 0.6} ${-b * 0.1}Q0 ${-b * 0.34} ${a * 0.6} ${-b * 0.1}"/>`;
  if (n === 3)
    return `<path d="M0 ${-b}Q${a} ${-b * 0.8} ${a} 0Q${a} ${b * 0.85} 0 ${b * 0.85}Q${-a} ${b * 0.85} ${-a} 0Q${-a} ${-b * 0.8} 0 ${-b}Z"/><path class="fs" d="M${-a * 0.45} ${b * 0.1}L0 ${-b * 0.22}L${a * 0.45} ${b * 0.1}"/>`;
  const box = `<rect x="${-a}" y="${-b}" width="${w}" height="${h}" rx="${Math.min(a, b) * 0.72}"/>`;
  return n < 6
    ? `${box}<path class="fs" d="M${-a * 0.55} 0Q0 ${b * 0.24} ${a * 0.55} 0"/>`
    : `${box}<path class="fs" d="M${-a * 0.62} ${-b * 0.06}Q0 ${b * 0.22} ${a * 0.62} ${-b * 0.06}M${-a * 0.2} ${-b * 0.6}Q${a * 0.04} 0 ${-a * 0.12} ${b * 0.6}M${a * 0.28} ${-b * 0.52}L${a * 0.22} ${b * 0.5}"/>`;
};
const gum = (() => {
  const p = arc.filter((_, i) => i % 10 === 0),
    line = [...p]
      .reverse()
      .map(([, x, y]) => [-x, y])
      .concat(p.map(([, x, y]) => [x, y]));
  const d = (f) => "M" + line.map(([x, y]) => `${(CX + x).toFixed(1)} ${f(y).toFixed(1)}`).join("L");
  return [d((y) => 200 + y), d((y) => 292 - y)];
})();
// вид сбоку для крупного плана; верхние зубы перевёрнуты корнями вверх
const SIDE = [
  "M108 40C92 40 86 60 90 96c4 34 14 50 20 86 8 50 18 134 40 134s32-84 40-134c6-36 16-52 20-86 4-36-2-56-18-56Z",
  "M150 26c-22 12-60 42-62 80-2 32 18 50 24 84 10 52 16 130 38 130s28-78 38-130c6-34 26-52 24-84-2-38-40-68-62-80Z",
  "M150 62c-16-24-62-26-70 12-8 36 12 60 20 96 10 48 20 144 50 144s40-96 50-144c8-36 28-60 20-96-8-38-54-36-70-12Z",
  "M150 58C118 24 58 24 38 72c-18 44-2 88 14 124 13 30 15 66 25 106 7 28 31 30 39 2 8-30 9-68 34-68s26 38 34 68c8 28 32 26 39-2 10-40 12-76 25-106 16-36 32-80 14-124-20-48-80-48-112-14Z",
];
const closeUp = (o, y) => {
  const d = SIDE[o.n < 3 ? 0 : o.n === 3 ? 1 : o.n < 6 ? 2 : 3];
  return `<svg class="big y-${y}" viewBox="0 0 300 350" aria-hidden="true"><g${o.up ? ' transform="matrix(1 0 0 -1 0 350)"' : ""}><path class="body" d="${d}" fill="url(#pearl)"/><path class="aura" d="${d}"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><ellipse class="glint" cx="${o.n > 5 ? 84 : 118}" cy="100" rx="9" ry="22" fill="#fff" transform="rotate(14 112 100)"/>${y === "chip" ? '<path class="crack" d="M184 44l-16 32 20 14-24 40"/>' : ""}</g></svg>`;
};

const SIGNS = { pain: "check", cold: "check", chip: "fill", gone: "impl", look: "check" };
const blank = () => ({ old: null, off: false, screen: "map", tooth: null, sign: null, service: null, doctor: null, day: 0, time: null });
let mine = []; // прежние записи этого же человека: их окна уже заняты
let s = blank(),
  hover = null,
  userName = "",
  lastTooth = 46;
const svc = () => SERVICES.find((x) => x.id === s.service);
const mins = (x) => +x.slice(0, 2) * 60 + +x.slice(3);
const isFree = (doc, day, time) =>
  TIMES.filter((x) => mins(x) >= mins(time) && mins(x) < mins(time) + svc().dur).every(
    (x) =>
      !busy(doc, day, x) &&
      !mine.some((m) => m.doctor === doc && days[m.day] === day && mins(x) >= mins(m.time) && mins(x) < mins(m.time) + m.dur),
  );
const toothBy = (id) => TEETH.find((x) => x.id === id);
const app = $(".app"),
  map = $("[data-map]");

function drawMap() {
  map.innerHTML =
    `<defs><radialGradient id="pearl" cx=".36" cy=".2" r=".95"><stop offset="0" stop-color="#fffdfb"/><stop offset=".34" stop-color="#fdeee6"/><stop offset=".6" stop-color="#eed3d3"/><stop offset=".82" stop-color="#c8a9bd"/><stop offset="1" stop-color="#8f6a86"/></radialGradient><radialGradient id="cap" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fffdfb"/><stop offset=".55" stop-color="#fbe9e1"/><stop offset="1" stop-color="#d3b3bb"/></radialGradient></defs>` +
    gum.map((d) => `<path class="gum" d="${d}"/><path class="gum in" d="${d}"/>`).join("") +
    TEETH.map(
      (o) =>
        `<g transform="translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.rot.toFixed(1)})"><g class="tooth" data-tooth="${o.id}" role="button" tabindex="-1" style="--i:${o.n}">${above(o)}</g></g>`,
    ).join("");
}
function mark() {
  const cur = hover ?? s.tooth,
    o = cur && toothBy(cur);
  $$("[data-tooth]").forEach((e) => {
    const id = +e.dataset.tooth,
      on = id === cur;
    e.classList.toggle("on", on);
    e.setAttribute("aria-label", `${id}, ${name(toothBy(id))}`);
    e.setAttribute("aria-pressed", on);
    e.setAttribute("tabindex", id === (cur ?? lastTooth) ? 0 : -1);
  });
  $("[data-name]").textContent = o ? name(o) : "?";
  $("[data-num]").textContent = cur ? t("numFor", { n: cur }) : "";
}
function render() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((e) => {
    e.innerHTML = t(e.dataset.i18n);
  });
  $$("[data-home]").forEach((e) => {
    e.href = lang === "kk" ? "../../kz/#contact" : "../../#contact";
  });
  $("[data-lang]").textContent = t("lang");
  for (const [q, k] of [
    ["[data-lang]", "langA"],
    ["[data-back]", "back"],
    ["[data-close]", "close"],
    ["[data-map]", "map"],
  ])
    $(q).setAttribute("aria-label", t(k));
  $("[data-hi]").textContent = userName ? t("hiName", { name: userName }) : t("hi");
  const sheet = s.screen === "map" && !!s.tooth;
  app.dataset.screen = s.screen;
  app.classList.toggle("has-sheet", sheet);
  $$("[data-view]").forEach((e) => {
    e.inert = e.dataset.view !== s.screen;
  });
  $("[data-sheet]").inert = !sheet;
  $("[data-others]").parentNode.inert = sheet;
  $("[data-back]").hidden = s.screen !== "time";
  mark();
  if (s.tooth) {
    const o = toothBy(s.tooth);
    $("[data-big]").innerHTML = closeUp(o, s.sign || "none");
    $("[data-sheet-num]").textContent = `${t("tooth")} ${s.tooth}`;
    $("[data-sheet-name]").textContent = name(o);
    $$("[data-sign]").forEach((b) => b.setAttribute("aria-pressed", s.sign === b.dataset.sign));
  }
  if (sheet) lift();
  $("[data-others]").innerHTML = ["clean", "white", "kids"]
    .map((k) => `<button type="button" class="chip" data-other="${k}">${t("o_" + k)}</button>`)
    .join("");
  if (s.service) drawTime();
  if (s.screen === "done") drawDone();
  if (tg?.isVersionAtLeast("6.1")) {
    if (s.screen === "time" || sheet) tg.BackButton.show();
    else tg.BackButton.hide();
  }
}
// карта уменьшается и встаёт так, чтобы выбранный зуб был виден над карточкой
function lift() {
  const m = $(".mouth"),
    w = m.offsetWidth,
    h = m.offsetHeight,
    k = Math.min(w / 360, h / 492),
    zoom = app.offsetHeight < 640 ? 0.6 : 0.72;
  const y = ((h - 492 * k) / 2 + toothBy(s.tooth).y * k) * zoom,
    room = app.clientHeight - $("[data-sheet]").offsetHeight;
  m.style.setProperty("--lift", `${Math.round(Math.min(66 - m.offsetTop, room - 34 - m.offsetTop - y))}px`);
  m.style.setProperty("--zoom", zoom);
}
addEventListener("resize", () => {
  if (app.classList.contains("has-sheet")) lift();
});
const about = () => `${t("tooth")} ${s.tooth}, ${t("y_" + s.sign).toLowerCase()}`;
function drawTime() {
  const keep = document.activeElement?.dataset?.key,
    x = svc(),
    day = days[s.day];
  $("[data-topic]").innerHTML =
    `<b>${t("s_" + s.service)}</b><span>${s.tooth ? about() + " · " : ""}${t("min", { n: x.dur })} · ${money(x.price)}</span>`;
  $("[data-docs]").innerHTML = x.docs
    .map((id) => {
      const d = DOCTORS.find((v) => v.id === id);
      return `<button type="button" class="doc" data-doc="${id}" data-key="d${id}" aria-pressed="${s.doctor === id}"><span class="ava" style="--tone:${d.tone}">${d.svg}</span><span><b>${t(id)}</b><small>${t(id + "_r")}</small></span></button>`;
    })
    .join("");
  $("[data-days]").innerHTML = days
    .map(
      (d, i) =>
        `<button type="button" class="day" data-day="${i}" data-key="y${i}" aria-pressed="${i === s.day}" aria-label="${dayName(d)}"><small>${WD[lang][d.getDay()]}</small><b>${d.getDate()}</b></button>`,
    )
    .join("");
  const free = TIMES.filter((v) => isFree(s.doctor, day, v));
  if (!free.includes(s.time)) s.time = null;
  $("[data-times]").innerHTML = free.length
    ? free
        .map((v) => `<button type="button" class="time" data-time="${v}" data-key="t${v}" aria-pressed="${v === s.time}">${v}</button>`)
        .join("")
    : `<p>${t("fullDay")}</p>`;
  $("[data-kept]").hidden = !s.old;
  if (s.old) $("[data-kept] span").textContent = t("keepNote", { day: dayName(days[s.old.day]), time: s.old.time });
  const b = $("[data-book]");
  b.disabled = !s.time;
  b.textContent = s.time ? t(s.old ? "saveMove" : "book", { time: s.time }) : t("choose");
  if (keep) $(`[data-key="${keep}"]`)?.focus({ preventScroll: true });
}
function drawDone() {
  const d = days[s.day];
  $("[data-t-day]").textContent = d.getDate();
  $("[data-t-month]").textContent = `${MON[lang][d.getMonth()]}, ${WD[lang][d.getDay()]}`;
  $("[data-t-time]").textContent = s.time;
  $("[data-t-rows]").innerHTML =
    `<div><dt>${t("doctor")}</dt><dd>${t(s.doctor)}</dd></div><div><dt>${t(s.tooth ? "seen" : "stepService")}</dt><dd>${s.tooth ? about() : t("s_" + s.service)}</dd></div>`;
  $("[data-t-tooth]").innerHTML = s.tooth ? closeUp(toothBy(s.tooth), s.sign) : "";
  $('[data-view="done"]').classList.toggle("off", s.off);
  $("[data-done-title]").textContent = t(s.off ? "gone" : "doneT");
  $("[data-done-text]").textContent = t(s.off ? "goneD" : "doneD");
  $("[data-move]").hidden = $("[data-cancel]").hidden = s.off;
  $("[data-restore]").hidden = !s.off;
  $("[data-msg]").textContent = t(s.off ? "goneMsg" : "msg", {
    service: t("s_" + s.service),
    day: dayName(d),
    time: s.time,
    doc: t(s.doctor),
  });
}
const go = (patch) => {
  Object.assign(s, patch);
  render();
};
function pick(service, extra = {}) {
  go({ ...extra, service, doctor: SERVICES.find((v) => v.id === service).docs[0], time: null, screen: "time" });
  $(".scroll").scrollTop = 0;
  buzz("tap");
}
const back = () =>
  s.screen === "time" && s.old
    ? go({ ...s.old, old: null, screen: "done" })
    : s.screen === "time"
      ? go({ screen: "map", service: null, time: null })
      : go({ tooth: null, sign: null });

// палец скользит по дуге: выбирается ближайший зуб, в Telegram каждый зуб отдаётся лёгким щелчком
const nearest = (e) => {
  const m = map.getScreenCTM(),
    x = (e.clientX - m.e) / m.a,
    y = (e.clientY - m.f) / m.d;
  let best = null,
    min = 46;
  for (const o of TEETH) {
    const d = Math.hypot(o.x - x, o.y - y);
    if (d < min) {
      min = d;
      best = o.id;
    }
  }
  return best;
};
let down = false;
map.addEventListener("pointerdown", (e) => {
  const n = nearest(e);
  if (!n) {
    if (s.tooth) back();
    return;
  }
  down = true;
  map.setPointerCapture(e.pointerId);
  hover = n;
  buzz("tick");
  mark();
});
map.addEventListener("pointermove", (e) => {
  if (!down && (e.pointerType !== "mouse" || s.tooth)) return;
  const n = nearest(e);
  if (n === hover || (down && !n)) return;
  hover = n;
  if (n) buzz("tick");
  mark();
});
const drop = (ok) => {
  if (!down) return;
  const n = hover;
  down = false;
  hover = null;
  if (ok && n) {
    lastTooth = n;
    go({ tooth: n, sign: null });
  } else mark();
};
map.addEventListener("pointerup", () => drop(true));
map.addEventListener("pointercancel", () => drop(false));
map.addEventListener("pointerleave", () => {
  if (!down && hover) {
    hover = null;
    mark();
  }
});
const ROWS = [
  [28, 27, 26, 25, 24, 23, 22, 21, 11, 12, 13, 14, 15, 16, 17, 18],
  [38, 37, 36, 35, 34, 33, 32, 31, 41, 42, 43, 44, 45, 46, 47, 48],
];
map.addEventListener("keydown", (e) => {
  const id = +e.target.dataset?.tooth;
  if (!id) return;
  const r = id < 30 ? 0 : 1,
    i = ROWS[r].indexOf(id);
  const to = { ArrowRight: ROWS[r][i + 1], ArrowLeft: ROWS[r][i - 1], ArrowDown: ROWS[1][i], ArrowUp: ROWS[0][i] }[e.key];
  if (to) {
    e.preventDefault();
    lastTooth = to;
    hover = to;
    mark();
    hover = null;
    $(`[data-tooth="${to}"]`).focus();
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    lastTooth = id;
    go({ tooth: id, sign: null });
    $("[data-sign]").focus({ preventScroll: true });
  }
});
addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || s.screen === "done" || (s.screen === "map" && !s.tooth)) return;
  back();
  if (s.screen === "map") $(`[data-tooth="${lastTooth}"]`).focus({ preventScroll: true });
});

let pending = 0;
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("lang" in d) {
    lang = lang === "ru" ? "kk" : "ru";
    keepLang(lang);
    render();
  } else if (d.sign) {
    const same = pending && s.sign === d.sign;
    clearTimeout(pending);
    pending = 0;
    go({ sign: same ? null : d.sign });
    buzz("tick"); // второе нажатие до перехода отменяет выбор
    if (!same)
      pending = setTimeout(
        () => {
          pending = 0;
          if (s.sign === d.sign && s.screen === "map" && s.tooth) {
            pick(SIGNS[d.sign]);
            place();
          }
        },
        still ? 0 : 700,
      );
  } else if (d.other) pick(d.other, { tooth: null, sign: null });
  else if ("close" in d || "back" in d) back();
  else if (d.doc) {
    go({ doctor: d.doc });
    buzz("tick");
  } else if (d.day) {
    go({ day: +d.day });
    buzz("tick");
  } else if (d.time) {
    go({ time: s.time === d.time ? null : d.time });
    buzz("tick");
  } else if ("book" in d) {
    go({ screen: "done", old: null });
    $('[data-view="done"]').scrollTop = 0;
    $("[data-done-title]").focus({ preventScroll: true });
    buzz("ok");
  } else if ("move" in d) {
    go({ screen: "time", time: null, old: { service: s.service, doctor: s.doctor, day: s.day, time: s.time } });
    $(".scroll").scrollTop = 0;
  } else if ("cancel" in d) {
    go({ off: true });
    $('[data-view="done"]').scrollTop = 0;
    $("[data-done-title]").focus({ preventScroll: true });
    buzz("tap");
  } else if ("restore" in d) {
    go({ off: false });
    $("[data-done-title]").focus({ preventScroll: true });
    buzz("ok");
  } else if ("again" in d) {
    if (!s.off) mine.push({ doctor: s.doctor, day: s.day, time: s.time, dur: svc().dur });
    s = blank();
    render();
  }
});
drawMap();
$("[data-signs]").innerHTML = Object.keys(SIGNS)
  .map((k) => `<button type="button" class="chip" data-sign="${k}" data-i18n="y_${k}"></button>`)
  .join("");
render();
// «Назад» в браузере идёт по тем же шагам, что кнопка на экране; в Telegram для этого есть своя кнопка
if (!/tgWebApp/.test(location.hash))
  place = route({
    get: () => ({
      k: s.screen === "map" ? (s.tooth ? "sheet" : "map") : s.screen,
      d: s.screen === "map" ? (s.tooth ? 1 : 0) : s.screen === "time" ? 2 : 1.5,
      data: { ...s },
    }),
    set: (data) => (s.screen === "time" && s.old ? back() : s.screen === "done" ? go(blank()) : go(data)),
  });
requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    app.classList.add("ready");
    setTimeout(() => app.classList.add("live"), 1100);
  }),
);

// официальный скрипт Telegram нужен только внутри Telegram; в браузере внешних запросов нет
if (/tgWebApp/.test(location.hash)) {
  document.documentElement.classList.add("in-tg");
  const js = document.createElement("script");
  js.src = "https://telegram.org/js/telegram-web-app.js";
  js.onload = () => {
    tg = window.Telegram?.WebApp;
    if (!tg) return;
    tg.ready();
    tg.expand();
    if (tg.isVersionAtLeast("6.1")) {
      tg.setHeaderColor(tg.isVersionAtLeast("6.9") ? "#35101f" : "secondary_bg_color");
      tg.setBackgroundColor("#35101f");
      tg.BackButton.onClick(back);
    }
    if (tg.isVersionAtLeast("7.7")) tg.disableVerticalSwipes();
    const u = tg.initDataUnsafe?.user;
    userName = u?.first_name || ""; // имя только на экране, никуда не уходит
    if (u?.language_code === "kk" && !localStorage.getItem(LANG_KEY)) lang = "kk"; // выбранный человеком язык важнее языка Telegram
    $$("[data-home]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        tg.openLink(a.href);
      }),
    );
    render();
  };
  document.head.append(js);
}
