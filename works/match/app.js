import * as M from "./engine.js";
import { sample } from "./sample.js";
import { readXlsx } from "./xlsx.js";
import { T } from "./text.js";
import { grow, live, flip, tips, guide, toaster, demoBox } from "../land/kit.js";
import { startLang, keepLang, route } from "../land/where.js";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MAX_MB = 5,
  MAX_ROWS = 2000,
  PAGE = 60;
let L = startLang() === "kk" ? 1 : 0,
  tab = "all",
  shown = PAGE,
  pick = null,
  opt = { days: 5, fee: 0 },
  src = {},
  accepted,
  split,
  links,
  result = [],
  err = "",
  minus = [],
  sweep = true,
  only = null,
  undo = null,
  used = new Set();
const t = (k, v = {}) => String(T[k]?.[L] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const money = (n) => {
  const a = Math.abs(n),
    w = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+$)/g, " "),
    c = a % 100;
  return `${n < 0 ? "−" : ""}${w}${c ? "," + String(c).padStart(2, "0") : ""} ₸`;
};
const date = (d) => {
  const x = new Date(d * 864e5),
    z = (n) => String(n).padStart(2, "0");
  return `${z(x.getUTCDate())}.${z(x.getUTCMonth() + 1)}`;
};
const keyOf = (m) => [...m.pays, ...m.orders].map((r) => r.key).join("+");

// ── данные ──
const FIELDS = { pay: ["date", "sum", "who", "note"], ord: ["id", "date", "sum", "who"] },
  NEED = ["date", "sum"];
function load(kind, all, name) {
  const rows = M.table(all);
  if (rows.length < 2) throw Error("e_empty");
  if (rows.length > MAX_ROWS + 1) throw Error("e_rows");
  src[kind] = { rows, name, map: M.guess(rows) };
}
function forget() {
  only = null;
  undo = null;
  accepted = new Set();
  split = new Set();
  links = [];
  pick = null;
  shown = PAGE;
}
function example() {
  const [a, b] = sample(L);
  load("pay", M.parseCsv(a), null);
  load("ord", M.parseCsv(b), null);
  forget();
  err = "";
  tab = "all";
  sweep = true;
}
const ready = (k) => src[k] && NEED.every((f) => src[k].map[f] !== undefined);
const recs = (k) => (ready(k) ? M.toRecords(src[k].rows, src[k].map, k) : { ok: [], bad: [], out: [] });
function compute() {
  const p = recs("pay"),
    o = recs("ord");
  src.bad = { pay: p.bad, ord: o.bad };
  if (!ready("pay") || !ready("ord")) {
    result = [];
    minus = [];
    return;
  }
  minus = p.out.map((r) => ({ ...r, ...M.minus(r, o.ok) }));
  links = links.filter(([a, b]) => p.ok.some((r) => r.key === a) && o.ok.some((r) => r.key === b));
  const lp = new Set(links.map((l) => l[0])),
    lo = new Set(links.map((l) => l[1]));
  const auto = M.reconcile(
    p.ok.filter((r) => !lp.has(r.key)),
    o.ok.filter((r) => !lo.has(r.key)),
    opt,
  ).flatMap((m) => {
    const k = keyOf(m);
    if (split.has(k))
      return [
        ...m.pays.map((r) => ({ state: "extra", why: "apart", join: k, pays: [r], orders: [], diff: r.sum })),
        ...m.orders.map((r) => ({ state: "missing", why: "apart", join: k, pays: [], orders: [r], diff: -r.sum })),
      ];
    return accepted.has(k) && m.state === "check" ? [{ ...m, state: "ok", you: true }] : [m];
  });
  const mine = links.map(([a, b]) => {
    const x = p.ok.find((r) => r.key === a),
      y = o.ok.find((r) => r.key === b);
    return { state: "ok", why: "hand", you: true, pays: [x], orders: [y], diff: x.sum - y.sum };
  });
  const rank = { check: 0, missing: 1, extra: 2, ok: 3 };
  result = [...mine, ...auto].sort(
    (a, b) => rank[a.state] - rank[b.state] || (a.orders[0] ?? a.pays[0]).date - (b.orders[0] ?? b.pays[0]).date,
  );
}

// ── экран ──
const slip = (r, kind) =>
  `<div class="slip ${kind}"><span class="who">${esc(r.who || "—")}</span><b>${money(r.sum)}</b><small>${kind === "ord" ? `№${esc(r.id)} · ` : ""}${date(r.date)}${r.note ? ` · ${esc(r.note)}` : ""}</small></div>`;
const gap = (m, side) => {
  // пустая сторона: место для ручной пары
  const r = side === "ord" ? m.pays[0] : m.orders[0],
    on = pick?.key === r.key;
  if (pick && pick.side !== side && !on) return `<div class="gap"></div>`;
  return `<button type="button" class="gap act" data-pick="${r.key}" data-side="${side === "ord" ? "pay" : "ord"}" aria-pressed="${on}" data-key="k${r.key}">${t(on ? "pick_cancel" : pick ? "pick_this" : side === "ord" ? "pick_order" : "pick_pay")}</button>`;
};
function row(m, i) {
  const k = keyOf(m),
    why = m.you && m.why !== "hand" ? t("w_you") : t("w_" + m.why),
    d = m.pays.length && m.orders.length && m.diff ? ` <em>${m.diff > 0 ? "+" : ""}${money(m.diff)}</em>` : "";
  const acts =
    m.state === "check"
      ? `${m.orders.length ? `<button type="button" data-yes="${k}" data-key="y${k}">${t("yes")}</button>` : ""}<button type="button" data-no="${k}" data-key="n${k}">${t(m.orders.length ? "no" : "apart")}</button>`
      : m.you
        ? `<button type="button" data-undo="${k}" data-key="u${k}">${t("undo")}</button>`
        : m.join
          ? `<button type="button" data-undo="${m.join}" data-key="u${k}">${t("join")}</button>`
          : "";
  const right = m.orders.length
    ? m.orders.map((r) => slip(r, "ord")).join("")
    : m.why === "double"
      ? `<p class="twin">${t("twin", { id: esc(m.ref ?? "") })}</p>`
      : gap(m, "ord");
  return `<li class="pair ${m.state}" data-k="${k}" style="--i:${Math.min(i, 14)}"><div class="half">${m.pays.length ? m.pays.map((r) => slip(r, "pay")).join("") : gap(m, "pay")}</div><div class="link"><p>${why}${d}</p>${acts ? `<div class="acts">${acts}</div>` : ""}</div><div class="half">${right}</div></li>`;
}
function sheet(k) {
  const f = src[k],
    bad = src.bad?.[k] ?? [],
    n = f ? f.rows.length - 1 : 0,
    lost = f && !ready(k);
  return `<h2>${t(k)}</h2><p class="file">${f ? `${f.name ? esc(f.name) : t("is_sample")}, ${t("rows", { n })}` : t("no_file")}</p><label class="btn"><input class="sr" type="file" accept=".xlsx,.csv,.txt,text/csv" data-file="${k}">${t("choose")}</label>
  ${f?.name ? `<details ${lost ? "open" : ""}><summary>${t("cols")}</summary><div class="cols">${FIELDS[k].map((c) => `<label>${t("c_" + c)}<select data-col="${c}" data-of="${k}" data-key="s${k}${c}"><option value="">—</option>${f.rows[0].map((h, i) => `<option value="${i}" ${f.map[c] === i ? "selected" : ""}>${esc(h || i + 1)}</option>`).join("")}</select></label>`).join("")}</div></details>` : ""}
  ${lost ? `<p class="bad">${t("e_cols")}</p>` : ""}${
    bad.length
      ? `<p class="bad">${t("skipped", {
          n: bad.length,
          l:
            bad
              .slice(0, 5)
              .map((b) => b.line)
              .join(", ") + (bad.length > 5 ? "…" : ""),
        })}</p>`
      : ""
  }`;
}
// оплаты и заказы по дням; в длинной выписке показываем последние 12 дат
function graph() {
  const d = new Map(),
    add = (l, k) =>
      l.forEach((r) => {
        const x = d.get(r.date) ?? { pay: 0, ord: 0 };
        x[k] += r.sum;
        d.set(r.date, x);
      });
  for (const m of result) {
    add(m.pays, "pay");
    add(m.orders, "ord");
  }
  const list = [...d].sort((a, b) => a[0] - b[0]).slice(-12),
    top = Math.max(1, ...list.flatMap(([, x]) => [x.pay, x.ord]));
  return list
    .map(([k, x]) => {
      const tip = `${date(k)}. ${t("pay")}: ${money(x.pay)}. ${t("ord")}: ${money(x.ord)}`;
      return `<button type="button" data-date="${k}" data-key="g${k}" aria-pressed="${only === k}" data-tip="${tip}" aria-label="${tip}"><span class="plot"><span>${grow(`p${k}`, "y", x.pay / top, "c2")}</span><span>${grow(`o${k}`, "y", x.ord / top, "c1")}</span></span><small>${date(k)}</small></button>`;
    })
    .join("");
}
const pop = toaster($("[data-toast]"), () => {
    undo = null;
  }),
  say = (text) => pop.show(text, { undo: undo ? t("undo") : "" });
function draw() {
  const move = flip($("[data-pairs]"), ".pair", "k"),
    key = document.activeElement?.dataset?.key;
  compute();
  document.documentElement.lang = L ? "kk" : "ru";
  document.title = t("title");
  $$("[data-t]").forEach((e) => {
    e.innerHTML = t(e.dataset.t);
  });
  $("[data-lang]").textContent = L ? "РУС" : "ҚАЗ";
  $("[data-lang]").setAttribute("aria-label", L ? "Тілді орысшаға ауыстыру" : "Переключить язык на казахский");
  $("[data-home]").href = L ? "../../kz/#contact" : "../../#contact";
  const open = $$("details[open]").map((e) => e.closest("[data-sheet]")?.dataset.sheet);
  $$("[data-sheet]").forEach((e) => {
    e.innerHTML = sheet(e.dataset.sheet);
    if (open.includes(e.dataset.sheet)) $("details", e)?.setAttribute("open", "");
  });
  $("[data-err]").textContent = err ? t(err, { mb: MAX_MB, n: MAX_ROWS }) : "";
  $("[data-sample]").hidden = !src.pay?.name && !src.ord?.name;
  $("[data-days]").textContent = t("d_val", { n: opt.days });
  $("[data-fee]").textContent = `${(opt.fee / 100).toFixed(2).replace(".", ",")} %`;
  $$("[data-set]").forEach((b) => {
    const [f, d] = b.dataset.set.split(":");
    b.disabled = f === "days" ? (d < 0 ? opt.days <= 0 : opt.days >= 30) : d < 0 ? opt.fee <= 0 : opt.fee >= 300;
    b.setAttribute("aria-label", t(d < 0 ? "less" : "more"));
  });
  const s = M.totals(result),
    sumO = s.ok.orders + s.check.orders + s.missing.orders,
    share = (x) => (sumO ? x / sumO : 0),
    v = { ok: s.ok.orders, check: s.check.orders, missing: s.missing.orders, extra: s.extra.pays };
  $("[data-bar]").innerHTML = ["ok", "check", "missing"]
    .map((k) => grow(`b${k}`, "w", Math.max(share(v[k]), v[k] ? 0.015 : 0), k))
    .join("");
  $("[data-keys]").innerHTML = ["ok", "check", "missing"]
    .map((k) => `<span><i class="${k}"></i>${t("g_" + k)} <b>${Math.round(share(v[k]) * 100)}%</b></span>`)
    .join("");
  $("[data-graph]").innerHTML = graph();
  $(".graph").hidden = !result.length;
  $("[data-only]").hidden = only === null;
  if (only !== null) $("[data-only]").textContent = `${t("only", { d: date(only) })} ×`;
  $("[data-total]").innerHTML = sumO ? t("total", { a: `<mark>${money(v.ok)}</mark>`, b: money(sumO) }) : "";
  $("[data-tabs]").innerHTML = ["all", "check", "missing", "extra", "ok"]
    .map(
      (k) =>
        `<button type="button" class="${k}" aria-pressed="${tab === k}" data-tab="${k}" data-key="t${k}"><span>${t("g_" + k)}</span><b>${k === "all" ? result.length : s[k].n}</b>${k === "all" ? "" : `<small>${money(v[k])}</small>`}</button>`,
    )
    .join("");
  const l = result.filter(
      (m) => (tab === "all" || m.state === tab) && (only === null || [...m.pays, ...m.orders].some((r) => r.date === only)),
    ),
    box = $("[data-pairs]");
  box.classList.toggle("sweep", sweep);
  sweep = false;
  box.innerHTML =
    l.slice(0, shown).map(row).join("") ||
    `<li class="none">${t(only !== null ? "d_empty" : result.length ? "g_none" : "no_data")}${only !== null ? ` <button type="button" class="btn" data-date="" data-key="dr">${t("d_reset")}</button>` : ""}</li>`;
  $("[data-out]").hidden = !minus.length;
  $("[data-out]").innerHTML = minus.length
    ? `<h2>${t("out_h", { n: minus.length })} <b>${money(minus.reduce((a, r) => a + r.sum, 0))}</b></h2><p>${t("out_p")}</p><ul>${minus.map((r) => `<li><div><b>${esc(r.who || "—")}</b><small>${date(r.date)} · ${r.ref ? t("o_ref", { id: esc(r.ref) }) : t("o_" + r.why)}</small></div><b>${money(r.sum)}</b></li>`).join("")}</ul>`
    : "";
  $("[data-more]").hidden = l.length <= shown;
  $("[data-save]").disabled = !result.length;
  $("[data-work]").classList.toggle("picking", !!pick);
  $("[data-hint]").textContent = pick ? t(pick.side === "pay" ? "hint_order" : "hint_pay") : "";
  live();
  move();
  help.update();
  if (key) $(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}
async function read(kind, f) {
  if (!f) return;
  err = "";
  try {
    if (f.size > MAX_MB * 1048576) throw Error("e_size");
    if (/\.(xls|pdf|ods|numbers)$/i.test(f.name)) throw Error("e_xls");
    if (!/\.(xlsx|csv|txt|tsv)$/i.test(f.name)) throw Error("e_type");
    const buf = await f.arrayBuffer(),
      rows = /\.xlsx$/i.test(f.name) ? await readXlsx(buf) : M.parseCsv(M.decode(buf)),
      before = src[kind];
    load(kind, rows, f.name);
    // чужой файл с примером не смешиваем
    const other = kind === "pay" ? "ord" : "pay";
    if (src[other] && !src[other].name && !before?.name) delete src[other];
    forget();
    tab = "all";
    sweep = true;
  } catch (e) {
    err = T[e.message] ? e.message : "e_read";
  }
  draw();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) {
    if (pick && !e.target.closest("[data-pairs], .tabs, .mode, input, select, label")) {
      pick = null;
      tab = "all";
      draw();
    }
    return;
  }
  const d = b.dataset,
    was = { accepted: new Set(accepted), split: new Set(split), links: [...links] };
  let text = "";
  if (d.tab) {
    tab = d.tab;
    shown = PAGE;
  } else if (d.yes) {
    accepted.add(d.yes);
    used.add(1);
    text = "did_yes";
  } else if (d.no) {
    split.add(d.no);
    used.add(1);
    text = "did_no";
  } else if ("date" in d) {
    only = d.date === "" || only === +d.date ? null : +d.date;
    used.add(3);
  } else if ("back" in d) {
    if (undo) ({ accepted, split, links } = undo);
    pop.hide();
  } else if (d.undo) {
    accepted.delete(d.undo);
    split.delete(d.undo);
    links = links.filter((l) => l.join("+") !== d.undo);
  } else if (d.pick) {
    only = null;
    pop.hide();
    if (!pick) {
      pick = { key: d.pick, side: d.side };
      tab = pick.side === "pay" ? "missing" : "extra";
    } else if (pick.key === d.pick) {
      pick = null;
      tab = "all";
    } else {
      links.push(pick.side === "pay" ? [pick.key, d.pick] : [d.pick, pick.key]);
      pick = null;
      tab = "all";
      used.add(2);
      text = "did_link";
    }
  } else if (d.set) {
    const [f, n] = d.set.split(":");
    opt = { ...opt, [f]: Math.min(f === "days" ? 30 : 300, Math.max(0, opt[f] + +n)) };
  } else if ("more" in d) shown += PAGE;
  else if ("sample" in d) example();
  else if ("save" in d) {
    save();
    used.add(4);
    const n = M.totals(result).check.n;
    undo = null;
    say(t(n ? "saved_rest" : "saved", { n }));
    return help.update();
  } else if ("lang" in d) {
    L = L ? 0 : 1;
    keepLang(L ? "kk" : "ru");
    if (!src.pay?.name && !src.ord?.name) {
      const [a, o] = sample(L);
      load("pay", M.parseCsv(a), null);
      load("ord", M.parseCsv(o), null);
    }
  } else if ("cancel" in d) {
    pick = null;
    tab = "all";
  } else return;
  draw();
  if (text) {
    undo = was;
    say(`${t(text)}. ${t("rest", { n: M.totals(result).check.n })}`);
  }
});
document.addEventListener("change", (e) => {
  const d = e.target.dataset;
  if (d.file) read(d.file, e.target.files[0]);
  else if (d.col) {
    const m = src[d.of].map;
    if (e.target.value === "") delete m[d.col];
    else m[d.col] = +e.target.value;
    forget();
    draw();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && pick) {
    pick = null;
    tab = "all";
    draw();
  }
});
$$("[data-sheet]").forEach((el) => {
  for (const n of ["dragover", "dragleave", "drop"])
    el.addEventListener(n, (e) => {
      e.preventDefault();
      el.classList.toggle("over", n === "dragover");
      if (n === "drop") read(el.dataset.sheet, e.dataTransfer.files[0]);
    });
});
for (const n of ["dragover", "drop"]) addEventListener(n, (e) => e.preventDefault()); // мимо листа — браузер не откроет файл вместо страницы
function save() {
  const j = (l, f) => l.map(f).join(" + "),
    rows = [
      ["x_state", "x_why", "x_pd", "x_pw", "x_ps", "x_on", "x_ow", "x_os", "x_diff"].map((k) => t(k)),
      ...result.map((m) => [
        t("g_" + m.state),
        m.you && m.why !== "hand" ? t("w_you") : t("w_" + m.why),
        j(m.pays, (r) => date(r.date)),
        j(m.pays, (r) => r.who),
        m.pays.length ? (m.pays.reduce((a, r) => a + r.sum, 0) / 100).toFixed(2).replace(".", ",") : "",
        j(m.orders, (r) => r.id),
        j(m.orders, (r) => r.who),
        m.orders.length ? (m.orders.reduce((a, r) => a + r.sum, 0) / 100).toFixed(2).replace(".", ",") : "",
        (m.diff / 100).toFixed(2).replace(".", ","),
      ]),
      ...minus.map((r) => [
        t("o_" + r.why),
        r.ref ? t("o_ref", { id: r.ref }) : t("o_" + r.why),
        date(r.date),
        r.who,
        (r.sum / 100).toFixed(2).replace(".", ","),
        r.ref ?? "",
        "",
        "",
        "",
      ]),
    ];
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([M.toCsv(rows)], { type: "text/csv;charset=utf-8" })),
    download: "sverka.csv",
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const back = () => {
  if (tab !== "all" || only !== null || pick) {
    tab = "all";
    only = null;
    pick = null;
    draw();
  }
};
const box = demoBox();
const help = guide({
  box,
  host: $("[data-guide]"),
  lang: () => L,
  key: "tiyn-guide",
  steps: [
    { t: T.y1, at: ".pair.check [data-yes]", go: back, done: () => used.has(1), again: () => used.clear() },
    { t: T.y2, at: ".pair.extra [data-pick]", go: back, done: () => used.has(2) },
    { t: T.y3, at: "[data-graph] button", go: back, done: () => used.has(3) },
    { t: T.y4, at: "[data-save]", done: () => used.has(4) },
  ],
});
tips();
example();
route({
  get: () => ({ k: pick ? "pick" : tab, d: pick ? 1 : 0, data: { tab, pick } }),
  boot: (p) => {
    tab = p.pick ? "all" : p.tab;
  },
  set: (p) => {
    tab = p.pick ? "all" : p.tab;
    pick = null;
    only = null;
    shown = PAGE;
    draw();
  },
});
draw();
document.body.classList.add("on"); // до первой отрисовки страница скрыта, чтобы ничего не прыгало
