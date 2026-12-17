// Общее для продающих страниц демо: язык, появление блоков, глубина, расчёт. Русский текст лежит в HTML, казахский приходит словарём.
export const $ = (q, r = document) => r.querySelector(q),
  $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const num = (n) =>
    Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+$)/g, " "),
  money = (n) => `${num(n)} ₸`;
import { startLang, keepLang } from "./where.js";
let L = startLang() === "kk" ? 1 : 0;
export const lang = () => L;
// квадраты под расчётом: n штук, заполнено fill (можно дробно)
export const cells = (n, fill) => {
  const e = $("[data-cells]");
  if (e.children.length !== n) e.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"><u></u></i>`).join("");
  [...e.children].forEach((c, i) => {
    c.firstChild.style.transform = `scaleY(${Math.max(0, Math.min(1, fill - i)).toFixed(2)})`;
  });
};
// просмотр экранов: кнопки слева, экран справа; сам листает один круг, пока человек не вмешался
function tour(box) {
  const tabs = $$("[data-shot]", box),
    img = $("img", box),
    src = $("source", box);
  let at = 0,
    timer,
    auto = !still;
  const paint = () => {
    for (const [e, m] of [
      [src, "-m"],
      [img, ""],
    ]) {
      e.dataset.src = `img/${tabs[at].dataset.shot}${m}-%.webp`;
      e[e === img ? "src" : "srcset"] = e.dataset.src.replace("%", L ? "kk" : "ru");
    }
  };
  const go = (i, hand) => {
    at = i;
    if (hand) {
      auto = false;
      clearTimeout(timer);
    }
    box.classList.toggle("auto", auto);
    tabs.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    paint();
    if (!still)
      img.animate(
        [
          { opacity: 0.25, transform: "translateX(18px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 450, easing: "cubic-bezier(.2, .8, .2, 1)" },
      );
  };
  const next = () => {
    clearTimeout(timer);
    if (!auto) return;
    timer = setTimeout(() => {
      const last = at === tabs.length - 1;
      if (last) auto = false;
      go(last ? 0 : at + 1);
      next();
    }, 4500);
  };
  tabs.forEach((b, i) => {
    b.onclick = () => go(i, true);
  });
  box.addEventListener("pointerenter", () => {
    auto = false;
    clearTimeout(timer);
    box.classList.remove("auto");
  });
  if (!still)
    new IntersectionObserver(
      ([x], io) => {
        if (x.isIntersecting && auto) {
          io.disconnect();
          box.classList.add("auto");
          next();
        }
      },
      { threshold: 0.45 },
    ).observe(box);
}
export function land({ kk, title, calc, draw }) {
  const root = document.documentElement,
    fields = $$(".calc input");
  const texts = $$("[data-i]").map((e) => [e, e.innerHTML, kk[e.dataset.i]]);
  const show = (f) => ({ "₸": money(f.value), "%": `${f.value} %`, min: `${f.value} мин` })[f.dataset.unit] ?? num(f.value);
  const count = () => {
    for (const f of fields) {
      f.style.setProperty("--v", `${((f.value - f.min) / (f.max - f.min)) * 100}%`);
      $(`[data-v="${f.name}"]`).textContent = show(f);
      f.setAttribute("aria-valuetext", show(f));
    }
    calc(Object.fromEntries(fields.map((f) => [f.name, +f.value])));
  };
  const render = () => {
    root.lang = L ? "kk" : "ru";
    document.title = title[L];
    for (const [e, ru, kz] of texts) e.innerHTML = L ? (kz ?? ru) : ru;
    const b = $("[data-lang]");
    b.textContent = L ? "РУС" : "ҚАЗ";
    b.setAttribute("aria-label", L ? "Тілді орысшаға ауыстыру" : "Переключить язык на казахский");
    $$("[data-home]").forEach((a) => {
      a.href = L ? "../../kz/#contact" : "../../#contact";
    });
    $$("[data-app]").forEach((a) => {
      a.href = L ? "app.html#kk" : "app.html";
    });
    $$("[data-src]").forEach((e) => {
      e[e.tagName === "IMG" ? "src" : "srcset"] = e.dataset.src.replace("%", L ? "kk" : "ru");
    });
    open(top.classList.contains("open"));
    count();
    draw?.();
  };
  $("[data-lang]").onclick = () => {
    L = L ? 0 : 1;
    keepLang(L ? "kk" : "ru");
    root.classList.add("set");
    render();
  }; // .set: вступление второй раз не проигрываем
  fields.forEach((f) => {
    f.oninput = count;
  });
  // меню на телефоне и шапка, которая остаётся при прокрутке
  const top = $(".top"),
    menu = $(".menu", top),
    burger = document.createElement("button"),
    hold = top.parentElement;
  burger.type = "button";
  burger.className = "burger";
  burger.innerHTML = "<i></i><i></i>";
  burger.setAttribute("aria-expanded", "false");
  menu.id = "menu";
  burger.setAttribute("aria-controls", "menu");
  menu.after(burger);
  const open = (v) => {
    top.classList.toggle("open", v);
    burger.setAttribute("aria-expanded", v);
    burger.setAttribute("aria-label", v ? (L ? "Мәзірді жабу" : "Закрыть меню") : L ? "Мәзірді ашу" : "Открыть меню");
  };
  burger.onclick = () => open(!top.classList.contains("open"));
  menu.addEventListener("click", (e) => e.target.closest("a") && open(false));
  addEventListener("pointerdown", (e) => {
    if (!top.contains(e.target)) open(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && top.classList.contains("open")) {
      open(false);
      burger.focus();
    }
  });
  new IntersectionObserver(([x]) => {
    const v = !x.isIntersecting && x.boundingClientRect.top < 0;
    hold.style.paddingTop = v ? `${top.offsetHeight}px` : "";
    top.classList.toggle("stuck", v);
  }).observe(hold.insertBefore(Object.assign(document.createElement("div"), { className: "mark" }), hold.firstChild));
  render();
  open(false);
  $$("[data-tour]").forEach(tour);
  if (still) return;
  root.classList.add("js");
  const io = new IntersectionObserver(
    (list) =>
      list.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  $$("[data-rise]").forEach((e) => io.observe(e));
  // глубина: слой [data-k] едет чуть иначе, чем его родитель; только transform
  const layers = innerWidth < 900 ? [] : $$("[data-k]");
  let busy = 0;
  const move = () => {
    busy = 0;
    const h = innerHeight;
    const at = layers.map((e) => {
      const r = e.parentElement.getBoundingClientRect();
      return r.bottom > -300 && r.top < h + 300 ? (r.top + r.height / 2 - h / 2) * e.dataset.k : null;
    });
    layers.forEach((e, i) => {
      if (at[i] !== null) e.style.transform = `translate3d(0, ${at[i].toFixed(1)}px, 0)`;
    });
  };
  addEventListener(
    "scroll",
    () => {
      busy ||= requestAnimationFrame(move);
    },
    { passive: true },
  );
  move();
}
