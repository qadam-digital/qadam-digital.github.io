import * as E from "./engine.js";
import { T, CLIENTS } from "./text.js";
import { n as num, grow, ring, legend, live, fresh, tips, guide, toaster, demoBox } from "../land/kit.js";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches,
  KEY = "qaita-demo-2",
  LIVE = $('meta[name="qaita-live"]')?.content; // метку ставит только bots/service-bot/panel.mjs: тогда данные общие с ботом
import { startLang, keepLang, route } from "../land/where.js";
const noFilter = () => ({ q: "", stage: "", master: "", reason: "" });
let L = startLang() === "kk" ? 1 : 0,
  view = "board",
  s,
  past = [],
  openId = null,
  filter = noFilter(),
  tried = new Set(),
  nIntake = { kind: "phone", prob: "screen", src: "shop", seen: [] },
  colAt = 0,
  enter = true;
const t = (k, v = {}) => String(T[k]?.[L] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const money = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, " ")} ₸`;
const two = (n) => String(n).padStart(2, "0");
const at = (m) => {
  const d = new Date(m * 60000);
  return `${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
};
const day = (m) => {
  const d = new Date(m * 60000);
  return `${two(d.getUTCDate())}.${two(d.getUTCMonth() + 1)}`;
};
const age = (m) =>
  m < 1 ? t("now") : m < 60 ? `${m} ${t("u_m")}` : m < 1440 ? `${Math.floor(m / 60)} ${t("u_hs")}` : `${Math.floor(m / 1440)} ${t("u_d")}`;
const prob = (p) => t(p === "slow" ? "slow_p" : p),
  name = (c) => (!c ? t("c_tg") : CLIENTS[(+c.slice(1) - 1) % CLIENTS.length]),
  order = (id) => s.orders.find((o) => o.id === id);
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ── хранение: только этот браузер ──
const today = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 11, 20) / 60000;
};
function restore() {
  try {
    const j = JSON.parse(localStorage.getItem(KEY));
    if (j?.s?.v === 1 && j.s.orders.length && j.day === today()) {
      tried = new Set(j.tried);
      return j.s;
    }
  } catch {
    /* хранилище закрыто или испорчено */
  }
  return E.seed(today());
}
const save = () => {
  if (LIVE) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ day: today(), s, tried: [...tried] }));
  } catch {
    /* работаем без сохранения */
  }
};

// ── экран ──
const ICON = {
  board: "M3 4h5v16H3zM10 4h5v10h-5zM17 4h5v13h-5z",
  list: "M3 5h19v3H3zM3 11h19v3H3zM3 17h19v3H3z",
  rules: "M13 2L4 14h7l-1 8 9-12h-7z",
  stock: "M3 8l9-5 10 5v9l-10 5-9-5zM12 12.6V22M3.4 8.4L12 12.6l9.6-4.2",
  report: "M3 21V11h5v10zM10 21V3h5v18zM17 21v-7h5v7z",
};
const DEV = { phone: "M8 2h10v22H8zM11.5 20.5h3", laptop: "M5 5h16v12H5zM2 20h22", vacuum: "M13 3a10 10 0 1 0 .01 0M13 9a4 4 0 1 0 .01 0" };
const svg = (d, c = "") => `<svg class="${c}" viewBox="0 0 26 26" aria-hidden="true"><path d="${d}"/></svg>`;
function nextBtn(o) {
  const n = E.nextStage(o);
  if (!n) return "";
  if (o.wait || o.stage === "approve")
    return o.wait
      ? `<button type="button" class="go wait" data-act="part" data-id="${o.id}" data-key="g${o.id}">${t(s.coming[E.PROBLEMS[o.kind][o.prob].part] ? "part_way" : "wait_part")}</button>`
      : `<button type="button" class="go ask" data-open="${o.id}" data-key="g${o.id}">${t("wait_ans")}</button>`;
  return `<button type="button" class="go" data-act="move" data-id="${o.id}" data-to="${n}" data-key="g${o.id}">${t(n === "done" && o.war ? "give" : "to_" + n)}</button>`;
}
const tag = (o) =>
  `<article class="tag${E.overdue(s, o) ? " late" : ""}" data-tag="${o.id}" style="--vt:o${o.id}"><button type="button" class="tag-open" data-open="${o.id}" data-key="o${o.id}"><span class="num">${o.id}</span><span class="what"><b>${t(o.kind)}</b>${svg(DEV[o.kind], "dev")}<small>${prob(o.prob)}</small></span><span class="meta"><span>${o.master ? t(o.master) : t("nobody")}</span>${o.stage === "done" ? "" : `<span class="old">${age(s.now - o.stageAt)}</span>`}</span>${["new", "diag"].includes(o.stage) ? "" : `<span class="sum">${money(E.total(o))}${o.refused || o.war ? `<small>${t(o.war ? "war" : "refused")}</small>` : ""}</span>`}</button>${nextBtn(o)}</article>`;
const head = (k, p = k) => `<div class="vh"><h1>${t(p + "_h")}</h1><p>${t(p + "_p")}</p></div>`;
const chips = (f, opts) =>
  `<div class="chips" role="group" aria-label="${t(f === "stage" ? "c_stage" : "master")}"><span class="lab">${t(f === "stage" ? "c_stage" : "master")}</span>${["", ...opts].map((k) => `<button type="button" aria-pressed="${filter[f] === k}" data-f="${f}" data-v="${k}" data-key="f${f}${k}">${k ? t(k) : t("all")}</button>`).join("")}${
    f === "stage" && filter.reason
      ? `<button type="button" aria-pressed="true" data-f="reason" data-v="" data-key="freason">${filter.reason
          .split(".")
          .map((x, i) => (i ? prob(x) : t(x)))
          .join(": ")} ×</button>`
      : ""
  }</div>`;
function found() {
  const q = filter.q.trim().toLowerCase();
  return s.orders.filter(
    (o) =>
      (!filter.stage || o.stage === filter.stage) &&
      (!filter.master || o.master === filter.master) &&
      (!filter.reason || `${o.kind}.${o.prob}` === filter.reason) &&
      (!q || `${o.id} ${name(o.client)} ${t(o.kind)} ${prob(o.prob)}`.toLowerCase().includes(q)),
  );
}
function rows() {
  const l = found(),
    count = `<p class="count" role="status">${t("found", { n: l.length })}</p>`;
  if (!l.length)
    return `${count}<p class="none">${t("none")}</p><button type="button" class="btn line" data-nofilter data-key="nf">${t("clear_f")}</button>`;
  return `${count}<table class="rows"><thead><tr><th>${t("c_no")}</th><th>${t("c_dev")}</th><th>${t("c_client")}</th><th>${t("master")}</th><th>${t("c_stage")}</th><th>${t("c_age")}</th><th class="r">${t("c_sum")}</th></tr></thead><tbody>${l.map((o) => `<tr class="${E.overdue(s, o) ? "late" : ""}"><td><button type="button" data-open="${o.id}" data-key="l${o.id}">${o.id}</button></td><td><b>${t(o.kind)}</b> ${prob(o.prob)}</td><td>${name(o.client)}</td><td>${o.master ? t(o.master) : "—"}</td><td><span class="st st-${o.stage}">${t(o.stage)}</span></td><td>${o.stage === "done" ? "—" : age(s.now - o.stageAt)}</td><td class="r">${money(E.total(o))}</td></tr>`).join("")}</tbody></table>`;
}
const DONE = 3; // выданных на доске немного, остальные в списке
const VIEWS = {
  board() {
    const r = E.report(s).byStage;
    return `<div class="board" data-board>${E.STAGES.map(
      (k) =>
        `<section class="col" data-col="${k}"><h2>${t(k)} <i>${r[k].n}</i></h2><p class="col-sum">${["new", "diag"].includes(k) ? "&nbsp;" : money(r[k].sum)}</p><div class="stack">${s.orders
          .filter((o) => o.stage === k)
          .slice(0, k === "done" ? DONE : 99)
          .map(tag)
          .join(
            "",
          )}</div>${k === "done" && r[k].n > DONE ? `<button type="button" class="rest" data-drill="stage:done" data-key="rest">${t("rest", { n: r[k].n - DONE })}</button>` : ""}</section>`,
    ).join("")}</div>`;
  },
  list: () =>
    `<div class="tools"><h1>${t("list_h")}</h1><label class="find"><span class="sr">${t("find")}</span><input type="search" data-q value="${esc(filter.q)}" placeholder="${t("find")}" data-key="q" autocomplete="off"></label><button type="button" class="btn line" data-csv data-key="csv">${t("csv")}</button></div><div class="filters">${chips("stage", E.STAGES)}${chips("master", Object.keys(E.MASTERS))}</div><div data-rows>${rows()}</div>`,
  rules: () =>
    `${head("rules")}<div class="rules-top" aria-hidden="true"><span>${t("when")}</span><span>${t("then")}</span></div><ul class="rules">${Object.entries(E.RULES)
      .map(([k, d]) => {
        const r = s.rules[k],
          [a, b] = T["r_" + k][L];
        return `<li class="${r.on ? "" : "off"}"><button type="button" class="sw" role="switch" aria-checked="${r.on}" aria-label="${a}: ${b}" data-rule="${k}" data-key="r${k}"><i></i></button><p><small>${t("when")}</small>${a}</p><p><small>${t("then")}</small>${b}</p>${d.step ? `<div class="step"><button type="button" aria-label="${t("less")}" data-step="-1" data-rk="${k}" data-key="m${k}" ${r.val <= d.min ? "disabled" : ""}>−</button><span>${L ? "" : `${t("after")} `}<b>${r.val}</b> ${t({ m: "u_m", h: "u_hs", d: "u_d" }[d.unit])}${L ? ` ${t("after")}` : ""}</span><button type="button" aria-label="${t("more")}" data-step="1" data-rk="${k}" data-key="p${k}" ${r.val >= d.max ? "disabled" : ""}>+</button></div>` : ""}</li>`;
      })
      .join("")}</ul>`,
  stock: () =>
    `${head("stock")}<ul class="parts">${Object.entries(E.PARTS)
      .map(([k, p]) => {
        const n = s.stock[k],
          way = s.coming[k],
          w = s.orders.filter((o) => o.wait && E.PROBLEMS[o.kind][o.prob].part === k).length;
        return `<li class="${n < p.min ? "low" : ""}"><b>${t("p_" + k)}</b><div class="pegs" aria-hidden="true">${"<i></i>".repeat(Math.min(n, 12))}${"<i class='gap'></i>".repeat(Math.max(0, p.min - n))}</div><p><strong>${n}</strong> ${t("pcs")} <small>${t("min", { n: p.min })}${way ? ` · ${t("on_way", { n: way })}` : ""}${w ? ` · ${t("waiting", { n: w })}` : ""}</small></p><button type="button" class="btn line" data-${way ? "restock" : "buy"}="${k}" data-key="s${k}">${t(way ? "order_in" : "buy_it")}</button></li>`;
      })
      .join("")}</ul>`,
  report() {
    const r = E.report(s),
      max = Math.max(1, ...E.STAGES.map((k) => r.byStage[k].sum)),
      rs = Object.entries(r.reasons).sort((a, b) => b[1] - a[1]),
      rm = rs[0]?.[1] || 1,
      ms = Math.max(1, ...Object.values(r.masters).map((m) => m.sum));
    const bar = (to, label, w, val, c = "") =>
      `<li><button type="button" data-drill="${to}" data-key="${to}" data-tip="${t("see")}"><span>${label}</span><i>${grow(to, "x", w, c)}</i><b>${val}</b></button></li>`;
    const ds = days(),
      dm = Math.max(1, ...ds.map((d) => d.sum)),
      kinds = Object.keys(E.PROBLEMS).map((k, i) => ({ v: s.orders.filter((o) => o.kind === k).length, c: `c${i + 1}`, l: t(k) }));
    const graph = `<section><h3>${t("g_days")}</h3><div class="cols-x">${ds.map((d, i) => `<div class="${i === ds.length - 1 ? "now" : ""}" data-tip="${d.d}: ${money(d.sum)}, ${t("g_n", { n: d.n })}"><b>${d.sum ? d.sum / 1000 : 0}</b><span class="plot"><span class="bg">${grow(`d${i}`, "y", d.sum / dm, "c1")}</span></span><small>${d.d}</small></div>`).join("")}</div></section><section><h3>${t("g_kind")}</h3><div class="donut">${ring("kd", kinds, `<b>${s.orders.length}</b><small>${t("g_all")}</small>`, kinds.map((p) => `${p.l}: ${p.v}`).join(", "))}${legend(kinds)}</div></section>`;
    return `${head("report", "rep")}<dl class="kpi"><div class="big"><dt>${t("paid")}</dt><dd>${num("paid", r.paid, " ₸")}</dd><dd class="by">${t("by_x", { a: money(r.paid - r.cash), b: money(r.cash) })}</dd></div><div><dt>${t("margin")}</dt><dd>${num("margin", r.margin, " ₸")}</dd></div><div><dt>${t("expected")}</dt><dd>${num("exp", r.expected, " ₸")}</dd></div><div><dt>${t("first")}</dt><dd>${r.first ?? "—"} ${t("u_m")}</dd></div></dl>
    <div class="charts">${graph}<section class="wide"><h3>${t("money_at")}</h3><ul class="bars">${E.STAGES.map((k) => bar(`stage:${k}`, `${t(k)} <small>${r.byStage[k].n}</small>`, r.byStage[k].sum / max, money(r.byStage[k].sum), k === "done" ? "ok" : "")).join("")}</ul></section>
    <section><h3>${t("by_master")}</h3><ul class="bars">${Object.entries(r.masters)
      .map(([k, m]) =>
        bar(
          `master:${k}`,
          `${t(k)} <small>${t("in_work", { n: m.load })}, ${t("given", { n: m.done })}</small>`,
          m.sum / ms,
          money(m.sum),
          "ok",
        ),
      )
      .join("")}</ul></section>
    <section><h3>${t("by_reason")}</h3><ul class="bars">${rs
      .map(([k, n]) => {
        const [a, b] = k.split(".");
        return bar(`reason:${k}`, `${t(a)}: ${prob(b)}`, n / rm, n);
      })
      .join("")}</ul></section></div>`;
  },
};

// выручка за последние пять дней: считаем по времени, когда заявку выдали
const days = () =>
  Array.from({ length: 5 }, (_, i) => {
    const d = Math.floor(s.now / 1440) - 4 + i,
      l = s.orders.filter((o) => o.paid && Math.floor(o.stageAt / 1440) === d);
    return { d: day(d * 1440), n: l.length, sum: l.reduce((a, o) => a + o.paid, 0) };
  });
function pulse() {
  const r = E.report(s),
    on = E.active(s),
    late = on.filter((o) => E.overdue(s, o)).length,
    ds = days(),
    m = Math.max(1, ...ds.map((d) => d.sum));
  return `<div class="pulse"><button type="button" data-drill="stage:" data-key="q1"><span><small>${t("q_on")}</small><b>${num("q1", on.length)}</b></span>${late ? `<em>${t("q_late", { n: late })}</em>` : ""}</button><button type="button" data-tab="report" data-key="q2"><span><small>${t("expected")}</small><b>${num("q2", r.expected, " ₸")}</b></span></button><button type="button" data-tab="report" data-key="q3"><span><small>${t("q_paid")}</small><b>${num("q3", r.paid, " ₸")}</b></span><span class="spark" aria-hidden="true">${ds.map((d, i) => grow(`s${i}`, "y", Math.max(0.06, d.sum / m), "c1")).join("")}</span></button></div>`;
}
const taskText = (k) => t("t_" + k.k, { id: k.order, n: k.v.n, part: k.v.part ? t("p_" + k.v.part) : "" });
function feedText(e) {
  if (e.k.startsWith("task_")) return t("f_task", { x: taskText({ k: e.k.slice(5), order: e.id, v: e.v }) });
  const v = { ...e.v };
  for (const k of ["m", "from", "to"]) if (v[k]) v[k] = t(v[k]);
  if (v.src) v.src = t("s_" + v.src);
  if (v.k) v.k = t("k_" + v.k);
  if (v.sum) v.sum = money(v.sum);
  if (v.part) v.part = t("p_" + v.part);
  return t("f_" + e.k, v);
}
const taskBtn = (x) => {
  const k = `data-key="t${x.id}"`;
  if (x.k === "buy") return `<button type="button" data-buy="${x.v.part}" ${k}>${t("bought")}</button>`;
  if (x.k === "arrive") return `<button type="button" data-restock="${x.v.part}" ${k}>${t("order_in")}</button>`;
  if (x.k === "price" || x.k === "ready")
    return `<button type="button" data-send="${x.k}" data-id="${x.order}" ${k}>${t("send_it")}</button>`;
  return `<button type="button" data-open="${x.order}" ${k}>${t("open")}</button>${x.k === "call" ? `<button type="button" class="q" data-did="${x.id}" data-key="d${x.id}">${t("did")}</button>` : ""}`;
};
function side() {
  const l = s.tasks.filter((x) => !x.done);
  $("[data-tasks]").hidden = !l.length || view !== "board"; // в других разделах о задачах напоминает число в меню
  $("[data-tasks]").innerHTML = `<h2>${t("tasks")} ${l.length ? `<i>${l.length}</i>` : ""}</h2>${
    l.length
      ? `<ul class="tasks">${l
          .slice(0, 6)
          .map((x) => `<li><p>${taskText(x)}</p>${taskBtn(x)}</li>`)
          .join("")}</ul>`
      : `<p class="calm">${t("no_tasks")}</p>`
  }`;
  $("[data-feed]").hidden = view !== "board";
  $("[data-feed]").innerHTML = `<h2>${t("feed")}</h2><ol class="feed">${s.feed
    .slice(0, 14)
    .map(
      (e) =>
        `<li class="${e.auto ? "auto" : ""}"><time>${day(e.at) === day(s.now) ? at(e.at) : day(e.at)}</time><p>${e.id ? `<b>№${e.id}</b> ` : ""}${feedText(e)}</p></li>`,
    )
    .join("")}</ol>`;
}
const dlg = { card: $("[data-card]"), intake: $("[data-intake]") };
const pick = (attr, on, label, key) => `<button type="button" aria-pressed="${on}" ${attr} data-key="${key}">${label}</button>`;
// то, что в мастерской уточняют по ходу: состояние при приёме, стоимость работы, способ оплаты, гарантия
function extra(o) {
  const work = o.work ?? E.PROBLEMS[o.kind][o.prob].work;
  return `${o.war ? `<p class="fact">${t("war_of", { id: o.war })}</p>` : ""}${["new", "diag"].includes(o.stage) ? `<div class="chips" role="group" aria-label="${t("i_seen")}"><span class="lab">${t("i_seen")}</span>${E.SEEN.map((x) => pick(`data-seen="${x}"`, o.seen.includes(x), t("v_" + x), `v${x}`)).join("")}</div>` : `<p class="fact">${t("seen_h")}: ${o.seen.length ? o.seen.map((x) => t("v_" + x)).join(", ") : t("seen_no")}</p>`}${o.stage === "diag" && !o.war ? `<div class="step wide"><span class="lab">${t("work_l")}</span><button type="button" aria-label="${t("less")}" data-cost="${work - 1000}" data-key="cm" ${work <= 1000 ? "disabled" : ""}>−</button><span><b>${money(work)}</b></span><button type="button" aria-label="${t("more")}" data-cost="${work + 1000}" data-key="cp">+</button></div>` : ""}${["ready", "done"].includes(o.stage) && !o.war ? `<div class="chips" role="group" aria-label="${t("pay_by")}"><span class="lab">${t("pay_by")}</span>${["kaspi", "cash"].map((x) => pick(`data-by="${x}"`, o.by === x, t(x), `by${x}`)).join("")}</div>` : ""}${o.stage === "done" && !o.refused ? `<p class="fact">${t("war_to", { d: day(E.until(o)) })}</p>` : ""}`;
}
const more = (o) => {
  const b = (act, label) => `<button type="button" class="btn line aside" data-do="${act}" data-key="do${act}">${t(label)}</button>`,
    open = s.orders.some((x) => x.war === o.id && x.stage !== "done");
  return o.stage === "new"
    ? b("drop", "drop")
    : E.prev(o)
      ? b("back", o.refused ? "b_no" : "b_" + o.stage)
      : (E.voidable(s, o) ? b("void", o.paid ? "void" : "void0") : "") + (E.covered(s, o) && !open ? b("claim", "claim") : "");
};
function card() {
  const d = dlg.card,
    o = openId && order(openId);
  if (!o) {
    if (d.open) d.close();
    return;
  }
  const ask = !LIVE && o.stage === "approve" && !o.agreed && o.msgs.some((m) => ["price", "price2", "remind"].includes(m.k)),
    kept = $("[data-toast]", d);
  if (kept) document.body.append(kept);
  d.setAttribute("aria-label", `№${o.id}`);
  d.innerHTML = `<button type="button" class="x" data-close aria-label="${t("close")}" data-key="x">×</button><div class="job"><p class="num">${o.id}</p><h2>${t(o.kind)}: ${prob(o.prob)}</h2><p class="who">${name(o.client)} · ${t("s_" + o.src)} · <span class="st st-${o.stage}">${t(o.stage)}</span></p>
  <ul class="bill">${E.lines(o)
    .map((l) => `<li><span>${l.part ? t("p_" + l.part) : t("l_" + l.k)}</span><b>${money(l.sum)}</b></li>`)
    .join("")}<li class="all"><span>${t("total")}</span><b>${money(E.total(o))}</b></li></ul>${extra(o)}
  ${
    o.stage === "done"
      ? ""
      : `<div class="chips" role="group" aria-label="${t("master")}">${Object.keys(E.MASTERS)
          .map(
            (m) =>
              `<button type="button" aria-pressed="${o.master === m}" data-master="${m}" data-key="a${m}" ${E.MASTERS[m].includes(o.kind) ? "" : "disabled"}>${t(m)} <small>${E.load(s, m)}</small></button>`,
          )
          .join("")}</div>`
  }
  ${o.stage === "approve" && !o.wait ? "" : nextBtn(o)}${more(o)}<details ${innerWidth > 760 ? "open" : ""}><summary>${t("history")}</summary><ol class="feed">${o.log.map((e) => `<li class="${e.auto ? "auto" : ""}"><time>${day(e.at)} ${at(e.at)}</time><p>${feedText(e)}</p></li>`).join("")}</ol></details></div>
  <section class="chat" aria-label="${t("chat")}"><header><b>${t("chat")}</b><small>${t(LIVE ? (o.chat ? "live_chat" : "live_none") : "chat_note")}</small></header><div class="msgs">${o.msgs.length ? o.msgs.map((m) => `<p class="m ${m.from}">${t("m_" + m.k, { ...m.v, id: o.id, sum: m.v.sum ? money(m.v.sum) : "" })}<small>${at(m.at)}${m.auto ? ` · ${t("auto")}` : ""}</small></p>`).join("") : `<p class="calm">${t("chat_empty")}</p>`}</div>${ask ? `<div class="ans"><button type="button" data-ans="1" data-key="yes">${t("m_yes")}</button><button type="button" data-ans="0" data-key="no">${t("m_no")}</button></div>` : ""}</section>`;
  if (kept) d.append(kept);
  if (!d.open) d.showModal();
  const m = $(".msgs", d);
  m.scrollTop = m.scrollHeight;
}
function intake() {
  const d = dlg.intake,
    n = nIntake,
    G = (k, label, opts, f) =>
      `<fieldset><legend>${label}</legend><div class="chips">${opts.map((x) => `<button type="button" aria-pressed="${n[k] === x}" data-in="${k}" data-v="${x}" data-key="i${k}${x}">${f(x)}</button>`).join("")}</div></fieldset>`;
  d.setAttribute("aria-label", t("i_h"));
  d.innerHTML = `<button type="button" class="x" data-close aria-label="${t("close")}" data-key="ix">×</button><h2>${t("i_h")}</h2>${G("kind", t("i_dev"), Object.keys(E.PROBLEMS), (x) => svg(DEV[x], "dev") + t(x))}${G("prob", t("i_prob"), Object.keys(E.PROBLEMS[n.kind]), prob)}${G("src", t("i_src"), ["shop", "wa", "site", "tg", "call"], (x) => t(x === "shop" ? x : "s_" + x))}${n.src === "shop" ? `<fieldset><legend>${t("i_seen")}</legend><div class="chips">${E.SEEN.map((x) => pick(`data-insee="${x}"`, n.seen.includes(x), t("v_" + x), `is${x}`)).join("")}</div></fieldset>` : ""}${LIVE ? "" : `<p class="calm">${t("i_client", { c: name(`c${s.orders.length + 1}`) })}</p>`}<button type="button" class="btn hot" data-take data-key="take">${t("intake")}</button>`;
}
function draw() {
  const key = document.activeElement?.dataset?.key,
    b = $("[data-board]"),
    sx = b?.scrollLeft ?? colAt;
  document.documentElement.lang = L ? "kk" : "ru";
  document.title = t("title");
  $$("[data-t]").forEach((e) => {
    e.textContent = t(e.dataset.t);
  });
  $("[data-now]").innerHTML = `${day(s.now)} <b>${at(s.now)}</b>`;
  $("[data-lang]").textContent = L ? "РУС" : "ҚАЗ";
  $("[data-lang]").setAttribute("aria-label", L ? "Тілді орысшаға ауыстыру" : "Переключить язык на казахский");
  $("[data-home]").href = L ? "../../kz/#contact" : "../../#contact";
  const left = s.tasks.filter((x) => !x.done).length;
  $("[data-tabs]").innerHTML = Object.keys(VIEWS)
    .map(
      (k) =>
        `<button type="button" data-tab="${k}" data-key="tab${k}" ${view === k ? 'aria-current="page"' : ""}>${svg(ICON[k])}<span>${t(k)}</span>${k === "board" && view !== "board" && left ? `<i>${left}</i>` : ""}</button>`,
    )
    .join("");
  $("[data-lead]").hidden = view !== "board";
  $(".live-lead").hidden = !LIVE || view !== "board";
  $("[data-guide]").hidden = !!LIVE;
  $("[data-pulse]").innerHTML = view === "board" ? pulse() : "";
  if (LIVE) {
    $(".foot").hidden = true;
    $("[data-reset]").hidden = true;
    $(".clock").classList.toggle("fixed", LIVE !== "stand");
    $$("[data-tick]").forEach((b) => {
      b.hidden = LIVE !== "stand";
    });
    $('[data-t="fake"]').textContent = t("live_fake");
    $('[data-t="lead"]').textContent = t("live_lead");
  }
  $("[data-view]").classList.toggle("enter", enter);
  enter = false;
  $("[data-view]").innerHTML = VIEWS[view]();
  side();
  card();
  if (dlg.intake.open) intake();
  const nb = $("[data-board]");
  if (nb) {
    nb.scrollLeft = sx;
    colAt = sx;
  }
  live();
  if (!LIVE) help.update();
  if (key)
    $$(`[data-key="${CSS.escape(key)}"]`)
      .find((e) => e.offsetParent)
      ?.focus({ preventScroll: true });
}
// ярлыки перелетают между колонками: View Transitions, где они есть; иначе просто перерисовка
let flying = null;
function render(fly = false) {
  if (!fly || still || !document.startViewTransition || openId || view !== "board") return draw();
  flying?.skipTransition();
  const v = document.startViewTransition(draw);
  flying = v;
  v.ready.catch(() => {});
  v.finished.finally(() => {
    if (flying === v) flying = null;
  });
}
const pop = toaster($("[data-toast]")),
  toast = (text, undo = false, bad = false) => pop.show(text, { undo: undo ? t("undo") : "", bad });
function run(type, p, text) {
  const r = E.act(s, type, p),
    o = p?.id && order(p.id);
  if (r.why) {
    if (r.state !== s) {
      past.push(s);
      s = r.state;
      save();
      render();
      if (LIVE) push(type, p);
    }
    const n = o && E.nextStage(o);
    if (r.why !== "same") toast(r.why === "order" ? (n ? t("e_order", { next: t(n) }) : t("e_last")) : t("e_" + r.why), false, true);
    return false;
  }
  past.push(s);
  if (past.length > 30) past.shift();
  s = r.state;
  if (type === "intake") tried.add(1);
  if (type === "move" && p.to === "approve") tried.add(2);
  if (type === "answer") tried.add(3);
  if (type === "tick" && p.min >= 1440) tried.add(4);
  save();
  render(true);
  if (text) toast(typeof text === "function" ? text() : text, !LIVE);
  if (LIVE) push(type, p);
  return true;
}
const move = (id, to) => run("move", { id, to }, t("moved_t", { id, to: t(to) }));
const go = (v) => {
  view = v;
  enter = true;
  fresh();
  draw();
  scrollTo({ top: 0, behavior: "instant" });
};

document.addEventListener("click", (e) => {
  const b = e.target.closest("button") ?? e.target.closest(".rows tr")?.querySelector("button");
  if (!b || dragged) return;
  const d = b.dataset; // строка списка открывается целиком
  if (d.tab) {
    if (d.tab === "report") {
      tried.add(5);
      save();
    }
    go(d.tab);
  } else if (d.open) {
    openId = +d.open;
    draw();
  } else if ("close" in d) b.closest("dialog").close();
  else if (d.act === "move") move(+d.id, d.to);
  else if (d.act === "part") run("move", { id: +d.id, to: "work" });
  else if (d.ans) {
    const id = openId;
    run("answer", { id, yes: d.ans === "1" }, () => (order(id).wait ? t("e_part") : t("moved_t", { id, to: t(order(id).stage) })));
  } else if (d.master) run("assign", { id: openId, master: d.master });
  else if (d.send) run("send", { id: +d.id, k: d.send });
  else if (d.did) run("task", { tid: +d.did });
  else if (d.buy) run("buy", { part: d.buy }, t("f_bought", { part: t("p_" + d.buy), n: E.LOT }));
  else if (d.seen) run("seen", { id: openId, x: d.seen });
  else if (d.cost) run("cost", { id: openId, work: +d.cost });
  else if (d.by) run("by", { id: openId, by: d.by });
  else if (d.do === "drop") {
    const id = openId;
    dlg.card.close();
    run("drop", { id }, t("dropped", { id }));
  } else if (d.do === "back") {
    const id = openId;
    run("back", { id }, () => t("moved_t", { id, to: t(order(id).stage) }));
  } else if (d.do === "void") {
    const id = openId;
    run("void", { id }, () => t("moved_t", { id, to: t("ready") }));
  } else if (d.do === "claim") {
    if (run("claim", { id: openId }, () => t("taken", { id: s.orders[0].id })) && !LIVE) {
      openId = s.orders[0].id;
      draw();
    }
  } else if (d.insee) {
    nIntake.seen = nIntake.seen.includes(d.insee) ? nIntake.seen.filter((x) => x !== d.insee) : [...nIntake.seen, d.insee];
    intake();
    $(`[data-key="is${d.insee}"]`)?.focus();
  } else if ("nofilter" in d) {
    filter = noFilter();
    draw();
    $("[data-q]").focus();
  } else if (d.restock) run("restock", { part: d.restock }, t("f_restock", { part: t("p_" + d.restock), n: 3 }));
  else if (d.rule) run("rule", { k: d.rule, on: !s.rules[d.rule].on });
  else if (d.step) run("rule", { k: d.rk, val: s.rules[d.rk].val + d.step * E.RULES[d.rk].step });
  else if (d.tick) {
    const from = s.now,
      m = +d.tick;
    run("tick", { min: m }, () => {
      const c = s.feed.filter((x) => x.at > from).length;
      return `${t("ticked", { n: `1 ${t(m === 60 ? "u_h" : "u_day")}` })}, ${c ? t("events", { n: c }) : t("nothing")}`;
    });
  } else if ("new" in d) {
    intake();
    dlg.intake.showModal();
  } else if (d.in) {
    nIntake[d.in] = d.v;
    if (d.in === "kind") nIntake.prob = Object.keys(E.PROBLEMS[d.v])[0];
    intake();
    $(`[data-key="i${d.in}${d.v}"]`)?.focus();
  } else if ("take" in d) {
    dlg.intake.close();
    if (view !== "board") go("board");
    colAt = 0;
    $("[data-board]").scrollTo({ left: 0, behavior: "instant" });
    const seen = nIntake.src === "shop" ? nIntake.seen : [];
    nIntake.seen = [];
    run("intake", { ...nIntake, seen, client: LIVE ? null : `c${s.orders.length + 1}` }, () => t("taken", { id: s.orders[0].id }));
  } else if ("undo" in d) {
    if (past.length) {
      s = past.pop();
      if (openId && !order(openId)) openId = null;
      save();
      render(true);
      toast(t("undone"));
    }
  } else if (d.f) {
    filter[d.f] = filter[d.f] === d.v ? "" : d.v;
    draw();
  } // второе нажатие снимает фильтр
  else if (d.drill) {
    const [f, v] = d.drill.split(":");
    filter = { ...noFilter(), [f]: v };
    go("list");
  } else if ("csv" in d) csv();
  else if ("lang" in d) {
    L = L ? 0 : 1;
    keepLang(L ? "kk" : "ru");
    draw();
  } else if ("reset" in d) {
    past.push(s);
    s = E.seed(today());
    tried.clear();
    filter = noFilter();
    save();
    go("board");
    toast(t("did_reset"), true);
    help.reset();
  }
});
document.addEventListener("input", (e) => {
  if ("q" in e.target.dataset) {
    filter.q = e.target.value;
    $("[data-rows]").innerHTML = rows();
  }
});
const home = () => document.body.append($("[data-toast]"));
dlg.card.addEventListener("close", () => {
  const id = openId;
  openId = null;
  home();
  draw();
  $(`[data-key="o${id}"], [data-key="l${id}"]`)?.focus({ preventScroll: true });
});
dlg.intake.addEventListener("close", home);
Object.values(dlg).forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  }),
);
function csv() {
  const q = (x) => `"${String(x).replace(/"/g, '""')}"`,
    l = [
      ["c_no", "c_dev", "c_client", "master", "c_stage", "c_sum"].map((k) => t(k)),
      ...found().map((o) => [o.id, `${t(o.kind)}: ${prob(o.prob)}`, name(o.client), o.master ? t(o.master) : "", t(o.stage), E.total(o)]),
    ];
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob(["﻿" + l.map((r) => r.map(q).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8" })),
    download: "qaita-demo.csv",
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ── перетаскивание мышью; на телефоне вместо него кнопка на ярлыке ──
let drag = null,
  dragged = false;
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest("[data-tag]");
  if (!el || e.button || e.pointerType === "touch" || e.target.closest(".go")) return;
  drag = { el, id: +el.dataset.tag, x: e.clientX, y: e.clientY, on: false };
});
document.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.on) {
    if (Math.hypot(dx, dy) < 7) return;
    drag.on = true;
    drag.el.classList.add("drag");
    document.body.classList.add("dragging");
    const n = E.nextStage(order(drag.id));
    $$("[data-col]").forEach((c) => c.classList.toggle("can", c.dataset.col === n));
  }
  drag.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-5, Math.min(5, dx / 40))}deg)`;
  const c = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.matches("[data-col]"));
  $$("[data-col]").forEach((x) => x.classList.toggle("over", x === c));
  drag.to = c?.dataset.col;
});
function drop(ok) {
  if (!drag) return;
  const { on, el, id, to } = drag;
  drag = null;
  if (!on) return;
  dragged = true;
  setTimeout(() => {
    dragged = false;
  });
  document.body.classList.remove("dragging");
  $$("[data-col]").forEach((c) => c.classList.remove("can", "over"));
  el.classList.remove("drag");
  if (!ok || !to || to === order(id).stage || !move(id, to)) el.style.transform = "";
}
document.addEventListener("pointerup", () => drop(true));
document.addEventListener("pointercancel", () => drop(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") drop(false);
});
document.addEventListener("dragstart", (e) => e.preventDefault());

const seen = (k) => () => {
  if (view !== k) go(k);
};
const box = demoBox();
const help = guide({
  box,
  host: $("[data-guide]"),
  lang: () => L,
  key: "qaita-guide",
  steps: [
    { t: T.y1, at: "[data-new]", go: seen("board"), done: () => tried.has(1), again: () => tried.clear() },
    { t: T.y2, at: "[data-col=diag] .go, [data-col=new] .go", go: seen("board"), done: () => tried.has(2) },
    { t: T.y3, at: "[data-col=approve] .go", go: seen("board"), done: () => tried.has(3) },
    { t: T.y4, at: '[data-tick="1440"]', go: () => box.open(), done: () => tried.has(4) },
    { t: T.y5, at: "nav [data-tab=report]", done: () => tried.has(5) },
  ],
});
tips();

// ── общая база с ботом: рисуем сразу, потом сверяемся с сервером ──
let waiting = 0,
  stale = false;
async function pull() {
  if (waiting || drag) {
    stale = true;
    return;
  }
  stale = false;
  try {
    const r = await fetch("/api/state");
    if (!r.ok) throw Error(r.status);
    const n = await r.json();
    if (waiting || drag) {
      stale = true;
      return;
    }
    s = n;
    if (openId && !order(openId)) openId = null;
    render(true);
  } catch {
    toast(t("live_off"), false, true);
  }
}
async function push(type, p) {
  waiting++;
  try {
    const r = await fetch("/api/act", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type, p }),
    });
    if (!r.ok && r.status !== 409) throw Error(r.status);
  } catch {
    toast(t("live_off"));
  }
  waiting--;
  pull();
}
if (LIVE) {
  s = E.empty(today());
  const ev = new EventSource("/api/events");
  ev.onmessage = pull;
  ev.onopen = pull;
  ev.onerror = () => toast(t("live_off"), false, true);
  document.addEventListener("pointerup", () => {
    if (stale) setTimeout(pull);
  });
} else s = restore();
route({
  get: () => ({ k: openId ? `o${openId}` : dlg.intake.open ? "new" : view, d: openId || dlg.intake.open ? 1 : 0, data: { view, openId } }),
  boot: (p) => {
    view = p.view;
  },
  set: (p) => {
    if (dlg.intake.open) dlg.intake.close();
    if (view !== p.view) {
      enter = true;
      fresh();
    }
    view = p.view;
    openId = p.openId && order(p.openId) ? p.openId : null;
    draw();
  },
});
draw();
document.body.classList.add("on"); // до первой отрисовки страница скрыта, чтобы ничего не прыгало
