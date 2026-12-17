// Чтение первого листа .xlsx без библиотек. Внутри .xlsx — zip с XML; распаковывает сам браузер (DecompressionStream).
const MAX = 40 * 1048576; // защита от «архивной бомбы»: столько распакованных данных максимум
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const text = (x) =>
  x.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (m, h, d, n) => {
    const c = h ? parseInt(h, 16) : d ? +d : 0;
    return c ? (c <= 0x10ffff ? String.fromCodePoint(c) : "") : (ENT[n] ?? m);
  });
const attr = (tag, k) => {
  const m = tag.match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`));
  return m ? text(m[1]) : null;
};
const runs = (x) =>
  [...x.replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, "").matchAll(/<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g)]
    .map((m) => text(m[1]))
    .join("");

function entries(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength),
    out = new Map();
  let e = b.length - 22;
  const stop = Math.max(0, e - 65535);
  while (e >= stop && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < stop || e < 0) throw Error("e_read");
  let p = v.getUint32(e + 16, true);
  for (let n = v.getUint16(e + 10, true); n > 0; n--) {
    if (v.getUint32(p, true) !== 0x02014b50) throw Error("e_read");
    const len = v.getUint16(p + 28, true),
      name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + len));
    if (v.getUint16(p + 8, true) & 1) throw Error("e_lock");
    out.set(name.replace(/^\//, ""), { how: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true) });
    p += 46 + len + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  return { v, out };
}
export async function readXlsx(buf) {
  // → строки таблицы, как у parseCsv
  const b = new Uint8Array(buf);
  if (b[0] === 0xd0 && b[1] === 0xcf) throw Error("e_lock"); // старый .xls или файл с паролем
  if (b[0] !== 0x50 || b[1] !== 0x4b) throw Error("e_read");
  const { v, out } = entries(b);
  let total = 0;
  const open = async (name) => {
    const f = out.get(name);
    if (!f) return null;
    const from = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true),
      raw = b.subarray(from, from + f.size),
      parts = [];
    if (f.how === 0) {
      total += raw.length;
      if (total > MAX) throw Error("e_size");
      return new TextDecoder().decode(raw);
    }
    if (f.how !== 8) throw Error("e_read");
    const r = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
    for (;;) {
      const { done, value } = await r.read();
      if (done) break;
      total += value.length;
      if (total > MAX) {
        r.cancel();
        throw Error("e_size");
      }
      parts.push(value);
    }
    return new TextDecoder().decode(await new Blob(parts).arrayBuffer());
  };
  const book = await open("xl/workbook.xml");
  if (!book) throw Error("e_read");
  // первый видимый лист
  const sheets = [...book.matchAll(/<(?:\w+:)?sheet\s[^>]*>/g)].map((m) => m[0]),
    tag = sheets.find((s) => !/state="(?:hidden|veryHidden)"/.test(s)) ?? sheets[0],
    rid = tag && attr(tag, "r:id"),
    rels = (await open("xl/_rels/workbook.xml.rels")) ?? "";
  const rel = [...rels.matchAll(/<(?:\w+:)?Relationship\s[^>]*>/g)].map((m) => m[0]).find((r) => attr(r, "Id") === rid),
    target = rel ? attr(rel, "Target") : "worksheets/sheet1.xml";
  const xml = await open(target.startsWith("/") ? target.slice(1) : `xl/${target.replace(/^\.\//, "")}`);
  if (!xml) throw Error("e_read");
  const strings = [
    ...((await open("xl/sharedStrings.xml")) ?? "").matchAll(/<(?:\w+:)?si(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?si>|<(?:\w+:)?si\s*\/>/g),
  ].map((m) => runs(m[1] ?? ""));
  // дата в Excel — это число; что это дата, знает только стиль ячейки
  const styles = (await open("xl/styles.xml")) ?? "",
    custom = new Map(
      [...styles.matchAll(/<(?:\w+:)?numFmt\s[^>]*>/g)].map((m) => [attr(m[0], "numFmtId"), attr(m[0], "formatCode") ?? ""]),
    );
  const isDate = (id) =>
      (+id >= 14 && +id <= 17) || +id === 22 || /[yг]|d{1,4}.*m|m.*d/i.test((custom.get(id) ?? "").replace(/\[[^\]]*\]|"[^"]*"|\\./g, "")),
    dates = [...(styles.match(/<(?:\w+:)?cellXfs[\s\S]*?<\/(?:\w+:)?cellXfs>/) ?? [""])[0].matchAll(/<(?:\w+:)?xf\s[^>]*>/g)].map((m) =>
      isDate(attr(m[0], "numFmtId") ?? "0"),
    );
  const base = /date1904="(?:1|true)"/.test(book) ? 24107 : 25569,
    day = (n) => {
      const d = new Date(Math.floor(n - base) * 864e5),
        z = (x) => String(x).padStart(2, "0");
      return `${z(d.getUTCDate())}.${z(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
    };
  const rows = [];
  for (const r of xml.matchAll(/<(?:\w+:)?row(\s[^>]*?)?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g)) {
    // пустая строка записана как <row/>
    const row = [];
    let i = -1;
    for (const c of (r[2] ?? "").matchAll(/<(?:\w+:)?c(\s[^>]*?)?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g)) {
      const a = c[1] ?? "",
        ref = attr(a, "r"),
        type = attr(a, "t"),
        body = c[2] ?? "",
        raw = (body.match(/<(?:\w+:)?v(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?v>/) ?? [])[1];
      i = ref ? [...ref.replace(/\d+$/, "")].reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1 : i + 1;
      if (i > 200) break;
      let x = "";
      if (type === "inlineStr") x = runs(body);
      else if (raw !== undefined) {
        if (type === "s") x = strings[+raw] ?? "";
        else if (type === "str" || type === "e") x = type === "e" ? "" : text(raw);
        else if (type === "d") x = raw.slice(0, 10);
        else if (type === "b") x = raw;
        else x = dates[+(attr(a, "s") ?? 0)] && +raw > 0 ? day(+raw) : String(+(+raw).toFixed(4));
      }
      row[i] = x.trim();
    }
    for (let k = 0; k < row.length; k++) row[k] ??= "";
    if (row.some(Boolean)) rows.push(Object.assign(row, { line: +(attr(r[1] ?? "", "r") ?? rows.length + 1) }));
  }
  return rows;
}
