// Сверка оплат с заказами. Чистая логика: без экрана и без сети, файлы не покидают браузер.
// payment: {id, date, sum, who, note}; order: {id, date, sum, who}. Деньги — целые тиыны, даты — номер дня.

// ── чтение таблиц ──
export function decode(buf) {
  // Excel на русском часто сохраняет CSV в windows-1251
  const b = new Uint8Array(buf);
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b).replace(/^﻿/, "");
  } catch {
    return new TextDecoder("windows-1251").decode(b);
  }
}
export function parseCsv(text) {
  const first = text.split(/\r?\n/).find((l) => l.trim()) ?? "",
    sep = [";", "\t", ","].map((c) => [c, splitRow(first, c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  let row = [],
    cell = "",
    q = false,
    ln = 1,
    at = 1;
  const end = () => {
    row.push(cell.trim());
    row.line = at;
    rows.push(row);
    row = [];
    cell = "";
    at = ln;
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\n") ln++;
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else q = false;
      } else cell += c;
    } else if (c === '"' && !cell.trim()) {
      q = true;
      cell = "";
    } else if (c === sep) {
      row.push(cell.trim());
      cell = "";
    } else if (c === "\n") end();
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) end();
  return rows.filter((r) => r.some(Boolean));
}
const splitRow = (l, sep) => {
  let q = false,
    n = [""];
  for (const c of l) {
    if (c === '"') q = !q;
    else if (c === sep && !q) n.push("");
    else n[n.length - 1] += c;
  }
  return n;
};
export function parseSum(x) {
  // «12 500,00 ₸», «12,500.00», «-300»
  let v = String(x ?? "")
    .replace(/[\s  ']/g, "")
    .replace(/(₸|тг\.?|тенге|kzt)$/i, "")
    .replace(/^\+/, "")
    .replace(/^−/, "-");
  if (!/^-?\d[\d.,]*$/.test(v)) return null;
  const d = Math.max(v.lastIndexOf(","), v.lastIndexOf(".")),
    same = d >= 0 && (v.match(new RegExp(`\\${v[d]}`, "g")) || []).length > 1;
  if (d >= 0 && !same && v.length - d - 1 !== 3) v = v.slice(0, d).replace(/[.,]/g, "") + "." + v.slice(d + 1);
  else v = v.replace(/[.,]/g, "");
  const n = Math.round(+v * 100);
  return Number.isSafeInteger(n) ? n : null;
}
export function parseDate(x) {
  const v = String(x ?? "").trim(),
    m = v.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4}|\d{2})(?!\d)/),
    i = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const [y, mo, d] = i ? [+i[1], +i[2], +i[3]] : m ? [+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[2], +m[1]] : [];
  if (!y) return null;
  const t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCMonth() === mo - 1 && t.getUTCDate() === d ? t / 864e5 : null;
}
const HEAD = {
  date: /дата|күн|date/i,
  sum: /сумм|сома|приход|кредит|зачислен|оплат|amount|total/i,
  who: /клиент|плательщик|отправитель|контрагент|имя|фио|төлеуші|name|client|payer/i,
  note: /назначен|коммент|описан|примеч|мақсат|note|comment/i,
  id: /номер|№|заказ|код|чек|нөмір|^id$|number/i,
};
export function table(rows) {
  // у выписок над таблицей бывает шапка: ищем строку, похожую на заголовок
  let best = 0,
    score = 1;
  rows.slice(0, 40).forEach((r, i) => {
    const n = Object.values(HEAD).filter((re) => r.some((c) => c.length < 40 && re.test(c))).length;
    if (n > score && r.filter(Boolean).length > 1) {
      best = i;
      score = n;
    }
  });
  return best ? rows.slice(best) : rows;
}
export function guess(rows) {
  // какой столбец что значит: сначала по заголовку, потом по содержимому
  const head = rows[0] ?? [],
    body = rows.slice(1, 60),
    map = {},
    used = new Set(),
    take = (k, i) => {
      if (i >= 0 && map[k] === undefined) {
        map[k] = i;
        used.add(i);
      }
    };
  for (const k of ["date", "sum", "who", "note", "id"])
    take(
      k,
      head.findIndex((h, i) => !used.has(i) && HEAD[k].test(h)),
    );
  const share = (i, f) => (body.length ? body.filter((r) => f(r[i])).length / body.length : 0),
    free = (f) => head.findIndex((_, i) => !used.has(i) && share(i, f) > 0.7);
  take(
    "date",
    free((x) => parseDate(x) !== null),
  );
  take(
    "sum",
    free((x) => parseDate(x) === null && parseSum(x) !== null),
  );
  take(
    "who",
    free((x) => /[a-zа-яёәғқңөұүһі]{3}/i.test(x ?? "")),
  );
  return map;
}
export function toRecords(rows, map, kind) {
  const ok = [],
    bad = [],
    out = [];
  rows.slice(1).forEach((r, i) => {
    const sum = parseSum(r[map.sum]),
      date = parseDate(r[map.date]),
      line = r.line ?? i + 2;
    if (sum === null || date === null) {
      bad.push({ line, why: sum === null ? "sum" : "date" });
      return;
    }
    if (!sum || (sum < 0 && kind !== "pay")) {
      bad.push({ line, why: "minus" });
      return;
    }
    (sum < 0 ? out : ok).push({
      // возвраты и комиссии банка идут в выписке отдельными строками: в пары они не годятся, но терять их нельзя
      id: r[map.id] || (kind === "pay" ? `П${line}` : `З${line}`),
      date,
      sum,
      who: r[map.who] ?? "",
      note: r[map.note] ?? "",
      key: `${kind}${line}`,
    });
  });
  return { ok, bad, out };
}

// ── похожесть имён: «AIGERIM T.» и «Айгерим Тулеева» ──
const LAT = {
  shch: "щ",
  sch: "щ",
  zh: "ж",
  kh: "х",
  ts: "ц",
  ch: "ч",
  sh: "ш",
  yu: "ю",
  ya: "я",
  yo: "е",
  ye: "е",
  iy: "и",
  a: "а",
  b: "б",
  c: "к",
  d: "д",
  e: "е",
  f: "ф",
  g: "г",
  h: "х",
  i: "и",
  j: "ж",
  k: "к",
  l: "л",
  m: "м",
  n: "н",
  o: "о",
  p: "п",
  q: "к",
  r: "р",
  s: "с",
  t: "т",
  u: "у",
  v: "в",
  w: "в",
  x: "кс",
  y: "и",
  z: "з",
};
const KZ = { ә: "а", ғ: "г", қ: "к", ң: "н", ө: "о", ұ: "у", ү: "у", һ: "х", і: "и", ё: "е", й: "и", ы: "и", э: "е", ъ: "", ь: "" };
export const norm = (x) =>
  String(x)
    .toLowerCase()
    .replace(/shch|sch|zh|kh|ts|ch|sh|yu|ya|yo|ye|iy|[a-z]/g, (c) => LAT[c])
    .replace(/[әғқңөұүһіёйыэъь]/g, (c) => KZ[c])
    .replace(/(?:^|\s)(?:ип|тоо|ао|жк|жшс)(?=\s|$)/g, " ")
    .replace(/[^а-я\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
function lev(a, b) {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const n = [i];
    for (let j = 1; j <= b.length; j++) n[j] = Math.min(p[j] + 1, n[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = n;
  }
  return p[b.length];
}
export function alike(a, b) {
  // 0…1
  let x = norm(a),
    y = norm(b);
  if (!x.length || !y.length) return 0;
  if (x.length > y.length) [x, y] = [y, x];
  const left = [...y];
  let sum = 0,
    full = 0;
  for (const w of x) {
    let best = 0,
      at = -1;
    left.forEach((v, i) => {
      const s = w.length === 1 || v.length === 1 ? (w[0] === v[0] ? 0.9 : 0) : 1 - lev(w, v) / Math.max(w.length, v.length);
      if (s > best) {
        best = s;
        at = i;
      }
    });
    if (at >= 0) {
      if (w.length > 1 && left[at].length > 1 && best >= 0.7) full++;
      left.splice(at, 1);
    }
    sum += best;
  }
  return full ? sum / x.length : 0; // одних инициалов мало
}

// ── сверка ──
// минус в выписке: комиссия банка или возврат; если в назначении есть номер заказа, говорим какого
export const minus = (r, orders) =>
  /комисс|commission|fee/i.test(`${r.who} ${r.note}`) ? { why: "bank" } : { why: "refund", ref: orders.find((o) => mentions(r, o))?.id };
export const DEFAULT = { days: 5, fee: 0 }; // fee — комиссия банка в сотых процента: 95 = 0,95 %
const mentions = (p, o) => {
  const id = String(o.id).trim().toLowerCase(),
    digits = id.replace(/\D/g, "");
  if (!id) return false;
  const note = p.note.toLowerCase();
  if (/\D/.test(id) && note.includes(id)) return true;
  return digits.length >= 3 && new RegExp(`(?<![\\d.,])${digits}(?![\\d]|[.,]\\d)`).test(note);
};
export function reconcile(pays, orders, opt = {}) {
  const { days, fee } = { ...DEFAULT, ...opt },
    P = new Set(pays),
    O = new Set(orders),
    out = [];
  const net = (s) => Math.round(s * (1 - fee / 10000)),
    eq = (p, s) => p === s || (fee > 0 && Math.abs(p - net(s)) <= 100),
    near = (p, o) => p.date - o.date >= -1 && p.date - o.date <= days;
  const put = (state, why, ps, os) => {
    out.push({ state, why, pays: ps, orders: os, diff: ps.reduce((a, p) => a + p.sum, 0) - os.reduce((a, o) => a + o.sum, 0) });
    ps.forEach((p) => P.delete(p));
    os.forEach((o) => O.delete(o));
  };
  // 1. в назначении указан номер заказа
  for (const p of pays) {
    const l = [...O].filter((o) => mentions(p, o));
    if (l.length === 1 && eq(p.sum, l[0].sum)) put("ok", p.sum === l[0].sum ? "number" : "fee", [p], l);
    else if (
      l.length > 1 &&
      eq(
        p.sum,
        l.reduce((a, o) => a + o.sum, 0),
      )
    )
      put("ok", "numbers", [p], l);
  }
  // 2. сумма и имя; берём, только если пара единственная с обеих сторон
  const pairs = (f) => {
    const c = [];
    for (const p of P) for (const o of O) if (f(p, o)) c.push([p, o]);
    return c.filter(([p, o]) => c.filter((x) => x[0] === p).length === 1 && c.filter((x) => x[1] === o).length === 1);
  };
  const clash = (p) => [...O].some((o) => mentions(p, o) && !eq(p.sum, o.sum)); // номер указан, но сумма другая — не подбираем чужой заказ
  for (const [p, o] of pairs((p, o) => eq(p.sum, o.sum) && near(p, o) && alike(p.who, o.who) >= 0.72 && !clash(p)))
    put("ok", p.sum === o.sum ? "name" : "fee", [p], [o]);
  // 3. номер указан, сумма не та; доплата вторым платежом собирается здесь же
  for (const o of [...O]) {
    const l = [...P].filter((p) => mentions(p, o));
    if (!l.length) continue;
    const s = l.reduce((a, p) => a + p.sum, 0);
    put(
      eq(s, o.sum) ? "ok" : "check",
      eq(s, o.sum) ? "parts" : s < o.sum ? "under" : l.length > 1 && l.some((p) => eq(p.sum, o.sum)) ? "double" : "over",
      l,
      [o],
    );
  }
  // 4. повтор: заказ с этим номером уже закрыт или такой же платёж того же человека уже засчитан
  for (const p of [...P]) {
    const twin =
      out.find((m) => m.orders.length === 1 && mentions(p, m.orders[0])) ??
      ([...O].some((o) => eq(p.sum, o.sum) && alike(p.who, o.who) >= 0.72)
        ? null
        : out.find(
            (m) =>
              m.orders.length &&
              m.pays.length === 1 &&
              m.pays[0].sum === p.sum &&
              Math.abs(m.pays[0].date - p.date) <= 1 &&
              alike(m.pays[0].who, p.who) >= 0.9,
          ));
    if (twin) {
      put("check", "double", [p], []);
      out.at(-1).ref = twin.orders[0].id;
    }
  }
  // 5. один платёж за два-три заказа и один заказ двумя платежами
  for (const p of [...P]) {
    const l = [...O].filter((o) => near(p, o) && alike(p.who, o.who) >= 0.72).slice(0, 12),
      hit = sets(l, (g) =>
        eq(
          p.sum,
          g.reduce((a, o) => a + o.sum, 0),
        ),
      );
    if (hit.length === 1) put("check", "several", [p], hit[0]);
  }
  for (const o of [...O]) {
    const l = [...P].filter((p) => near(p, o) && alike(p.who, o.who) >= 0.72).slice(0, 12),
      hit = sets(l, (g) =>
        eq(
          g.reduce((a, p) => a + p.sum, 0),
          o.sum,
        ),
      );
    if (hit.length === 1) put("check", "parts", hit[0], [o]);
  }
  // банк перечислил продажи за день одной суммой
  for (const p of [...P])
    for (const d of [p.date, p.date - 1]) {
      const l = [...O].filter((o) => o.date === d);
      if (
        P.has(p) &&
        l.length > 1 &&
        eq(
          p.sum,
          l.reduce((a, o) => a + o.sum, 0),
        )
      )
        put("check", "day", [p], l);
    }
  // 6. имя другое, но сумма и дата подходят ровно одному заказу
  for (const [p, o] of pairs((p, o) => eq(p.sum, o.sum) && near(p, o))) put("check", "sum", [p], [o]);
  const twins = (x, set) => [...set].some((y) => eq(x.sum, y.sum) && near(x, y));
  for (const p of [...P]) put("extra", twins(p, O) ? "many" : "unknown", [p], []);
  for (const o of [...O]) put("missing", "unpaid", [], [o]);
  return out;
}
function sets(l, ok) {
  const r = [];
  for (let i = 0; i < l.length; i++)
    for (let j = i + 1; j < l.length; j++) {
      if (ok([l[i], l[j]])) r.push([l[i], l[j]]);
      for (let k = j + 1; k < l.length; k++) if (ok([l[i], l[j], l[k]])) r.push([l[i], l[j], l[k]]);
    }
  return r;
}
export function totals(m) {
  const s = (l, k) => l.reduce((a, x) => a + x[k].reduce((b, r) => b + r.sum, 0), 0),
    by = (k) => m.filter((x) => x.state === k);
  return Object.fromEntries(
    ["ok", "check", "missing", "extra"].map((k) => [k, { n: by(k).length, pays: s(by(k), "pays"), orders: s(by(k), "orders") }]),
  );
}
// защита от формул: ячейка, начинающаяся с = + - @, в Excel может выполниться
export const toCsv = (rows) =>
  "﻿" +
  rows
    .map((r) =>
      r
        .map((c) => {
          const v = String(c ?? "");
          return `"${(/^[=+\-@\t\r]/.test(v) && !/^-?\d+([.,]\d+)?$/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
        })
        .join(";"),
    )
    .join("\r\n");
