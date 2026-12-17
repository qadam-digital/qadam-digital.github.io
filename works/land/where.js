// Где человек находится: выбранный язык на все демо, «Назад» на телефоне закрывает окно или возвращает раздел, обновление страницы раздел не теряет.
// Исходник — demos-src/where.js: сборка кладёт его модулем в works/land/ и вклеивает в стоматологию, бота и Mini App.
const LANG_KEY = "qadam-demo-lang";
// порядок: явная ссылка #kk, прежний выбор, казахская версия сайта, с которой пришли
export function startLang() {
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
export function keepLang(next) {
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    /* приватный режим */
  }
  if (location.hash === "#kk") history.replaceState(history.state, "", location.pathname + location.search); // иначе после обновления ссылка пересилит выбор
}
// get() → { k: имя места, d: глубина (0 — раздел, 1 и больше — окно поверх), data }; set(data) возвращает туда; boot — восстановить раздел после обновления
export function route({ get, set, boot }) {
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
