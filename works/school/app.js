import * as E from "./engine.js";
import { T, DAY, SHORT } from "./text.js";
import { n as num, grow, ring, legend, live, fresh, tips, guide, toaster, demoBox } from "../land/kit.js";
import { startLang, keepLang, route } from "../land/where.js";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)],
  KEY = "qonyrau-demo-2";
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let pending = null;
let L = startLang() === "kk" ? 1 : 0,
  s = E.seed(),
  tab = "week",
  day = s.today,
  moving = null,
  sheet = null,
  undo = null,
  opener,
  enter = true;
try {
  const v = JSON.parse(localStorage.getItem(KEY));
  if (v?.s?.lessons?.length === s.lessons.length && v.s.seats?.length === s.seats.length && v.s.pays) {
    s = v.s;
    day = s.today;
  }
} catch {
  /* память недоступна — работаем без неё */
}
const t = (k, v = {}) => (T[k]?.[L] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const money = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, " ")} ₸`,
  low = (x) => x.toLowerCase(),
  les = (id) => s.lessons.find((l) => l.id === id),
  subj = (l) => E.GROUPS[l.group].subj;
const why = (c) => t("c_" + c.k, { t: c.teacher && t(c.teacher), r: c.room && t(c.room), name: c.name });
const left = (n) => (n > 0 ? t("left", { n }) : n ? t("owe", { n: -n }) : t("zero"));

const block = (l) =>
  `<button type="button" class="les ${subj(l)} ${l.state}" data-les="${l.id}" data-key="l${l.id}" style="view-transition-name:les-${l.id}" draggable="${l.state === "plan" || (l.state === "cancel" && l.day >= s.today)}"><b>${t(l.group)}</b><span>${t(l.teacher)}${l.teacher !== E.GROUPS[l.group].teacher ? ` <i>${t("subst")}</i>` : ""}</span><small>${l.state === "plan" ? t(l.room) : t("s_" + l.state)}</small></button>`;
function cell(d, i) {
  const list = s.lessons.filter((l) => l.day === d && l.slot === i),
    l = moving && les(moving);
  let drop = "";
  if (l && (l.state === "cancel" || !(l.day === d && l.slot === i))) {
    const p = E.spot(s, l, { day: d, slot: i });
    drop = p.why.length
      ? `<p class="no">${esc(why(p.why[0]))}</p>`
      : `<button type="button" class="here" data-to="${d}:${i}" data-key="h${d}${i}">${t("here", { r: t(p.room) })}</button>`;
  }
  return `<div class="cell${d === day ? " on" : ""}${d === s.today ? " now" : ""}" data-cell="${d}:${i}">${drop}${list.map(block).join("")}</div>`;
}
const seats = (d) =>
  E.slotsOf(s, d).reduce((a, l) => ({ n: a.n + E.seatsOf(s, l.group).length, c: a.c + E.ROOMS[l.room] }), { n: 0, c: 0 }); // занято мест и всего мест в кабинетах
const marksOf = (list) => {
  const m = { was: 0, sick: 0, miss: 0, none: 0 };
  for (const l of list) for (const x of E.seatsOf(s, l.group)) m[l.marks[x.id] ?? "none"]++;
  return m;
};
const week = () =>
  `<div class="grid${moving ? " moving" : ""}"><div class="corner"></div>${DAY[L].map((n, d) => `<button type="button" class="day${d === s.today ? " now" : ""}" data-day="${d}" data-key="d${d}" aria-label="${n}" aria-pressed="${d === day}"><span class="full">${n}</span><span class="cut">${SHORT[L][d]}</span>${d === s.today ? `<small>${t("today")}</small>` : ""}<em data-tip="${t("seats", seats(d))}">${grow(`dl${d}`, "x", seats(d).c ? seats(d).n / seats(d).c : 0)}</em></button>`).join("")}${E.SLOTS.map((h, i) => `<div class="hour">${h}</div>${DAY[L].map((_, d) => cell(d, i)).join("")}`).join("")}</div>`;
const staff = () =>
  `<div class="staff"><p>${t("out_l")}</p>${Object.keys(E.TEACHERS)
    .map((k) => {
      const n = s.lessons.filter((l) => l.teacher === k && l.day === s.today && l.state === "plan").length,
        out = s.sick.some((x) => x.teacher === k && x.day === s.today);
      return `<button type="button" data-sick="${k}" data-key="s${k}" ${!out && !n ? "disabled" : ""} class="${out ? "out" : ""}"><b>${t(k)}</b><span>${out ? `${t("is_out")} <u>${t("fix")}</u>` : n ? t("les", { n }) : t("no_les")}</span></button>`;
    })
    .join("")}</div>`;
const foot = (n) =>
  n
    ? `<button type="button" class="btn next" data-left data-key="next">${t("shut_left", { n })}</button>`
    : s.today < E.DAYS - 1
      ? `<button type="button" class="btn dark next" data-next data-key="next">${t("next")}</button>`
      : `<p class="none">${t("over")}</p>`; // день заканчивают, когда всё закрыто; до этого кнопка ведёт к незакрытому
function book() {
  const list = s.lessons.filter((l) => l.day === s.today && l.state !== "cancel").sort((a, b) => a.slot - b.slot);
  return (
    (list
      .map((l) => {
        const seats = E.seatsOf(s, l.group),
          need = seats.filter((x) => !l.marks[x.id]).length,
          some = need < seats.length,
          shut = l.state === "done";
        return `<section class="roll" id="roll-${l.id}"><header class="${subj(l)}"><h2>${t(l.group)}</h2><p>${E.SLOTS[l.slot]} · ${t(l.teacher)} · ${t(l.room)}</p></header>${(() => {
          const m = marksOf([l]);
          return `<div class="seg" aria-hidden="true">${[
            ["was", "c1"],
            ["sick", "c3"],
            ["miss", "cb"],
          ]
            .map(([k, c]) => grow(`sg${l.id}${k}`, "w", m[k] / seats.length, c))
            .join("")}</div>`;
        })()}<ul>${seats.map((x) => `<li><div><b>${esc(x.name)}</b><span class="${x.left <= 0 ? "red" : ""}">${left(x.left)}</span></div><div class="marks" role="group" aria-label="${esc(x.name)}">${["was", "sick", "miss"].map((m) => `<button type="button" class="${m}" data-mark="${l.id}|${x.id}|${m}" data-key="m${l.id}${x.id}${m}" aria-pressed="${l.marks[x.id] === m}" ${shut ? "disabled" : ""}>${t(m)}</button>`).join("")}</div></li>`).join("")}</ul><footer>${shut ? `<p>${t("closed")}</p><button type="button" class="btn" data-reopen="${l.id}" data-key="o${l.id}">${t("fix")}</button>` : `${some ? `<button type="button" class="btn bare" data-clear="${l.id}" data-key="w${l.id}">${t("wipe")}</button>` : ""}${need ? `<button type="button" class="btn" data-all="${l.id}" data-key="a${l.id}">${t(some ? "all_was" : "all_here")}</button>` : ""}<button type="button" class="btn dark" data-close="${l.id}" data-key="c${l.id}" ${need ? "disabled" : ""}>${need ? t("need", { n: need }) : t("finish")}</button>`}</footer></section>`;
      })
      .join("") || `<p class="none">${t("none_book")}</p>`) + foot(list.filter((l) => l.state === "plan").length)
  );
}
function charts(r) {
  const parts = [
    { v: s.seats.filter((x) => x.left > 1).length, c: "c1", l: t("a_ok") },
    { v: r.soon.length, c: "c3", l: t("a_one") },
    { v: r.debts.length, c: "cb", l: t("a_no") },
  ];
  return `<div class="two graph"><section><h2>${t("g_load")}</h2><div class="cols-x">${DAY[L].map((name, d) => {
    const q = seats(d),
      v = q.c ? q.n / q.c : 0;
    return `<button type="button" class="${d === s.today ? "now" : ""}" data-open-day="${d}" data-key="g${d}" data-tip="${name}: ${t("seats", q)}" aria-label="${name}: ${t("seats", q)}"><b>${Math.round(v * 100)}%</b><span class="plot"><span class="bg">${grow(`gl${d}`, "y", v, "c1")}</span></span><small>${SHORT[L][d]}</small></button>`;
  }).join(
    "",
  )}</div></section><section><h2>${t("g_pass")}</h2><div class="donut">${ring("ps", parts, `<b>${s.seats.length}</b><small>${t("a_all")}</small>`, parts.map((p) => `${p.l}: ${p.v}`).join(", "))}${legend(parts)}</div></section></div>`;
}
// справа от заголовка: главное по разделу
function side() {
  const r = E.report(s),
    list = s.lessons.filter((l) => l.day === s.today && l.state !== "cancel");
  if (tab === "week")
    return `<div class="pulse"><button type="button" data-tab="book" data-key="q1"><span><small>${t("q_today")}</small><b>${num("q1", list.length)}</b></span></button><button type="button" data-tab="money" data-key="q2"><span><small>${t("q_due")}</small><b>${num("q2", r.debts.length)}</b></span></button><button type="button" data-tab="money" data-key="q3"><span><small>${t("fill")}</small><b>${num("q3", Math.round(r.fill * 100), "%")}</b></span></button></div>`;
  if (tab !== "book" || !list.length) return "";
  const m = marksOf(list),
    parts = [
      { v: m.was, c: "c1", l: t("was") },
      { v: m.sick, c: "c3", l: t("sick") },
      { v: m.miss, c: "cb", l: t("miss") },
      { v: m.none, c: "c0", l: t("unmarked") },
    ],
    all = m.was + m.sick + m.miss + m.none;
  return `<div class="donut panel">${ring("at", parts, `<b>${all - m.none}/${all}</b><small>${t("marked")}</small>`, parts.map((p) => `${p.l}: ${p.v}`).join(", "))}${legend(parts)}</div>`;
}
function cash() {
  const r = E.report(s),
    top = Math.max(...Object.values(r.wage).map((w) => w.done + w.plan), 1);
  const list = (a) =>
    a.length
      ? `<ul class="owe">${a.map((x) => `<li><div><b>${esc(x.name)}</b><span>${t(x.group)}, ${left(x.left)}</span></div><button type="button" class="btn" data-pay="${x.id}" data-key="p${x.id}">${t("pay", { s: money(E.GROUPS[x.group].price) })}</button></li>`).join("")}</ul>`
      : `<p class="none">${t("clear")}</p>`;
  return `<dl class="sums"><div><dt>${t("got")}</dt><dd>${num("paid", r.paid, " ₸")}</dd>${r.paid ? `<dd class="by">${t("by_x", { a: money(r.kaspi), b: money(r.paid - r.kaspi) })}</dd>` : ""}</div><div><dt>${t("due")}</dt><dd class="red">${num("due", r.due, " ₸")}</dd></div><div><dt>${t("fill")}</dt><dd>${num("fill", Math.round(r.fill * 100), "%")}</dd></div></dl><div class="two"><section><h2>${t("debts")}</h2>${list(r.debts)}<h2>${t("soon")}</h2>${list(r.soon)}${
    s.pays.length
      ? `<h2>${t("pays")}</h2><ul class="owe">${s.pays
          .map((q) => {
            const x = s.seats.find((a) => a.id === q.seat);
            return `<li><div><b>${esc(x.name)}</b><span>${money(q.sum)}, ${t(q.by)}</span></div><button type="button" class="btn bare" data-unpay="${q.id}" data-key="u${q.id}">${t("undo")}</button></li>`;
          })
          .join("")}</ul>`
      : ""
  }</section><section><h2>${t("wage")}</h2><ul class="wage">${Object.entries(r.wage)
    .map(
      ([k, w]) =>
        `<li><b>${t(k)}</b><strong>${money(w.sum)}</strong><span class="bar" aria-hidden="true"><i style="width:${(w.done / top) * 100}%"></i><i class="soft" style="width:${(w.plan / top) * 100}%"></i></span><small>${t("w_row", { a: w.done, b: w.plan })}</small></li>`,
    )
    .join("")}</ul></section></div>${charts(r)}`;
}
const message = (m) =>
  t("m_" + m.k, {
    g: t(m.v.group),
    t: m.v.teacher && t(m.v.teacher),
    r: m.v.room && t(m.v.room),
    d: DAY[L][m.v.day],
    dl: low(DAY[L][m.v.day] ?? ""),
    h: E.SLOTS[m.v.slot],
    fd: low(DAY[L][m.v.from] ?? ""),
    fh: E.SLOTS[m.v.fslot],
    s: m.v.sum && money(m.v.sum),
    n: m.v.n,
  });
function msgs() {
  // одинаковые сообщения одной группе показываем одной карточкой
  const g = new Map();
  for (const m of s.msgs) {
    const x = message(m);
    if (g.has(x)) g.get(x).push(m.kid);
    else g.set(x, [m.kid]);
  }
  return g.size
    ? `<ul class="post">${[...g].map(([x, k]) => `<li><p>${esc(x)}</p><small>${t("pack", { n: k.length })}: ${esc(k.join(", "))}</small></li>`).join("")}</ul>`
    : `<div class="blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><p>${t("none_msgs")}</p><button type="button" class="btn dark" data-tab="week" data-key="ew">${t("go_week")}</button></div>`;
}
function paper() {
  if (sheet.back) {
    const n = E.returns(s, sheet.back, s.today).length;
    return `<h2 id="sh">${t("b_title", { t: t(sheet.back) })}</h2><p>${t(n ? "b_lead" : "b_none", { n })}</p><button type="button" class="btn dark wide" data-return="${sheet.back}">${t("b_go")}</button>`;
  }
  if (sheet.pay) {
    const x = s.seats.find((a) => a.id === sheet.pay);
    return `<h2 id="sh">${t("by_t")}</h2><p>${t("by_l", { n: esc(x.name), g: t(x.group), s: money(E.GROUPS[x.group].price) })}</p><div class="pair"><button type="button" class="btn dark" data-by="kaspi">${t("kaspi")}</button><button type="button" class="btn" data-by="cash">${t("cash")}</button></div>`;
  }
  if (sheet.drop) {
    const l = les(sheet.drop);
    return `<h2 id="sh">${t("d_title")}</h2><p>${t("d_lead", { g: t(l.group), d: low(DAY[L][l.day]), h: E.SLOTS[l.slot] })}</p><button type="button" class="btn dark wide" data-sure="${l.id}">${t("drop")}</button>`;
  }
  if (sheet.sick) {
    const steps = E.plan(s, sheet.sick, s.today),
      n = steps.reduce((a, o) => a + E.seatsOf(s, les(o.id).group).length, 0);
    return `<h2 id="sh">${t("p_title", { t: t(sheet.sick) })}</h2><p>${t("p_lead", { n: steps.length })}</p><ol class="steps">${steps
      .map((o) => {
        const l = les(o.id);
        return `<li class="${subj(l)}"><small>${E.SLOTS[l.slot]}</small><b>${t(l.group)}</b><p>${t("p_" + o.kind, { t: o.teacher && t(o.teacher), d: low(DAY[L][o.day] ?? ""), h: E.SLOTS[o.slot], r: o.room && t(o.room) })}</p></li>`;
      })
      .join(
        "",
      )}</ol><p class="soft">${t("p_warn", { n })}</p><button type="button" class="btn dark wide" data-go="${sheet.sick}">${t("p_go")}</button>`;
  }
  const l = les(sheet.les),
    can = l.state === "plan" && l.day >= s.today,
    off = l.state === "cancel",
    redo = l.state === "done" && l.day === s.today,
    kids = E.seatsOf(s, l.group);
  return `<p class="tagged ${subj(l)}">${t(subj(l))}</p><h2 id="sh">${t(l.group)}</h2><p>${DAY[L][l.day]}, ${E.SLOTS[l.slot]} · ${t(l.teacher)} · ${t(l.room)} · ${t("s_" + l.state)}</p><p class="soft">${t("kids", { n: kids.length })}: ${esc(kids.map((x) => x.name).join(", "))}</p>${can && l.day === s.today ? `<button type="button" class="btn dark wide" data-roll="${l.id}">${t("open_book")}</button>` : ""}${can || off ? `<button type="button" class="btn ${can && l.day === s.today ? "" : "dark "}wide" data-move="${l.id}">${t(off ? "revive" : "move")}</button>` : ""}${can ? `<button type="button" class="btn wide" data-drop="${l.id}">${t("drop")}</button>` : ""}${redo ? `<button type="button" class="btn wide" data-reopen="${l.id}">${t("fix")}</button>` : ""}`;
}
function draw() {
  let key = document.activeElement?.dataset?.key;
  const dlg = $("dialog");
  document.documentElement.lang = L ? "kk" : "ru";
  document.title = t("title");
  $$("[data-t]").forEach((e) => {
    e.textContent = t(e.dataset.t);
  });
  $("[data-lang]").textContent = L ? "РУС" : "ҚАЗ";
  $("[data-lang]").setAttribute("aria-label", L ? "Тілді орысшаға ауыстыру" : "Переключить язык на казахский");
  $("[data-home]").href = L ? "../../kz/#contact" : "../../#contact";
  $("main").dataset.at = tab;
  $("h1").textContent = t("h_" + tab);
  $("[data-lead]").textContent = t("l_" + tab);
  $$(".nav [data-tab]").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false"));
  $("[data-n]").textContent = s.msgs.length || "";
  $("[data-side]").innerHTML = side();
  $("[data-view]").classList.toggle("enter", enter);
  enter = false;
  $("[data-staff]").innerHTML = tab === "week" ? staff() : "";
  $("[data-view]").innerHTML = { week, book, money: cash, msgs }[tab]();
  $("[data-hint]").hidden = !moving;
  $("[data-hint] span").textContent = moving ? t("moving", { g: t(les(moving).group) }) : "";
  if (sheet) {
    $("[data-paper]").innerHTML = paper();
    if (!dlg.open) {
      opener = key;
      dlg.showModal();
      key = null;
    }
  } else if (dlg.open) {
    dlg.close();
    key = opener;
  } // кнопка перерисована, поэтому фокус возвращаем сами
  if (key) $(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
  live();
  help.update();
  pending?.();
  pending = null;
  try {
    localStorage.setItem(KEY, JSON.stringify({ s }));
  } catch {
    /* приватный режим */
  }
}
// блоки сами перелетают на новое место; где браузер не умеет — просто перерисуем
const fly = () => {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
  else document.startViewTransition(draw).finished.catch(() => {});
};
const pop = toaster($("[data-toast]"), () => {
  undo = null;
});
function note(x, back = null) {
  const bad = back === null;
  pop.hide();
  undo = back;
  pending = () => pop.show(x, { undo: back ? t("undo") : "", bad });
} // покажет draw(): к этому времени окно уже закрыто
function run(type, p, quiet) {
  const before = s,
    r = E.act(s, type, p);
  if (r.why) {
    if (T["e_" + r.why]) note(t("e_" + r.why));
    else if (r.list) note(why(r.list[0]));
    return false;
  }
  s = r.state;
  const n = s.msgs.length - before.msgs.length;
  if (!quiet || n) note(n ? t("did", { n }) : t("did0"), before);
  else pop.hide();
  return true; // старая «Отмена» стёрла бы новые отметки
}
const moveTo = (id, d, i) => {
  const ok = run("move", { id, day: d, slot: i });
  moving = null;
  if (ok) {
    day = d;
    shifted = true;
  }
  fly();
};
document.addEventListener("click", (e) => {
  if (e.target === $("dialog")) {
    sheet = null;
    return draw();
  }
  const b = e.target.closest("button");
  if (!b) {
    if (moving && !e.target.closest(".grid")) {
      moving = null;
      draw();
    }
    return;
  }
  const d = b.dataset; // нажали мимо расписания — перенос отменён
  if (d.tab || d.openDay) {
    if (d.openDay) day = +d.openDay;
    tab = d.tab ?? "week";
    moving = null;
    enter = true;
    fresh();
    draw();
    return scrollTo({ top: 0, behavior: "instant" });
  }
  if (d.day) day = +d.day;
  else if (d.sick) {
    moving = null;
    sheet = s.sick.some((x) => x.teacher === d.sick && x.day === s.today) ? { back: d.sick } : { sick: d.sick };
  } else if (d.return) {
    sheet = null;
    run("back", { teacher: d.return, day: s.today });
    return fly();
  } else if (d.drop) sheet = { drop: +d.drop };
  else if (d.sure) {
    sheet = null;
    run("cancel", { id: +d.sure });
    return fly();
  } else if (d.go) {
    sheet = null;
    run("sick", { teacher: d.go, day: s.today });
    return fly();
  } else if (d.les) {
    if (moving) moving = null;
    else sheet = { les: +d.les };
  } else if (d.move) {
    moving = +d.move;
    sheet = null;
    draw();
    return $(".grid").scrollIntoView({ block: "nearest" });
  } else if (d.to) {
    const [x, y] = d.to.split(":");
    return moveTo(moving, +x, +y);
  } else if (d.roll) {
    sheet = null;
    tab = "book";
    enter = true;
    fresh();
    draw();
    return $(`#roll-${d.roll}`).scrollIntoView({ block: "start" });
  } else if (d.mark) {
    const [id, seat, mark] = d.mark.split("|");
    run("mark", { id: +id, seat, mark }, true);
  } else if (d.all || d.clear) {
    const id = +(d.all ?? d.clear),
      before = s,
      r = E.act(s, d.all ? "all" : "clear", { id });
    if (r.why) return;
    s = r.state;
    note(t(d.all ? "n_all" : "n_clear", { n: r.n }), before);
    draw();
    return $(d.all ? `[data-key="c${id}"]` : `[data-key="a${id}"]`)?.focus({ preventScroll: true });
  } else if (d.reopen) {
    const before = s,
      r = E.act(s, "reopen", { id: +d.reopen });
    if (r.why) return;
    s = r.state;
    note(t("n_fix"), before);
    sheet = null;
    if (tab !== "book") {
      tab = "book";
      enter = true;
      fresh();
      draw();
      return $(`#roll-${d.reopen}`).scrollIntoView({ block: "start" });
    }
    draw();
    return $(`[data-key="c${d.reopen}"]`)?.focus({ preventScroll: true });
  } else if ("left" in d) {
    const b = $("[data-close]"),
      el = b?.closest(".roll");
    note(t("e_open"));
    draw();
    el &&
      $(`#${el.id}`).scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    return;
  } else if (d.close) run("close", { id: +d.close });
  else if (d.pay) sheet = { pay: d.pay };
  else if (d.by) {
    const seat = sheet.pay;
    sheet = null;
    run("pay", { seat, by: d.by });
  } else if (d.unpay) run("unpay", { pay: +d.unpay });
  else if ("next" in d) {
    if (run("day", {}, true)) {
      day = s.today;
      draw();
      return scrollTo({ top: 0, behavior: "instant" });
    }
  } else if ("undo" in d) {
    s = undo;
    pop.hide();
    day = s.today;
    return fly();
  } else if ("stop" in d) moving = null;
  else if ("shut" in d) sheet = null;
  else if ("lang" in d) {
    L = L ? 0 : 1;
    keepLang(L ? "kk" : "ru");
    pop.hide();
  } else if ("reset" in d) {
    const was = s;
    s = E.seed();
    day = s.today;
    moving = null;
    note(t("fresh"), was);
    fly();
    return help.reset();
  } else return;
  draw();
});
$("dialog").addEventListener("cancel", (e) => {
  e.preventDefault();
  sheet = null;
  draw();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && moving) {
    moving = null;
    draw();
  }
});
// мышью можно просто перетащить блок
document.addEventListener("dragstart", (e) => {
  const b = e.target.closest?.("[data-les]");
  if (!b) return;
  e.dataTransfer.setData("text/plain", b.dataset.les);
  e.dataTransfer.effectAllowed = "move";
  moving = +b.dataset.les;
  document.body.classList.add("drag");
});
document.addEventListener("dragover", (e) => {
  const c = e.target.closest?.("[data-cell]");
  $$(".cell.over, .cell.deny").forEach((x) => x !== c && x.classList.remove("over", "deny"));
  if (!moving || !c) return;
  const [x, y] = c.dataset.cell.split(":"),
    l = les(moving),
    ok = !E.spot(s, l, { day: +x, slot: +y }).why.length;
  c.classList.add(ok ? "over" : "deny");
  e.preventDefault();
});
document.addEventListener("drop", (e) => {
  const c = e.target.closest?.("[data-cell]");
  if (!c || !moving) return;
  e.preventDefault();
  const [x, y] = c.dataset.cell.split(":");
  moveTo(moving, +x, +y);
});
document.addEventListener("dragend", () => {
  document.body.classList.remove("drag");
  if (moving) {
    moving = null;
    draw();
  }
});
let shifted = false;
const open = (k) => () => {
  if (tab !== k) {
    tab = k;
    moving = null;
    enter = true;
    fresh();
    draw();
  }
};
const box = demoBox();
const help = guide({
  box,
  host: $("[data-guide]"),
  lang: () => L,
  key: "qonyrau-guide",
  steps: [
    { t: T.y1, at: "[data-sick=dana], [data-sick]", go: open("week"), done: () => s.sick.length > 0 },
    {
      t: T.y2,
      at: ".les.plan",
      go: open("week"),
      done: () => shifted,
      again: () => {
        shifted = false;
      },
    },
    { t: T.y3, at: "[data-all], [data-close]", go: open("book"), done: () => s.lessons.some((l) => l.day >= 2 && l.state === "done") },
    { t: T.y4, at: "[data-pay]", go: open("money"), done: () => s.paid > 0 },
  ],
});
tips();
route({
  get: () => ({ k: sheet ? `s${JSON.stringify(sheet)}` : tab, d: sheet ? 1 : 0, data: { tab, sheet } }),
  boot: (p) => {
    tab = p.tab;
  },
  set: (p) => {
    if (tab !== p.tab) {
      enter = true;
      fresh();
    }
    tab = p.tab;
    sheet = p.sheet;
    moving = null;
    draw();
  },
});
draw();
document.body.classList.add("on"); // до первой отрисовки страница скрыта, чтобы ничего не прыгало
