// Движок сервисного центра: заявки, правила, склад, время. Без экрана и без сети.
// Один и тот же файл работает в демо-CRM (браузер) и в Telegram-боте (bots/service-bot, Node).
// Время — минуты «местных» часов: Date.UTC(...) / 60000. Тексты хранятся ключами, перевод — на экране.
export const STAGES = ["new", "diag", "approve", "work", "ready", "done"];
export const PARTS = {
  screen: { price: 28000, cost: 19000, min: 2 },
  bat_p: { price: 11000, cost: 6500, min: 2 },
  usb: { price: 4000, cost: 1800, min: 2 },
  ssd: { price: 24000, cost: 17500, min: 1 },
  kbd: { price: 14000, cost: 9000, min: 1 },
  bat_v: { price: 18000, cost: 12000, min: 1 },
};
export const PROBLEMS = {
  phone: { screen: { work: 9000, part: "screen" }, battery: { work: 5000, part: "bat_p" }, charge: { work: 7000, part: "usb" } },
  laptop: { slow: { work: 8000, part: "ssd" }, keys: { work: 9000, part: "kbd" }, hot: { work: 12000 } },
  vacuum: { power: { work: 6000, part: "bat_v" }, noise: { work: 10000 } },
};
export const MASTERS = { arman: ["phone"], liza: ["phone", "laptop"], bekzat: ["laptop", "vacuum"] };
export const DIAG_FEE = 3000,
  LOT = 3,
  WARRANTY = 30; // плата за диагностику; сколько деталей заказываем; гарантия на ремонт, дней
export const SEEN = ["scratch", "crack", "wet", "charger"]; // что отмечают при приёме, чтобы не спорить при выдаче
// on — включено; val — порог; step/min/max — чем управляет владелец
export const RULES = {
  assign: { on: true },
  slow: { on: true, val: 15, step: 5, min: 5, max: 60, unit: "m" },
  price: { on: true },
  silence: { on: true, val: 4, step: 1, min: 1, max: 12, unit: "h" },
  call: { on: true, val: 24, step: 6, min: 12, max: 72, unit: "h" },
  ready: { on: true },
  pickup: { on: true, val: 3, step: 1, min: 1, max: 14, unit: "d" },
  stock: { on: true },
  quiet: { on: true },
};
const UNIT = { m: 1, h: 60, d: 1440 },
  OPEN = 9,
  CLOSE = 21;
const hour = (m) => Math.floor((((m % 1440) + 1440) % 1440) / 60);

export function empty(now) {
  return {
    v: 1,
    now,
    seq: 100,
    tseq: 0,
    orders: [],
    tasks: [],
    coming: {},
    outbox: [],
    feed: [],
    stock: Object.fromEntries(Object.keys(PARTS).map((k) => [k, 3])),
    rules: Object.fromEntries(Object.entries(RULES).map(([k, r]) => [k, { on: r.on, val: r.val ?? null }])),
  };
}
export const lines = (o) => {
  if (o.refused) return [{ k: "fee", sum: DIAG_FEE }];
  if (o.war) return [{ k: "war", sum: 0 }];
  const p = PROBLEMS[o.kind][o.prob];
  return [{ k: "work", sum: o.work ?? p.work }, ...(p.part ? [{ k: "part", part: p.part, sum: PARTS[p.part].price }] : [])];
};
export const total = (o) => lines(o).reduce((a, l) => a + l.sum, 0);
export const margin = (o) => total(o) - (o.partUsed ? PARTS[PROBLEMS[o.kind][o.prob].part].cost : 0);
export const active = (s) => s.orders.filter((o) => o.stage !== "done");
export const load = (s, m) => active(s).filter((o) => o.master === m && o.stage !== "ready").length;
export const nextStage = (o) =>
  o.war && o.stage === "diag"
    ? "work" // по гарантии цену не согласуют
    : (STAGES[STAGES.indexOf(o.stage) + 1] ?? null);
// почему карточку нельзя передвинуть; null — можно
export function block(s, o, to) {
  if (to === o.stage) return "same";
  if (to !== nextStage(o)) return "order";
  if (to === "diag" && !o.master) return "master";
  if (to === "work" && !o.agreed) return "answer";
  if (to === "work") {
    const p = PROBLEMS[o.kind][o.prob].part;
    if (p && !o.partUsed && !s.stock[p]) return "part";
  }
  return null;
}
export function overdue(s, o) {
  const age = s.now - o.stageAt,
    r = s.rules;
  if (o.stage === "new") return r.slow.on && age >= (r.slow.val ?? 15);
  if (o.stage === "approve") return r.call.on && !o.agreed && age >= r.call.val * 60;
  if (o.stage === "ready") return r.pickup.on && age >= r.pickup.val * 1440;
  return false;
}

const log = (s, o, k, v = {}, auto = false) => {
  const e = { at: s.now, id: o?.id ?? null, k, v, auto };
  s.feed.unshift(e);
  s.feed.length = Math.min(s.feed.length, 80);
  if (o) o.log.unshift(e);
};
const task = (s, k, o, v = {}) => {
  if (k === "buy" && s.coming[v.part]) return;
  /* уже едет */ const key = `${k}:${o?.id ?? ""}:${v.part ?? ""}`;
  if (s.tasks.some((t) => t.key === key && !t.done)) return;
  s.tasks.unshift({ id: ++s.tseq, key, k, order: o?.id ?? null, v, at: s.now, done: false });
  log(s, o, "task_" + k, v, true);
};
const closeTasks = (s, f) =>
  s.tasks.forEach((t) => {
    if (!t.done && f(t)) t.done = true;
  });
// ночью клиенту не пишем: сообщение ждёт 09:00
function say(s, o, k, v = {}, auto = true) {
  const m = { at: s.now, from: "shop", k, v, auto };
  if (auto && s.rules.quiet.on && (hour(s.now) < OPEN || hour(s.now) >= CLOSE)) {
    s.outbox.push({ id: o.id, stage: o.stage, m });
    log(s, o, "held", { k }, true);
    return;
  }
  o.msgs.push(m);
  log(s, o, "sent", { k }, auto);
}
function flush(s) {
  if (!s.outbox.length || (s.rules.quiet.on && (hour(s.now) < OPEN || hour(s.now) >= CLOSE))) return;
  const q = s.outbox;
  s.outbox = [];
  for (const { id, stage, m } of q) {
    const o = s.orders.find((x) => x.id === id);
    if (!o || o.stage !== stage) continue;
    /* устарело */ m.at = s.now;
    o.msgs.push(m);
    log(s, o, "sent", { k: m.k }, true);
  }
}
function pickMaster(s, kind) {
  return (
    Object.keys(MASTERS)
      .filter((m) => MASTERS[m].includes(kind))
      .sort((a, b) => load(s, a) - load(s, b))[0] ?? null
  );
}
const asked = (o) => o.msgs.some((m) => m.k === "price" || m.k === "price2");
function enter(s, o, to, auto = false) {
  const from = o.stage;
  o.stage = to;
  o.stageAt = s.now;
  o.fired = {};
  o.path.push([to, s.now]);
  log(s, o, "moved", { from, to }, auto);
  closeTasks(s, (t) => t.order === o.id);
  if (to === "approve") {
    o.agreed = false;
    if (s.rules.price.on) say(s, o, asked(o) ? "price2" : "price", { sum: total(o) });
    else task(s, "price", o);
  }
  if (to === "work") {
    const p = PROBLEMS[o.kind][o.prob].part;
    o.wait = false;
    if (p && !o.partUsed) {
      s.stock[p]--;
      o.partUsed = true;
      log(s, o, "used", { part: p }, true);
      if (s.rules.stock.on && s.stock[p] < PARTS[p].min) task(s, "buy", null, { part: p });
    }
  }
  if (to === "ready") {
    if (s.rules.ready.on) say(s, o, o.refused ? "ready_no" : o.war ? "ready_war" : "ready", { sum: total(o) });
    else task(s, "ready", o);
  }
  if (to === "done") {
    o.paid = total(o);
    if (o.paid) log(s, o, "paid", { sum: o.paid });
  }
}
// правила, зависящие от времени
function timers(s) {
  flush(s);
  for (const o of s.orders) {
    const age = s.now - o.stageAt,
      r = s.rules,
      due = (k) => r[k].on && !o.fired[k] && age >= r[k].val * UNIT[RULES[k].unit];
    if (o.stage === "new" && due("slow")) {
      o.fired.slow = 1;
      task(s, "slow", o, { n: r.slow.val });
    }
    if (o.stage === "approve" && !o.agreed) {
      if (due("silence")) {
        o.fired.silence = 1;
        say(s, o, "remind", { sum: total(o) });
      }
      if (due("call")) {
        o.fired.call = 1;
        task(s, "call", o);
      }
    }
    if (o.stage === "ready" && due("pickup")) {
      o.fired.pickup = 1;
      say(s, o, "pickup", { n: r.pickup.val });
    }
  }
}

const DO = {
  intake(s, { src = "site", kind, prob, client, chat = null, seen = [], war = null }) {
    if (!PROBLEMS[kind]?.[prob]) return "bad";
    const o = {
      id: ++s.seq,
      src,
      kind,
      prob,
      client,
      chat,
      master: null,
      stage: "new",
      created: s.now,
      stageAt: s.now,
      agreed: false,
      refused: false,
      partUsed: false,
      paid: 0,
      by: "kaspi",
      seen: seen.filter((x) => SEEN.includes(x)),
      war,
      fired: {},
      path: [["new", s.now]],
      log: [],
      msgs: [],
    };
    s.orders.unshift(o);
    log(s, o, "created", { src });
    say(s, o, war ? "hello_war" : src === "shop" ? "hello_in" : "hello", { id: o.id });
    if (s.rules.assign.on) {
      const m = pickMaster(s, kind);
      if (m) {
        o.master = m;
        log(s, o, "assigned", { m }, true);
      }
    }
    return null;
  },
  assign(s, { id, master }, o) {
    if (!MASTERS[master]?.includes(o.kind)) return "skill";
    if (o.stage === "done") return "order";
    if (o.master === master) return "same";
    o.master = master;
    log(s, o, "assigned", { m: master });
    return null;
  },
  move(s, { to }, o) {
    const why = block(s, o, to);
    if (why) {
      if (why === "part") {
        o.wait = true;
        task(s, "buy", null, { part: PROBLEMS[o.kind][o.prob].part });
      }
      return why;
    }
    enter(s, o, to);
    return null;
  },
  answer(s, { yes }, o) {
    if (o.stage !== "approve" || o.agreed) return "order";
    o.msgs.push({ at: s.now, from: "client", k: yes ? "yes" : "no", v: {}, auto: false });
    if (!yes) {
      o.refused = true;
      if (o.partUsed) {
        s.stock[PROBLEMS[o.kind][o.prob].part]++;
        o.partUsed = false;
      }
      log(s, o, "said_no");
      enter(s, o, "ready", true);
      return null;
    }
    o.agreed = true;
    log(s, o, "said_yes");
    closeTasks(s, (t) => t.order === o.id);
    if (block(s, o, "work") === "part") {
      o.wait = true;
      const part = PROBLEMS[o.kind][o.prob].part;
      task(s, "buy", null, { part });
      say(s, o, "wait", {});
    } else enter(s, o, "work", true);
    return null;
  },
  send(s, { k }, o) {
    if (!{ price: o.stage === "approve" && !o.agreed, ready: o.stage === "ready" }[k]) return "order";
    say(s, o, k === "price" ? (asked(o) ? "price2" : "price") : o.refused ? "ready_no" : o.war ? "ready_war" : k, { sum: total(o) }, false);
    closeTasks(s, (t) => t.order === o.id && t.k === k);
    return null;
  },
  // заказали — деталь в пути; на склад она попадает, только когда привезли
  buy(s, { part }) {
    if (!PARTS[part]) return "bad";
    if (s.coming[part]) return "same";
    s.coming[part] = LOT;
    log(s, null, "bought", { part, n: LOT });
    closeTasks(s, (t) => t.k === "buy" && t.v.part === part);
    task(s, "arrive", null, { part });
    return null;
  },
  restock(s, { part, n = LOT }) {
    if (!PARTS[part]) return "bad";
    s.stock[part] += n;
    delete s.coming[part];
    log(s, null, "restock", { part, n });
    closeTasks(s, (t) => (t.k === "buy" || t.k === "arrive") && t.v.part === part);
    for (const o of [...s.orders].reverse())
      if (o.wait && PROBLEMS[o.kind][o.prob].part === part && !block(s, o, "work")) {
        enter(s, o, "work", true);
      }
    return null;
  },
  // мастер посмотрел технику и уточнил свою работу; после согласия клиента цена не меняется
  cost(s, { work }, o) {
    if (o.stage !== "diag" || o.war || !Number.isInteger(work) || work < 1000 || work > 100000) return "bad";
    o.work = work;
    return null;
  },
  seen(s, { x }, o) {
    if (!SEEN.includes(x) || !["new", "diag"].includes(o.stage)) return "bad";
    o.seen = o.seen.includes(x) ? o.seen.filter((a) => a !== x) : [...o.seen, x];
    return null;
  },
  by(s, { by }, o) {
    if (!["kaspi", "cash"].includes(by) || !["ready", "done"].includes(o.stage) || o.war) return "bad";
    if (o.by === by) return "same";
    o.by = by;
    return null;
  },
  // шаг назад: цену уточняют, в работе нашли ещё поломку, готовое вернули мастеру, отказавшийся передумал
  back(s, p, o) {
    const to = prev(o);
    if (!to) return "bad";
    const told = o.stage === "ready" && o.msgs.some((m) => ["ready", "ready_war"].includes(m.k));
    if (o.stage === "ready" && o.refused) {
      o.refused = false;
      enter(s, o, "approve");
      return null;
    }
    if (to === "diag") {
      o.agreed = false;
      o.wait = false;
    }
    enter(s, o, to);
    if (told) say(s, o, "hold");
    return null;
  },
  // оплату отметили по ошибке: в тот же день заявка возвращается в «Готово», клиенту ничего не пишем
  void(s, p, o) {
    if (!voidable(s, o)) return "bad";
    log(s, o, "voided", { sum: o.paid });
    o.paid = 0;
    o.stage = "ready";
    o.stageAt = s.now;
    o.fired = {};
    o.path.push(["ready", s.now]);
    return null;
  },
  // клиент передумал до приёма техники
  drop(s, p, o) {
    if (o.stage !== "new") return "bad";
    log(s, o, "dropped");
    closeTasks(s, (t) => t.order === o.id);
    s.orders = s.orders.filter((x) => x !== o);
    return null;
  },
  claim(s, p, o) {
    if (!covered(s, o) || s.orders.some((x) => x.war === o.id && x.stage !== "done")) return "bad";
    const why = DO.intake(s, { src: "shop", kind: o.kind, prob: o.prob, client: o.client, chat: o.chat, war: o.id });
    if (!why) {
      const n = s.orders[0];
      n.agreed = true;
      n.master = o.master;
    }
    return why;
  },
  task(s, { tid }) {
    const t = s.tasks.find((x) => x.id === tid);
    if (!t) return "bad";
    t.done = true;
    return null;
  },
  rule(s, { k, on, val }) {
    const r = s.rules[k];
    if (!r) return "bad";
    if (on !== undefined) r.on = !!on;
    if (val !== undefined && RULES[k].step) r.val = Math.min(RULES[k].max, Math.max(RULES[k].min, val));
    return null;
  },
  tick(s, { min }) {
    if (!(min > 0)) return "bad";
    const end = s.now + min;
    while (s.now < end) {
      s.now = Math.min(end, s.now + 5);
      timers(s);
    }
    return null;
  },
};
export const prev = (o) =>
  o.stage === "approve" || (o.stage === "work" && !o.war) ? "diag" : o.stage === "ready" ? (o.refused ? "approve" : "work") : null;
export const voidable = (s, o) =>
  o.stage === "done" && Math.floor(o.stageAt / 1440) === Math.floor(s.now / 1440) && !s.orders.some((x) => x.war === o.id);
export const until = (o) => o.stageAt + WARRANTY * 1440;
export const covered = (s, o) => o.stage === "done" && !o.refused && s.now <= until(o);
// не меняет исходное состояние: на этом держится «Отменить»
export function act(state, type, p = {}) {
  const s = structuredClone(state),
    o = p.id ? s.orders.find((x) => x.id === p.id) : null;
  if (["assign", "move", "answer", "send", "cost", "seen", "by", "back", "void", "drop", "claim"].includes(type) && !o)
    return { state, why: "bad" };
  const why = DO[type] ? DO[type](s, p, o) : "bad";
  if (why === "part") return { state: s, why }; // задача на закупку создаётся и при отказе
  return why ? { state, why } : { state: s, why: null };
}
export function report(s) {
  const done = s.orders.filter((o) => o.stage === "done"),
    first = s.orders.filter((o) => o.path.length > 1).map((o) => o.path[1][1] - o.created);
  return {
    byStage: Object.fromEntries(
      STAGES.map((k) => {
        const l = s.orders.filter((o) => o.stage === k);
        return [k, { n: l.length, sum: l.reduce((a, o) => a + total(o), 0) }];
      }),
    ),
    paid: done.reduce((a, o) => a + o.paid, 0),
    cash: done.filter((o) => o.by === "cash").reduce((a, o) => a + o.paid, 0),
    margin: done.reduce((a, o) => a + margin(o), 0),
    expected: active(s).reduce((a, o) => a + total(o), 0),
    first: first.length ? Math.round(first.reduce((a, b) => a + b, 0) / first.length) : null,
    masters: Object.fromEntries(
      Object.keys(MASTERS).map((m) => [
        m,
        {
          load: load(s, m),
          done: done.filter((o) => o.master === m).length,
          sum: done.filter((o) => o.master === m).reduce((a, o) => a + o.paid, 0),
        },
      ]),
    ),
    reasons: s.orders.reduce((a, o) => {
      const k = `${o.kind}.${o.prob}`;
      a[k] = (a[k] || 0) + 1;
      return a;
    }, {}),
  };
}
// условные данные: история собирается теми же действиями, что и у посетителя
export function seed(now) {
  let s = empty(now - 4 * 1440);
  const A = (t, p) => {
    const r = act(s, t, p);
    if (r.why) throw Error(`${t} ${JSON.stringify(p)}: ${r.why}`);
    s = r.state;
    return s.orders[0].id;
  };
  const run = (c, upto, gap = 60) => {
    const id = A("intake", c);
    for (const st of ["diag", "approve", "yes", "ready", "done"]) {
      if (STAGES.indexOf(upto) < STAGES.indexOf(st === "yes" ? "work" : st)) break;
      A("tick", { min: st === "diag" ? 10 : gap });
      st === "yes" ? A("answer", { id, yes: true }) : A("move", { id, to: st });
    }
    return id;
  };
  const C = (src, kind, prob, client) => ({ src, kind, prob, client });
  run(C("wa", "phone", "screen", "c1"), "done");
  run(C("site", "laptop", "hot", "c2"), "done", 45);
  A("tick", { min: 900 });
  run(C("call", "vacuum", "noise", "c3"), "done", 50);
  run(C("tg", "phone", "charge", "c4"), "ready", 40);
  A("tick", { min: 1300 });
  run(C("site", "laptop", "slow", "c5"), "done", 55);
  run(C("wa", "phone", "battery", "c6"), "done", 30);
  A("tick", { min: 960 });
  run(C("tg", "laptop", "keys", "c7"), "work", 50);
  run(C("site", "phone", "screen", "c8"), "work", 40);
  run(C("site", "vacuum", "power", "c9"), "approve", 30);
  A("tick", { min: now - 70 - s.now });
  run(C("wa", "phone", "screen", "c10"), "approve", 15);
  run(C("call", "laptop", "hot", "c11"), "diag");
  A("tick", { min: now - 6 - s.now });
  A("intake", C("site", "phone", "charge", "c12"));
  A("tick", { min: 6 });
  return s;
}
