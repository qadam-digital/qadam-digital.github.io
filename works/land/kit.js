// Общее для трёх программ: живые числа и графики, подсказки при наведении, помощник «что сделать дальше». Без сети и библиотек.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches,
  EASE = "cubic-bezier(.2, .8, .2, 1)",
  sp = (n) =>
    Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+$)/g, " ");
const attr = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const mem = new Map();
export const fresh = () => mem.clear(); // новый раздел: графики рисуются с нуля
// число: в разметке сразу стоит итог, поэтому без анимации и для чтения с экрана всё верно
export const n = (id, v, unit = "") => `<span data-a="${id}|n" data-val="${v}" data-u="${unit}">${sp(v)}${unit}</span>`;
// доля 0…1: x — растёт вправо, y — вверх, w — ширина в процентах
export const grow = (id, kind, v, cls = "", extra = "") =>
  `<u class="${cls}" data-a="${id}|${kind}" data-val="${v}" style="${kind === "w" ? `width:${v * 100}%` : `transform:scale${kind.toUpperCase()}(${v})`}" ${extra}></u>`;
// кольцо: parts = [{ v, c, l }], в центре — готовая разметка
export function ring(id, parts, mid, label) {
  const sum = parts.reduce((a, p) => a + p.v, 0) || 1;
  let o = 0;
  return `<div class="ring" role="img" aria-label="${attr(label)}"><svg viewBox="0 0 42 42" aria-hidden="true"><circle class="base" cx="21" cy="21" r="17"/>${parts
    .map((p, i) => {
      const v = (p.v / sum) * 100,
        at = o;
      o += v;
      return `<circle class="${p.c}" cx="21" cy="21" r="17" pathLength="100" stroke-dasharray="${v} 100" stroke-dashoffset="${-at}" data-a="${id}${i}|d" data-val="${v}" data-o="${at}" ${p.l ? `data-tip="${attr(`${p.l}: ${sp(p.v)}`)}"` : ""}/>`;
    })
    .join("")}</svg><div aria-hidden="true">${mid}</div></div>`;
}
export const legend = (parts) =>
  `<ul class="legend">${parts.map((p) => `<li><i class="${p.c}"></i>${p.l}<b>${sp(p.v)}</b></li>`).join("")}</ul>`;
// оживляет всё, что изменилось с прошлой отрисовки
export function live(root = document) {
  for (const e of root.querySelectorAll("[data-a]")) {
    const [id, kind] = e.dataset.a.split("|"),
      to = +e.dataset.val,
      from = mem.get(id) ?? 0,
      o = +(e.dataset.o ?? 0),
      fo = mem.get(`${id}o`) ?? 0;
    mem.set(id, to);
    mem.set(`${id}o`, o);
    if (still || (from === to && fo === o)) continue;
    const opt = { duration: 650, easing: EASE };
    if (kind === "n") {
      const t0 = performance.now(),
        u = e.dataset.u,
        step = (t) => {
          if (!e.isConnected) return;
          const k = Math.min(1, Math.max(0, (t - t0) / 550));
          e.textContent = k < 1 ? `${sp(from + (to - from) * (1 - (1 - k) ** 3))}${u}` : `${sp(to)}${u}`;
          if (k < 1) requestAnimationFrame(step);
        };
      requestAnimationFrame(step);
    } else if (kind === "d")
      e.animate(
        [
          { strokeDasharray: `${from} 100`, strokeDashoffset: -fo },
          { strokeDasharray: `${to} 100`, strokeDashoffset: -o },
        ],
        opt,
      );
    else if (kind === "w") e.animate([{ width: `${from * 100}%` }, { width: `${to * 100}%` }], opt);
    else e.animate([{ transform: `scale${kind.toUpperCase()}(${from})` }, { transform: `scale${kind.toUpperCase()}(${to})` }], opt);
  }
}
// строки плавно переезжают на новые места: before = flip(box), перерисовать, before()
export function flip(box, sel, key) {
  const old = new Map([...box.querySelectorAll(sel)].map((e) => [e.dataset[key], e.getBoundingClientRect().top]));
  return () => {
    if (still) return;
    for (const e of box.querySelectorAll(sel)) {
      const a = old.get(e.dataset[key]),
        b = e.getBoundingClientRect().top,
        d = Math.max(-400, Math.min(400, a - b));
      if (a !== undefined && Math.abs(a - b) > 2 && b < innerHeight && b > -200)
        e.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 380, easing: EASE });
    }
  };
}
// Всплывающее сообщение. Живёт, пока человек его читает: уходит само, от нажатия в любом другом месте, прокрутки, смахивания и Esc.
// Пока на нём мышь или фокус, время не идёт. Важное в него не прячем: то же действие есть рядом с самим объектом.
export function toaster(el, onHide = () => {}) {
  const box = document.createElement("span"),
    btn = el.querySelector("button");
  el.prepend(box);
  let timer,
    shown = 0,
    way = 0,
    last = 0,
    from = null;
  const on = () => el.classList.contains("on"),
    wait = (ms) => {
      clearTimeout(timer);
      timer = setTimeout(
        () => (el.contains(document.activeElement) || (matchMedia("(hover: hover)").matches && el.matches(":hover")) ? wait(1000) : hide()),
        ms,
      );
    };
  function hide() {
    clearTimeout(timer);
    if (!on()) return;
    el.classList.remove("on");
    onHide();
  }
  function show(text, { undo = "", bad = false } = {}) {
    const host = document.querySelector("dialog[open]") ?? document.body;
    if (el.parentElement !== host) host.append(el); // поверх открытого окна, иначе «Отменить» не нажать
    box.textContent = text;
    btn.textContent = undo;
    btn.hidden = !undo;
    el.classList.toggle("bad", bad);
    el.classList.remove("on");
    void el.offsetWidth;
    el.classList.add("on");
    shown = performance.now();
    way = 0;
    wait(undo ? 8000 : 5000);
  }
  const away = (e) => {
    if (on() && !el.contains(e.target) && e.timeStamp > shown) hide();
  }; // само нажатие, которое вызвало сообщение, его не закрывает
  document.addEventListener("pointerdown", away, true);
  document.addEventListener("click", away, true);
  addEventListener(
    "wheel",
    (e) => {
      const t = performance.now();
      if (!on() || t - shown < 400) return;
      way = t - last > 300 ? 0 : way;
      last = t;
      way += Math.abs(e.deltaY) + Math.abs(e.deltaX);
      if (way > 40) hide();
    },
    { passive: true, capture: true },
  );
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" || (/^(Page|Home$|End$|Arrow)/.test(e.key) && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))) hide();
    },
    true,
  );
  for (const n of ["pointerleave", "focusout"]) el.addEventListener(n, () => on() && wait(2500));
  el.addEventListener("pointerdown", (e) => {
    from = [e.clientX, e.clientY];
  });
  addEventListener(
    "pointermove",
    (e) => {
      if (from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 24) {
        from = null;
        hide();
      }
    },
    { passive: true },
  );
  for (const n of ["pointerup", "pointercancel"])
    addEventListener(n, () => {
      from = null;
    });
  return { show, hide };
}
// подсказка у [data-tip]: мышь, клавиатура и касание
export function tips() {
  const box = document.createElement("div");
  box.className = "tip";
  box.setAttribute("aria-hidden", "true");
  document.body.append(box);
  let timer;
  const hide = () => {
      clearTimeout(timer);
      box.classList.remove("on");
    },
    show = (e) => {
      const el = e.target.closest?.("[data-tip]");
      if (!el) return hide();
      const host = el.closest("dialog") ?? document.body;
      if (box.parentElement !== host) host.append(box);
      box.textContent = el.dataset.tip;
      const r = el.getBoundingClientRect(),
        b = box.getBoundingClientRect(),
        x = Math.max(8, Math.min(innerWidth - b.width - 8, (el.tagName === "circle" ? e.clientX : r.left + r.width / 2) - b.width / 2)),
        y = (el.tagName === "circle" ? e.clientY - 14 : r.top) - b.height - 8;
      box.style.translate = `${x}px ${y < 8 ? r.bottom + 8 : y}px`;
      box.classList.add("on");
      clearTimeout(timer);
      if (e.pointerType === "touch") timer = setTimeout(hide, 3000); // пальцем «увести мышь» нельзя, поэтому уходит сама
    };
  addEventListener("pointerover", show);
  addEventListener("focusin", (e) => e.target.matches?.(":focus-visible") && show(e));
  addEventListener("focusout", hide);
  addEventListener("scroll", hide, { passive: true, capture: true });
  document.addEventListener("pointerleave", hide);
  addEventListener("keydown", (e) => e.key === "Escape" && hide(), true);
  addEventListener("pointerdown", (e) => e.pointerType !== "touch" && hide(), true);
}
// Блок «ДЕМО»: подсказки, время, сброс. На компьютере виден сразу, на телефоне открывается кнопкой и закрывается нажатием мимо, Esc или «Показать»
export function demoBox() {
  const btn = document.querySelector("[data-demo-open]"),
    box = document.querySelector("[data-demo-box]"),
    wide = matchMedia("(min-width: 1001px)"),
    set = (on) => {
      box.hidden = !on;
      btn.setAttribute("aria-expanded", on);
    };
  const fit = () => set(wide.matches);
  fit();
  wide.addEventListener("change", fit);
  btn.addEventListener("click", () => set(box.hidden));
  const shut = () => {
    if (!wide.matches && !box.hidden) set(false);
  };
  box.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) shut();
  });
  addEventListener(
    "pointerdown",
    (e) => {
      if (!box.contains(e.target) && !btn.contains(e.target)) shut();
    },
    true,
  );
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && !wide.matches && !box.hidden) {
        set(false);
        btn.focus();
      }
    },
    true,
  );
  return { open: () => set(true), shut };
}
const G = {
  show: ["Показать", "Көрсету"],
  hide: ["Скрыть подсказки", "Кеңестерді жасыру"],
  open: ["Показать подсказки", "Кеңестерді көрсету"],
  end: ["Готово, основной путь пройден. Дальше можно пробовать всё подряд.", "Дайын, негізгі жол өтілді. Әрі қарай бәрін байқап көріңіз."],
  again: ["Пройти ещё раз", "Қайта өту"],
};
// steps: [{ t: [ru, kk], at: "селектор", go: () => {}, done: () => bool }]
// «Показать» подсветила кнопку: любое следующее действие подсветку снимает
addEventListener("pointerdown", () => document.querySelectorAll(".spot").forEach((x) => x.classList.remove("spot")), true);
export function guide({ host, steps, lang, key, box }) {
  let m = { ok: [], off: false },
    was = "";
  try {
    m = { ...m, ...JSON.parse(localStorage.getItem(key)) };
  } catch {
    /* без памяти */
  }
  const keep = () => {
      try {
        localStorage.setItem(key, JSON.stringify(m));
      } catch {
        /* приватный режим */
      }
    },
    g = (k) => G[k][lang()];
  function update() {
    steps.forEach((s, i) => {
      if (!m.ok.includes(i) && s.done()) m.ok.push(i);
    });
    const i = steps.findIndex((_, k) => !m.ok.includes(k)),
      sig = `${i}|${m.off}|${lang()}|${m.ok.length}`;
    if (sig === was) return;
    const moved = was && !m.off;
    was = sig;
    keep();
    host.className = `guide${m.off ? " off" : ""}${i < 0 ? " end" : ""}`;
    host.innerHTML = m.off
      ? `<button type="button" data-g="on">${g("open")}</button>`
      : `<div class="g-dots" role="img" aria-label="${m.ok.length} / ${steps.length}">${steps.map((_, k) => `<i class="${m.ok.includes(k) ? "ok" : k === i ? "now" : ""}"></i>`).join("")}</div><p>${i < 0 ? g("end") : steps[i].t[lang()]}</p><button type="button" class="g-go" data-g="${i < 0 ? "again" : "show"}">${g(i < 0 ? "again" : "show")}</button><button type="button" class="g-x" data-g="off" aria-label="${g("hide")}">×</button>`;
    if (moved && !still)
      host.querySelector("p")?.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 350, easing: EASE },
      );
  }
  host.addEventListener("click", (e) => {
    const k = e.target.closest("[data-g]")?.dataset.g;
    if (!k) return;
    e.stopPropagation();
    if (k === "show") {
      const s = steps[steps.findIndex((_, x) => !m.ok.includes(x))];
      box?.shut();
      s.go?.();
      const el = [...document.querySelectorAll(s.at)].find((x) => x.getClientRects().length && !x.disabled);
      if (!el) return;
      el.scrollIntoView({ block: "center", inline: "center", behavior: still ? "instant" : "smooth" });
      document.querySelectorAll(".spot").forEach((x) => x.classList.remove("spot"));
      el.classList.add("spot");
      el.focus({ preventScroll: true });
      setTimeout(() => el.classList.remove("spot"), 3200);
      return;
    }
    if (k === "again") m.ok = [];
    m.off = k === "off";
    if (k === "again") steps.forEach((s) => s.again?.());
    was = "";
    update();
    host.querySelector("button")?.focus();
  });
  return {
    update,
    reset() {
      m = { ok: [], off: m.off };
      steps.forEach((s) => s.again?.());
      was = "";
      update();
    },
  };
}
