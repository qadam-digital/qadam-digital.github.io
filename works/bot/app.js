// Имитация Telegram-бота заявок. К Telegram не подключается, ничего не отправляет и не сохраняет.
const RU_UI = {
  askFix: "Что исправить?",
  askWhat: "Выберите заново:",
  waitWork: "Заявка у владельца, ответ пришёл.",
  p_ok: "Всё верно",
  nightWhen: "Сегодня мы уже закрыты. Когда ещё удобно?",
  callSoon: "Позвоню через час",
  soon: "{Who} увидел заявку и позвонит в течение часа.",
  doneSoon: "Звонок через час. Клиент уведомлён",
  stSoon: "Звонок через час",
  finish: "Закрыть заявку",
  cancelReq: "Отменить заявку",
  goneMe: "Заявку №{n} отменили. Если передумаете, напишите нам снова.",
  goneReq: "Клиент отменил заявку",
  over2: "Заявка отменена. Можно начать заново.",
  goneEmpty: "Ваша заявка отменена и снята с доски.",
  toBack: "Вернуть",
  reopened: "Заявку №{n} снова открыли: ещё работаем над ней.",
  n6: "Заявка отменена: владелец видит это сразу и не звонит зря.",
  n7: "Заявку вернули в работу, клиент об этом знает.",
  menuOpen: "Открыть меню",
  menuClose: "Закрыть меню",
  play: "Показать весь путь",
  stop: "Остановить",
  hello: "Здравствуйте! Это {name}. Что нужно сделать?",
  askSize: "Хорошо. Какая примерно длина?",
  askWhen: "Когда хотите получить?",
  askContact: "Куда {to} написать или позвонить?",
  check: "Проверьте, всё верно?",
  sentDay: "Готово, заявка №{n} у {at}. Ответим сегодня.",
  sentNight: "Готово, заявка №{n} принята. Сейчас ночь, {who} ответит утром после 9:00.",
  edit: "Хорошо, давайте заново. Что нужно сделать?",
  taken: "{Who} взял вашу заявку в работу и скоро свяжется с вами.",
  later: "{Who} увидел заявку и позвонит завтра.",
  w_kitchen: "Кухня",
  w_closet: "Шкаф",
  w_table: "Стол",
  w_other: "Другое",
  z_small: "До 2 метров",
  z_mid: "2–3 метра",
  z_big: "Больше 3 метров",
  z_unknown: "Нужен замер",
  d_month: "В этом месяце",
  d_two: "За 1–2 месяца",
  d_price: "Пока узнаю цену",
  share: "Отправить контакт-пример",
  contact: "Айгерим, +7 700 000 00 00",
  send: "Отправить {to}",
  fix: "Исправить",
  j_what: "Что нужно",
  j_size: "Размер",
  j_when: "Срок",
  j_contact: "Контакт",
  j_time: "Время",
  j_status: "Статус",
  quietDay: "Пока тихо",
  quietNight: "Режим сна",
  newReq: "Новая заявка",
  silent: "без звука",
  now: "сейчас",
  take: "Взять в работу",
  callLater: "Позвоню завтра",
  doneTake: "В работе. Клиент уведомлён",
  doneLater: "Звонок завтра. Клиент уведомлён",
  stNew: "Новые",
  stTake: "В работе",
  stLater: "Звонок завтра",
  waitOwner: "Заявка у владельца. Ответьте за него.",
  over: "Диалог завершён. Можно начать заново.",
  empty: "Пройдите диалог, и ваша заявка встанет сюда.",
  n0: "Вы — клиент. Нажимайте ответы в телефоне.",
  n1: "Бот запоминает ответы и собирает из них карточку.",
  n2: "Заявка ушла через сервер бота.",
  n3: "Теперь вы — владелец. Решите, что ответить клиенту.",
  n4: "Круг замкнулся: клиент получил ответ, а заявка на доске перешла в работу.",
  n5: "Заявка закрыта: клиент получил сообщение, доска и сводка обновились.",
  closed: "Всё готово, заявка №{n} закрыта. Спасибо, что написали нам!",
  doneDone: "Готово. Клиент уведомлён",
  m_who: "мастер",
  m_Who: "Мастер",
  m_at: "мастера",
  m_to: "мастеру",
  a_who: "администратор",
  a_Who: "Администратор",
  a_at: "администратора",
  a_to: "администратору",
  name_wood: "Тоғыз Тақтай",
  name_salon: "Салон красоты",
  name_auto: "Автосервис",
  name_edu: "Учебный центр",
  botRole: "бот мастерской",
  salon_botRole: "бот салона",
  auto_botRole: "бот автосервиса",
  edu_botRole: "бот центра",
  wood_hello: "Здравствуйте! Это мастерская «Тоғыз Тақтай». Что нужно сделать?",
  salon_hello: "Здравствуйте! Это салон красоты. На что записать?",
  auto_hello: "Здравствуйте! Это автосервис. Что с машиной?",
  edu_hello: "Здравствуйте! Это учебный центр. Какой предмет нужен?",
  salon_edit: "Хорошо, давайте заново. На что записать?",
  auto_edit: "Хорошо, давайте заново. Что с машиной?",
  edu_edit: "Хорошо, давайте заново. Какой предмет нужен?",
  salon_askSize: "Отлично. К какому мастеру?",
  auto_askSize: "Понял. Какая машина?",
  edu_askSize: "Отлично. Какой класс?",
  salon_askWhen: "Когда удобно прийти?",
  auto_askWhen: "Когда удобно заехать?",
  edu_askWhen: "Когда удобно заниматься?",
  salon_j_what: "Услуга",
  salon_j_size: "Мастер",
  salon_j_when: "Когда",
  auto_j_what: "Работа",
  auto_j_size: "Машина",
  auto_j_when: "Когда",
  edu_j_what: "Предмет",
  edu_j_size: "Класс",
  edu_j_when: "Когда",
  w_cut: "Стрижка",
  w_color: "Окрашивание",
  w_nails: "Маникюр",
  w_brows: "Брови",
  z_any: "Любой свободный",
  z_mine: "Мой постоянный",
  z_top: "Топ-мастер",
  d_today: "Сегодня",
  d_tomorrow: "Завтра",
  d_weekend: "В выходные",
  w_diag: "Диагностика",
  w_oil: "Замена масла",
  w_brakes: "Тормоза",
  w_noise: "Странный звук",
  z_sedan: "Легковая",
  z_suv: "Кроссовер",
  z_van: "Грузовая",
  d_week: "На этой неделе",
  w_math: "Математика",
  w_phys: "Физика",
  w_eng: "Английский",
  w_ent: "Подготовка к ЕНТ",
  z_g5: "5–8 класс",
  z_g9: "9–10 класс",
  z_g11: "11 класс",
  d_morning: "Утром",
  d_evening: "После школы",
  stDone: "Готово",
  fromYou: "из вашего диалога",
  sample: "пример",
  toWork: "В работу",
  toDone: "Готово",
  sumTitle: "Сводка за день",
  sumAll: "Всего заявок: {n}",
  sumWait: "Есть заявки без ответа.",
  sumClear: "Все заявки разобраны.",
};
const KK = {
  askFix: "Нені түзетеміз?",
  askWhat: "Қайта таңдаңыз:",
  waitWork: "Өтінім иесінде, жауап келді.",
  p_ok: "Бәрі дұрыс",
  nightWhen: "Бүгін жабылып қойдық. Тағы қашан ыңғайлы?",
  callSoon: "Бір сағатта қоңырау шаламын",
  soon: "{Who} өтінімді көрді, бір сағат ішінде қоңырау шалады.",
  doneSoon: "Бір сағатта қоңырау. Клиентке хабарланды",
  stSoon: "Бір сағатта қоңырау",
  finish: "Өтінімді жабу",
  cancelReq: "Өтінімді болдырмау",
  goneMe: "№{n} өтінім тоқтатылды. Ойыңыз өзгерсе, бізге қайта жазыңыз.",
  goneReq: "Клиент өтінімді тоқтатты",
  over2: "Өтінім тоқтатылды. Қайта бастауға болады.",
  goneEmpty: "Өтініміңіз тоқтатылып, тақтадан алынды.",
  toBack: "Қайтару",
  reopened: "№{n} өтінім қайта ашылды: әлі жұмыс істеп жатырмыз.",
  n6: "Өтінім тоқтатылды: иесі мұны бірден көреді, бекер қоңырау шалмайды.",
  n7: "Өтінім жұмысқа қайтарылды, клиент бұл туралы біледі.",
  metaTitle: "«Тоғыз Тақтай» шеберханасының өтінім боты · демо",
  metaDesc:
    "Өтінімге арналған Telegram-боттың демонстрациясы: клиент төрт сұраққа жауап береді, ойдан шығарылған шеберхананың иесі дайын өтінімді бірден алады.",
  skip: "Мазмұнға өту",
  navTry: "Байқап көру",
  navHow: "Не істей алады",
  navJournal: "Тақта",
  navFaq: "Сұрақтар",
  menuOpen: "Мәзірді ашу",
  menuClose: "Мәзірді жабу",
  play: "Толық жолын көрсету",
  stop: "Тоқтату",
  reset: "Қайта бастау",
  demoTag: "ДЕМО",
  demoText: "Ойдан шығарылған шеберхана",
  heroTitle: "Клиент жазды.<br>Өтінім <em>сізде</em>",
  heroText:
    "Telegram-бот клиенттен өзі сұрап, иесіне дайын карточка жібереді. Телефонда клиент болып жауап беріңіз немесе толық жолын көріңіз.",
  client: "Клиент",
  owner: "Иесі",
  clientPhone: "Клиенттің телефоны",
  ownerPhone: "Иесінің телефоны",
  botRole: "шеберхана боты",
  howTitle: "Сіз жұмыс істегенде,<br>бот <em>өтінім қабылдайды</em>",
  b1t: "Тек керегін сұрайды",
  b1d: "Дайын жауаптары бар төрт сұрақ. Клиентке ұзақ хабарлама ойлап табудың қажеті жоқ.",
  b2t: "Ұйықтамайды және оятпайды",
  b2d: "Түнде клиент бірден жауап алады, ал иесіне хабарлама дыбыссыз келеді.",
  b2link: "Демода түнді қосу",
  b3t: "Бір батырмамен жауап бересіз",
  b3d: "«Жұмысқа алу» батырмасын бассаңыз, клиент өзін естігенін бірден көреді.",
  takenShort: "Шебер сізге хабарласады",
  b4t: "Бот кілті серверде сақталады",
  b4d: "Нақты жобада бот сервер арқылы жұмыс істейді: кілттер клиенттің телефонына түспейді, ал контактілерді қайда сақтауды іске қосқанға дейін бірге шешеміз.",
  jTitle: "Бірде-бір өтінім <em>жоғалмайды</em>",
  jLead: "Әр өтінім тақтаға түседі. Карточканы әрі қарай жылжытыңыз: клиент хабарлама алады, ал иесінің қорытындысы өзі қайта есептеледі.",
  faqTitle: "Бот туралы <em>қысқаша</em>",
  q1: "Бұл нақты бот па?",
  a1: "Жоқ, бұл — беттегі имитация. Шеберхана, клиент және телефон нөмірі ойдан шығарылған, бет Telegram-ға қосылмайды және ештеңе жібермейді.",
  q2: "Тек жиһазға ғана арналған ба?",
  a2: "Жоқ. Беттің басында бизнес түрін ауыстырыңыз: сұрақтар, жауаптар және тақта бірден өзгереді. Басқа салаға да осылай бейімделеді.",
  q3: "Клиенттер WhatsApp-қа жазса ше?",
  a3: "Онда ережелер де, қосылу тәсілі де басқа. Мүмкіндігі мен құнын жұмыс басталғанға дейін бөлек тексереміз.",
  closing: "Қаншалықты жылдам екенін <em>тағы көріңіз</em>",
  footer: "Ойдан шығарылған шеберхана. Qadam Digital демонстрациялық жобасы, 2026. Telegram-мен байланысы жоқ және оның өнімі емес.",
  toTop: "Жоғары",
  hello: "Сәлеметсіз бе! Бұл — {name}. Не жасау керек?",
  askSize: "Жақсы. Ұзындығы шамамен қандай?",
  askWhen: "Қашан алғыңыз келеді?",
  askContact: "{Who} қайда жазсын немесе қоңырау шалсын?",
  check: "Тексеріңіз, бәрі дұрыс па?",
  sentDay: "Дайын, №{n} өтінім {at}. Бүгін жауап береміз.",
  sentNight: "Дайын, №{n} өтінім қабылданды. Қазір түн, {who} таңғы 9:00-ден кейін жауап береді.",
  edit: "Жақсы, қайтадан бастайық. Не жасау керек?",
  taken: "{Who} өтініміңізді жұмысқа алды, жақында хабарласады.",
  later: "{Who} өтінімді көрді, ертең қоңырау шалады.",
  w_kitchen: "Ас үй",
  w_closet: "Шкаф",
  w_table: "Үстел",
  w_other: "Басқа",
  z_small: "2 метрге дейін",
  z_mid: "2–3 метр",
  z_big: "3 метрден көп",
  z_unknown: "Өлшеу керек",
  d_month: "Осы айда",
  d_two: "1–2 айда",
  d_price: "Әзірге бағасын білемін",
  share: "Үлгі контактіні жіберу",
  contact: "Айгерім, +7 700 000 00 00",
  send: "{to} жіберу",
  fix: "Түзету",
  j_what: "Не керек",
  j_size: "Өлшемі",
  j_when: "Мерзімі",
  j_contact: "Контакт",
  j_time: "Уақыты",
  j_status: "Күйі",
  quietDay: "Әзірге тыныш",
  quietNight: "Ұйқы режимі",
  newReq: "Жаңа өтінім",
  silent: "дыбыссыз",
  now: "қазір",
  take: "Жұмысқа алу",
  callLater: "Ертең қоңырау шаламын",
  doneTake: "Жұмыста. Клиентке хабарланды",
  doneLater: "Ертең қоңырау. Клиентке хабарланды",
  stNew: "Жаңа",
  stTake: "Жұмыста",
  stLater: "Ертең қоңырау",
  waitOwner: "Өтінім иесінде. Ол үшін жауап беріңіз.",
  over: "Диалог аяқталды. Қайта бастауға болады.",
  empty: "Диалогтан өтіңіз, өтініміңіз осында түседі.",
  n0: "Сіз — клиентсіз. Телефондағы жауаптарды басыңыз.",
  n1: "Бот жауаптарды есте сақтап, карточка жинайды.",
  n2: "Өтінім бот сервері арқылы кетті.",
  n3: "Енді сіз — иесісіз. Клиентке не жауап беретініңізді шешіңіз.",
  n4: "Шеңбер тұйықталды: клиент жауап алды, тақтадағы өтінім жұмысқа өтті.",
  nicheT: "Өз бизнесіңізге қолданып көріңіз",
  n_wood: "Жиһаз",
  n_salon: "Салон",
  n_auto: "Автосервис",
  n_edu: "Оқу орталығы",
  sumCap: "21:00-де иесіне осындай хабарлама келеді",
  boardNote: "24, 25 және 26-өтінімдер — шартты мысал.",
  madeT: "Бизнесіңізге осындай бот керек пе?",
  madeD: "Демоны Qadam Digital жасады. Алдымен клиенттеріңіз не сұрайтынын талдаймыз.",
  madeB: "Жобаны талқылау",
  n5: "Өтінім жабылды: клиент хабарлама алды, тақта мен қорытынды жаңарды.",
  closed: "Бәрі дайын, №{n} өтінім жабылды. Бізге жазғаныңызға рақмет!",
  doneDone: "Дайын. Клиентке хабарланды",
  m_who: "шебер",
  m_Who: "Шебер",
  m_at: "шеберде",
  m_to: "Шеберге",
  a_who: "әкімші",
  a_Who: "Әкімші",
  a_at: "әкімшіде",
  a_to: "Әкімшіге",
  name_wood: "Тоғыз Тақтай",
  name_salon: "Сұлулық салоны",
  name_auto: "Автосервис",
  name_edu: "Оқу орталығы",
  salon_botRole: "салон боты",
  auto_botRole: "автосервис боты",
  edu_botRole: "орталық боты",
  wood_hello: "Сәлеметсіз бе! Бұл — «Тоғыз Тақтай» шеберханасы. Не жасау керек?",
  salon_hello: "Сәлеметсіз бе! Бұл — сұлулық салоны. Қай қызметке жазайық?",
  auto_hello: "Сәлеметсіз бе! Бұл — автосервис. Көлікке не болды?",
  edu_hello: "Сәлеметсіз бе! Бұл — оқу орталығы. Қай пән керек?",
  salon_edit: "Жақсы, қайтадан бастайық. Қай қызметке жазайық?",
  auto_edit: "Жақсы, қайтадан бастайық. Көлікке не болды?",
  edu_edit: "Жақсы, қайтадан бастайық. Қай пән керек?",
  salon_askSize: "Тамаша. Қай шеберге?",
  auto_askSize: "Түсінікті. Қандай көлік?",
  edu_askSize: "Тамаша. Қай сынып?",
  salon_askWhen: "Қашан келген ыңғайлы?",
  auto_askWhen: "Қашан келген ыңғайлы?",
  edu_askWhen: "Қашан оқыған ыңғайлы?",
  salon_j_what: "Қызмет",
  salon_j_size: "Шебер",
  salon_j_when: "Қашан",
  auto_j_what: "Жұмыс",
  auto_j_size: "Көлік",
  auto_j_when: "Қашан",
  edu_j_what: "Пән",
  edu_j_size: "Сынып",
  edu_j_when: "Қашан",
  w_cut: "Шаш қию",
  w_color: "Шаш бояу",
  w_nails: "Маникюр",
  w_brows: "Қас",
  z_any: "Кез келген бос шебер",
  z_mine: "Тұрақты шеберім",
  z_top: "Топ-шебер",
  d_today: "Бүгін",
  d_tomorrow: "Ертең",
  d_weekend: "Демалыс күні",
  w_diag: "Диагностика",
  w_oil: "Май ауыстыру",
  w_brakes: "Тежегіш",
  w_noise: "Бөгде дыбыс",
  z_sedan: "Жеңіл көлік",
  z_suv: "Кроссовер",
  z_van: "Жүк көлігі",
  d_week: "Осы аптада",
  w_math: "Математика",
  w_phys: "Физика",
  w_eng: "Ағылшын тілі",
  w_ent: "ҰБТ-ға дайындық",
  z_g5: "5–8 сынып",
  z_g9: "9–10 сынып",
  z_g11: "11 сынып",
  d_morning: "Таңертең",
  d_evening: "Сабақтан кейін",
  stDone: "Дайын",
  fromYou: "диалогыңыздан",
  sample: "мысал",
  toWork: "Жұмысқа алу",
  toDone: "Дайын",
  sumTitle: "Бүгінгі қорытынды",
  sumAll: "Барлық өтінім: {n}",
  sumWait: "Жауапсыз өтінім бар.",
  sumClear: "Барлық өтінім қаралды.",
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
// ── сценарий бота: шаг → вопрос и кнопки. Сообщения хранятся ключами, поэтому язык меняется на лету ──
// одна логика, четыре бизнеса: меняются вопросы, ответы и кто отвечает клиенту
const NICHES = {
  wood: {
    what: ["w_kitchen", "w_closet", "w_table", "w_other"],
    size: ["z_small", "z_mid", "z_big", "z_unknown"],
    when: ["d_month", "d_two", "d_price"],
  },
  salon: {
    what: ["w_cut", "w_color", "w_nails", "w_brows"],
    size: ["z_any", "z_mine", "z_top"],
    when: ["d_today", "d_tomorrow", "d_weekend"],
  },
  auto: { what: ["w_diag", "w_oil", "w_brakes", "w_noise"], size: ["z_sedan", "z_suv", "z_van"], when: ["d_today", "d_week", "d_price"] },
  edu: { what: ["w_math", "w_phys", "w_eng", "w_ent"], size: ["z_g5", "z_g9", "z_g11"], when: ["d_morning", "d_evening", "d_weekend"] },
};
const FLOW = { what: ["size", "askSize"], size: ["when", "askWhen"], when: ["contact", "askContact"], contact: ["confirm", "check"] };
let niche = "wood";
const opts = (step) =>
  step === "contact"
    ? ["share"]
    : step === "confirm"
      ? ["send", "fix"]
      : step === "pick"
        ? ["p_what", "p_size", "p_when", "p_ok"]
        : step === "when" && clock === "night"
          ? NICHES[niche].when.filter((k) => k !== "d_today")
          : NICHES[niche][step];
// текст ниши, если он есть, иначе общий; {who} — кто отвечает клиенту
const N = (k, v = {}) => {
  const own = `${niche}_${k}`,
    p = niche === "wood" || niche === "auto" ? "m" : "a";
  return t(RU[own] ? own : k, {
    name: t("name_" + niche),
    who: t(p + "_who"),
    Who: t(p + "_Who"),
    at: t(p + "_at"),
    to: t(p + "_to"),
    n: NUM,
    ...v,
  });
};
const CLOCK = { day: "14:20", night: "23:40" };
const NUM = 27;
const stage = $(".stage"),
  phones = $("[data-phones]"),
  chat = $("[data-chat]");
// соседние заявки на доске — условный пример из вариантов той же ниши
const sample = () => {
  const { what, size } = NICHES[niche];
  return [
    { n: 26, what: what[3], size: size[1], col: 0 },
    { n: 25, what: what[2], size: size[0], col: 1 },
    { n: 24, what: what[1], size: size[2], col: 2 },
  ];
};
const COLS = ["stNew", "stTake", "stDone"];
const fresh = () => ({
  step: "what",
  log: [{ k: "hello" }],
  ans: {},
  typing: false,
  sent: false,
  reply: null,
  gone: false,
  fixing: false,
  sentAt: null,
  note: "n0",
  done: false,
  deals: sample(),
});
let st = fresh(),
  clock = "day",
  view = "client",
  run = 0,
  playing = false,
  seen = 1;

const wait = (ms) => new Promise((r) => setTimeout(r, still ? Math.min(ms, 60) : ms));
const rows = () => ["what", "size", "when"].map((k) => `<div><dt>${N("j_" + k)}</dt><dd>${t(st.ans[k])}</dd></div>`).join("");

function render() {
  $$("[data-now]").forEach((e) => {
    e.textContent = CLOCK[clock];
  });
  stage.dataset.time = clock;
  stage.classList.toggle("got", st.sent);
  $$("[data-clock]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.clock === clock));
  phones.dataset.view = view;
  $$("[data-niche]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.niche === niche));
  $("[data-name]").textContent = t("name_" + niche);
  $("[data-role]").textContent = N("botRole");
  $$("button[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  $("[data-dot]").hidden = !(st.sent && !st.reply && view === "client");
  $("[data-quiet]").textContent = t(clock === "night" ? "quietNight" : "quietDay");
  $("[data-note]").textContent = t(st.note);
  $$("[data-play-label]").forEach((e) => {
    e.textContent = t(playing ? "stop" : "play");
  });

  chat.innerHTML =
    st.log
      .map((m, i) => `<div class="msg${m.me ? " me" : ""}${i >= seen ? " new" : ""}">${N(m.k)}${m.card ? `<dl>${rows()}</dl>` : ""}</div>`)
      .join("") + (st.typing ? '<div class="msg typing new"><i></i><i></i><i></i></div>' : "");
  seen = st.log.length;
  chat.scrollTop = chat.scrollHeight;

  const keys = $("[data-keys]"),
    had = keys.contains(document.activeElement),
    o = st.step && opts(st.step);
  keys.innerHTML =
    o && !st.typing
      ? o
          .map(
            (k, i) =>
              `<button type="button" class="key${k === "send" || k === "share" || k === "p_ok" ? " go" : ""}${o.length % 2 && i === o.length - 1 ? " wide" : ""}" data-answer="${k}">${N(st.step === "pick" && k !== "p_ok" ? "j_" + k.slice(2) : k)}</button>`,
          )
          .join("")
      : st.sent
        ? `<p>${t(st.gone ? "over2" : st.done ? "over" : st.reply ? "waitWork" : "waitOwner")}</p>${st.gone || st.done ? "" : `<button type="button" class="key wide" data-cancelreq>${t("cancelReq")}</button>`}`
        : "";
  if (had && !playing) (keys.querySelector("button") || chat).focus({ preventScroll: true });

  drawOwner();
  drawBoard();
}
const today = () => st.ans.when === "d_today";
const mineCol = () => (st.done ? 2 : st.reply === "take" ? 1 : 0);
let lastCol = -1;
function drawBoard() {
  const all = [...(st.sent && !st.gone ? [{ n: NUM, what: st.ans.what, size: st.ans.size, col: mineCol(), mine: true }] : []), ...st.deals],
    had = document.activeElement?.dataset?.next;
  $("[data-kanban]").innerHTML = COLS.map((c, i) => {
    const own = all.filter((d) => d.col === i);
    const card = (d) =>
      `<li class="deal${d.mine ? " mine" : ""}${d.mine && lastCol !== i ? " in" : ""}"><p><b>№${d.n}</b><span>${t(d.mine ? "fromYou" : "sample")}</span></p><h4>${t(d.what)}</h4><span>${t(d.size)}${d.mine ? `, ${t(st.ans.when).toLowerCase()}` : ""}</span>${d.mine && st.reply === "later" && !st.done ? `<em>${t(today() ? "stSoon" : "stLater")}</em>` : ""}${i < 2 ? `<button type="button" data-next="${d.n}">${t(i ? "toDone" : "toWork")}<i aria-hidden="true">→</i></button>` : ""}${i === 2 || (i && !d.mine) ? `<button type="button" class="undo" data-prev="${d.n}"><i aria-hidden="true">←</i>${t("toBack")}</button>` : ""}</li>`;
    return `<section class="col c${i}"><h3>${t(c)}<b>${own.length}</b></h3><ul>${own.map(card).join("")}${!i && (!st.sent || st.gone) ? `<li class="ghost">${t(st.gone ? "goneEmpty" : "empty")}</li>` : ""}</ul></section>`;
  }).join("");
  if (had) $(`[data-next="${had}"]`)?.focus({ preventScroll: true });
  lastCol = st.sent && !st.gone ? mineCol() : -1;
  const cnt = COLS.map((_, i) => all.filter((d) => d.col === i).length);
  $("[data-sum]").innerHTML =
    `<b>${t("sumTitle")}</b>${t("sumAll", { n: all.length })}<br>${COLS.map((c, i) => `${t(c)}: ${cnt[i]}`).join("<br>")}<span>${t(cnt[0] ? "sumWait" : "sumClear")}</span>`;
}
// карточка идёт дальше; если это заявка посетителя, клиент в телефоне получает ответ
function advance(n) {
  if (n !== NUM) {
    const d = st.deals.find((x) => x.n === n);
    d.col++;
    return render();
  }
  if (mineCol() === 0) {
    if (st.reply === "later") {
      st.reply = "take";
      st.log.push({ k: "taken" });
      st.note = "n4";
      return render();
    }
    return reply("take");
  }
  st.done = true;
  st.log.push({ k: "closed" });
  st.note = "n5";
  render();
}
// промахнулись кнопкой: карточка возвращается на шаг назад, клиент узнаёт, что заявка снова открыта
function retreat(n) {
  if (n !== NUM) st.deals.find((x) => x.n === n).col--;
  else if (st.done) {
    st.done = false;
    st.reply = "take";
    st.log.push({ k: "reopened" });
    st.note = "n7";
  }
  render();
}
function cancelReq() {
  if (!st.sent || st.done || st.gone) return;
  run++;
  st.gone = true;
  st.log.push({ k: "cancelReq", me: true }, { k: "goneMe" });
  st.note = "n6";
  render();
}
let shown = false;
function drawOwner() {
  const box = $("[data-inbox]");
  if (!st.sent) {
    box.innerHTML = "";
    shown = false;
    return;
  }
  box.innerHTML = `<article class="req${shown ? "" : " new"}"><div class="req-top"><b>№${NUM}</b><span>${t("newReq")}, ${t(st.sentAt === CLOCK.night ? "silent" : "now")}</span></div><h4>${t(st.ans.what)}</h4><dl>${rows().split("</div>").slice(1).join("</div>")}</dl><p>${t("contact")}</p>${st.gone || st.reply ? `<p class="req-done">${t(st.gone ? "goneReq" : st.done ? "doneDone" : st.reply === "take" ? "doneTake" : today() ? "doneSoon" : "doneLater")}</p>` : ""}${st.gone || st.done ? "" : `<div class="req-act">${st.reply ? `<button type="button" class="key go" data-next="${NUM}">${t(st.reply === "take" ? "finish" : "take")}</button>` : `<button type="button" class="key go" data-reply="take">${t("take")}</button><button type="button" class="key" data-reply="later">${t(today() ? "callSoon" : "callLater")}</button>`}</div>`}</article>`;
  shown = true;
}

async function bot(id, msg) {
  st.typing = true;
  render();
  await wait(650);
  if (id !== run) return false;
  st.typing = false;
  st.log.push(msg);
  render();
  return true;
}
async function answer(k) {
  const id = run,
    step = FLOW[st.step];
  if (st.typing || !st.step || !opts(st.step).includes(k)) return;
  if (k === "fix") {
    st.log = st.log.filter((m) => !m.card);
    st.log.push({ k, me: true });
    st.step = "pick";
    return bot(id, { k: "askFix" });
  } // меняем один ответ, а не проходим всё заново
  if (st.step === "pick") {
    st.log.push({ k: k === "p_ok" ? k : "j_" + k.slice(2), me: true });
    if (k === "p_ok") {
      st.step = "confirm";
      return bot(id, { k: "check", card: true });
    }
    st.step = k.slice(2);
    st.fixing = true;
    return bot(id, { k: { what: "askWhat", size: "askSize", when: "askWhen" }[st.step] });
  }
  if (k === "send") {
    st.log.push({ k, me: true });
    st.step = null;
    st.note = "n2";
    st.typing = true;
    render();
    stage.classList.remove("sending");
    void stage.offsetWidth;
    stage.classList.add("sending");
    await wait(1000);
    if (id !== run) return;
    stage.classList.remove("sending");
    Object.assign(st, { sent: true, typing: false, sentAt: CLOCK[clock], note: "n3" });
    st.log.push({ k: clock === "night" ? "sentNight" : "sentDay" });
    render();
    await wait(900);
    if (id !== run) return;
    view = "owner";
    return render();
  }
  st.log.push({ k: k === "share" ? "contact" : k, me: true });
  st.ans[st.step] = k;
  st.note = "n1";
  const next = st.fixing ? ["confirm", "check"] : step;
  st.fixing = false;
  st.step = next[0];
  return bot(id, { k: next[1], card: st.step === "confirm" });
}
async function reply(how) {
  const id = run;
  if (!st.sent || st.reply || st.gone) return;
  st.reply = how;
  render();
  await wait(1100);
  if (id !== run) return;
  st.log.push({ k: how === "take" ? "taken" : today() ? "soon" : "later" });
  st.note = "n4";
  view = "client";
  render();
}
function reset() {
  run++;
  playing = false;
  stage.classList.remove("sending");
  st = fresh();
  view = "client";
  seen = 0;
  render();
}

// автопоказ: нажимает те же кнопки, что и посетитель; любое нажатие посетителя его останавливает
async function play() {
  reset();
  playing = true;
  render();
  const id = run,
    live = () => id === run && playing;
  const tap = async (sel, ms) => {
    await wait(ms);
    if (!live()) return;
    const b = $(sel);
    b?.classList.add("tap");
    await wait(260);
    if (!live()) return;
    const d = b?.dataset ?? {};
    await (d.answer ? answer(d.answer) : reply(d.reply));
  };
  const x = NICHES[niche];
  for (const k of [x.what[0], x.size[1], x.when[0], "share", "send"]) {
    await tap(`[data-answer="${k}"]`, k === "send" ? 1300 : 850);
    if (!live()) return;
  }
  await tap('[data-reply="take"]', 1900);
  if (live()) {
    playing = false;
    render();
  }
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("play" in d) {
    if (playing) {
      playing = false;
      render();
    } else {
      if (stage.getBoundingClientRect().top < 0 || stage.getBoundingClientRect().top > innerHeight * 0.4)
        stage.scrollIntoView({ behavior: still ? "auto" : "smooth" });
      play();
    }
    return;
  }
  if ("reset" in d) return reset();
  if (d.niche === niche) return;
  if (d.niche) {
    niche = d.niche;
    return reset();
  }
  if (d.next) {
    playing = false;
    return advance(+d.next);
  }
  if (d.prev) {
    playing = false;
    return retreat(+d.prev);
  }
  if ("cancelreq" in d) {
    playing = false;
    return cancelReq();
  }
  if ("tryNight" in d) {
    clock = "night";
    reset();
    return stage.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }
  if (d.view) {
    view = d.view;
    return render();
  }
  if (d.clock) {
    clock = d.clock;
    if (clock === "night" && today() && !st.sent && st.step) {
      delete st.ans.when;
      st.fixing = false;
      st.step = "when";
      st.log = st.log.filter((m) => !m.card);
      st.log.push({ k: "nightWhen" });
    }
    return render();
  } // ночью «сегодня» уже не записать
  if (d.answer) {
    playing = false;
    answer(d.answer);
  }
  if (d.reply) {
    playing = false;
    reply(d.reply);
  }
});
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
