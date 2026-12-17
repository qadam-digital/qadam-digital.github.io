// Расписание учебного центра: чистая логика без экрана и сети. Люди вымышлены. День 0 — понедельник.
export const DAYS = 6,
  SLOTS = ["15:00", "16:30", "18:00", "19:30"],
  PASS = 8; // абонемент — 8 занятий
export const ROOMS = { r1: 6, r2: 8, r3: 12 };
export const TEACHERS = {
  dana: { subj: ["math"], off: [5], rate: 6000 },
  timur: { subj: ["phys", "code", "math"], off: [4], rate: 6500 },
  mark: { subj: ["eng"], off: [5], rate: 7000 },
  aru: { subj: ["eng"], off: [0], rate: 6000 },
};
export const GROUPS = {
  g1: { subj: "math", teacher: "dana", price: 24000 },
  g2: { subj: "math", teacher: "dana", price: 32000 },
  g3: { subj: "eng", teacher: "mark", price: 28000 },
  g4: { subj: "eng", teacher: "aru", price: 36000 },
  g5: { subj: "phys", teacher: "timur", price: 28000 },
  g6: { subj: "code", teacher: "timur", price: 32000 },
  g7: { subj: "eng", teacher: "aru", price: 20000 },
};
// ученик: [имя, {группа: осталось занятий}]
const KIDS = [
  ["Алия К.", { g1: 5 }],
  ["Тимур Н.", { g1: 1 }],
  ["Соня В.", { g1: 4 }],
  ["Ерасыл Б.", { g1: 0 }],
  ["Мира Т.", { g1: 6 }],
  ["Амир С.", { g2: 3, g4: 5 }],
  ["Дильназ О.", { g2: 4 }],
  ["Илья Р.", { g2: 2 }],
  ["Жансая М.", { g2: 1, g5: 3 }],
  ["Арсен П.", { g2: 6 }],
  ["Камила Д.", { g2: 5 }],
  ["Рустам Г.", { g2: 4 }],
  ["Ева Л.", { g3: 3 }],
  ["Нурали А.", { g3: 5 }],
  ["Полина Ж.", { g3: 2 }],
  ["Санжар И.", { g3: 6, g6: 4 }],
  ["Адель Ш.", { g4: 2 }],
  ["Мадина Е.", { g4: 7 }],
  ["Глеб Ф.", { g4: 1 }],
  ["Айсулу Х.", { g5: 4 }],
  ["Данияр У.", { g5: 5 }],
  ["Вера Ц.", { g5: 2 }],
  ["Олжас Қ.", { g6: 6 }],
  ["Лиана Ю.", { g6: 3 }],
  ["Максат Ә.", { g6: 5 }],
  ["Настя З.", { g6: 1 }],
  ["Бекзат Ж.", { g7: 4 }],
  ["Айлин С.", { g7: 6 }],
  ["Лёва К.", { g7: 3 }],
];
const WEEK = [
  ["g1", 0, 1, "r1"],
  ["g3", 0, 2, "r1"],
  ["g7", 1, 0, "r1"],
  ["g5", 1, 1, "r2"],
  ["g1", 2, 1, "r1"],
  ["g2", 2, 2, "r2"],
  ["g6", 2, 2, "r3"],
  ["g4", 2, 3, "r1"],
  ["g5", 3, 1, "r2"],
  ["g3", 3, 2, "r1"],
  ["g7", 4, 0, "r1"],
  ["g2", 4, 2, "r2"],
  ["g6", 5, 1, "r3"],
  ["g4", 5, 2, "r1"],
];

export function seed() {
  const seats = KIDS.flatMap(([name, g], i) =>
    Object.entries(g).map(([group, left]) => ({ id: `k${i}:${group}`, kid: `k${i}`, name, group, left })),
  );
  const lessons = WEEK.map(([group, day, slot, room], i) => ({
    id: i + 1,
    group,
    day,
    slot,
    room,
    teacher: GROUPS[group].teacher,
    state: "plan",
    marks: {},
  }));
  for (const l of lessons)
    if (l.day < 2) {
      l.state = "done";
      for (const x of seats) if (x.group === l.group) l.marks[x.id] = "was";
    }
  return { today: 2, seats, lessons, sick: [], msgs: [], pays: [], paid: 0, seq: 0 };
}
export const seatsOf = (s, g) => s.seats.filter((x) => x.group === g);
export const slotsOf = (s, day) => s.lessons.filter((l) => l.day === day && l.state !== "cancel");

// Почему занятие нельзя поставить сюда. Пустой список — можно.
export function conflicts(s, l, to) {
  const p = { day: l.day, slot: l.slot, room: l.room, teacher: l.teacher, ...to },
    out = [],
    T = TEACHERS[p.teacher],
    kids = seatsOf(s, l.group),
    same = s.lessons.filter((x) => x.id !== l.id && x.state !== "cancel" && x.day === p.day && x.slot === p.slot);
  if (p.day < s.today) out.push({ k: "past" });
  if (!T.subj.includes(GROUPS[l.group].subj)) out.push({ k: "subj", teacher: p.teacher });
  if (T.off.includes(p.day)) out.push({ k: "off", teacher: p.teacher });
  if (s.sick.some((x) => x.teacher === p.teacher && x.day === p.day)) out.push({ k: "sick", teacher: p.teacher });
  if (ROOMS[p.room] < kids.length) out.push({ k: "small", room: p.room });
  for (const x of same) {
    if (x.teacher === p.teacher) out.push({ k: "teacher", teacher: p.teacher, group: x.group });
    if (x.room === p.room) out.push({ k: "room", room: p.room, group: x.group });
    const both = kids.find((a) => seatsOf(s, x.group).some((b) => b.kid === a.kid));
    if (both) out.push({ k: "kid", name: both.name, group: x.group });
  }
  if (s.lessons.some((x) => x.id !== l.id && x.state !== "cancel" && x.group === l.group && x.day === p.day)) out.push({ k: "twice" });
  return out;
}
// Лучший кабинет: прежний, если свободен; иначе самый маленький из подходящих.
export function place(s, l, to) {
  const rooms = [
    l.room,
    ...Object.keys(ROOMS)
      .sort((a, b) => ROOMS[a] - ROOMS[b])
      .filter((r) => r !== l.room),
  ];
  let best = null;
  for (const room of rooms) {
    const c = conflicts(s, l, { ...to, room });
    if (!c.length) return { ...to, room, why: [] };
    if (!best || c.length < best.why.length) best = { ...to, room, why: c };
  }
  return best;
}
// Куда встанет занятие при переносе: сначала пробуем своего преподавателя, замена остаётся, только если он занят или болеет.
export function spot(s, l, to) {
  const own = place(s, l, { ...to, teacher: GROUPS[l.group].teacher });
  return own.why.length && l.teacher !== own.teacher ? place(s, l, { ...to, teacher: l.teacher }) : own;
}
// Варианты для одного занятия от лучшего к худшему: замена в то же время, перенос к своему преподавателю, отмена.
export function options(s, l) {
  const own = GROUPS[l.group].teacher,
    out = [];
  for (const t in TEACHERS)
    if (t !== l.teacher && !conflicts(s, l, { teacher: t }).length)
      out.push({ kind: "sub", cost: 1, day: l.day, slot: l.slot, room: l.room, teacher: t });
  for (let day = s.today; day < DAYS; day++)
    for (let slot = 0; slot < SLOTS.length; slot++) {
      if (day === l.day && slot === l.slot) continue;
      const p = place(s, l, { day, slot, teacher: own });
      if (!p.why.length)
        out.push({ kind: "move", cost: 3 + (day - l.day) * 0.2 + Math.abs(slot - l.slot) * 0.1, day, slot, room: p.room, teacher: own });
    }
  out.sort((a, b) => a.cost - b.cost);
  out.push({ kind: "cancel", cost: 20 });
  return out;
}
const put = (s, id, o) => ({
  ...s,
  lessons: s.lessons.map((l) =>
    l.id !== id
      ? l
      : o.kind === "cancel"
        ? { ...l, state: "cancel", marks: {} }
        : { ...l, state: "plan", day: o.day, slot: o.slot, room: o.room, teacher: o.teacher },
  ),
});
// План на день болезни: перебираем сочетания, чтобы решение одного занятия не ломало другое.
export function plan(s, teacher, day) {
  const base = { ...s, sick: [...s.sick, { teacher, day }] },
    todo = s.lessons.filter((l) => l.teacher === teacher && l.day === day && l.state === "plan");
  let best = { cost: Infinity, steps: [] };
  const go = (st, i, cost, steps) => {
    if (cost >= best.cost) return;
    if (i === todo.length) {
      best = { cost, steps };
      return;
    }
    const l = st.lessons.find((x) => x.id === todo[i].id);
    for (const o of options(st, l).filter((x, n, a) => n < 6 || n === a.length - 1))
      go(put(st, l.id, o), i + 1, cost + o.cost, [...steps, { id: l.id, ...o }]);
  };
  go(base, 0, 0, []);
  return best.steps;
}

const eats = (m) => m === "was" || m === "miss"; // болезнь занятие не списывает
const wipe = (s, l) => {
  for (const x of s.seats) if (eats(l.marks[x.id])) x.left++;
  l.marks = {};
}; // снять отметки и вернуть списанное
// Отсутствующий всё-таки вышел: какие замены вернуть ему. Перенесённые занятия остаются на новом месте — родителей уже предупредили.
export function returns(s, teacher, day) {
  const base = { ...s, sick: s.sick.filter((x) => x.teacher !== teacher || x.day !== day) };
  return s.lessons.filter(
    (l) =>
      l.day === day &&
      l.state === "plan" &&
      l.teacher !== teacher &&
      GROUPS[l.group].teacher === teacher &&
      !conflicts(base, l, { teacher }).length,
  );
}
const say = (s, kid, k, v) => {
  s.msgs.unshift({ id: ++s.seq, kid, k, v });
};
const tell = (s, l, k, v) => {
  for (const x of seatsOf(s, l.group)) say(s, x.name, k, { group: l.group, ...v });
};
export function act(state, type, p = {}) {
  const no = (why, list) => ({ state, why, list }),
    s = structuredClone(state),
    l = p.id && s.lessons.find((x) => x.id === p.id);
  if (type === "sick") {
    if (!TEACHERS[p.teacher] || p.day < s.today || s.sick.some((x) => x.teacher === p.teacher && x.day === p.day)) return no("bad");
    const steps = plan(state, p.teacher, p.day);
    if (!steps.length) return no("free");
    let n = { ...s, sick: [...s.sick, { teacher: p.teacher, day: p.day }] };
    for (const o of steps)
      if (o.kind !== "sub")
        wipe(
          n,
          n.lessons.find((x) => x.id === o.id),
        );
    for (const o of steps) {
      const was = n.lessons.find((x) => x.id === o.id);
      n = put(n, o.id, o);
      tell(n, was, o.kind, {
        day: o.day ?? was.day,
        slot: o.slot ?? was.slot,
        from: was.day,
        fslot: was.slot,
        teacher: o.teacher,
        room: o.room,
      });
    }
    return { state: n, steps };
  }
  if (type === "back") {
    if (!s.sick.some((x) => x.teacher === p.teacher && x.day === p.day) || p.day < s.today) return no("bad");
    const list = returns(state, p.teacher, p.day).map((x) => x.id);
    s.sick = s.sick.filter((x) => x.teacher !== p.teacher || x.day !== p.day);
    for (const x of s.lessons)
      if (list.includes(x.id)) {
        x.teacher = p.teacher;
        tell(s, x, "back", { day: x.day, slot: x.slot, teacher: p.teacher });
      }
    return { state: s };
  }
  if (type === "cancel") {
    if (!l || l.state !== "plan" || l.day < s.today) return no("bad");
    wipe(s, l);
    l.state = "cancel";
    tell(s, l, "cancel", { day: l.day, slot: l.slot });
    return { state: s };
  }
  if (type === "move") {
    if (!l || l.state === "done" || !(p.slot in SLOTS) || !(p.day >= 0 && p.day < DAYS)) return no("bad");
    const off = l.state === "cancel",
      here = l.day === p.day && l.slot === p.slot;
    if (here && !off) return no("same");
    const o = spot(state, l, { day: p.day, slot: p.slot });
    if (o.why.length) return no("conflict", o.why);
    wipe(s, l);
    tell(s, l, here ? "again" : "move", { day: o.day, slot: o.slot, from: l.day, fslot: l.slot, teacher: o.teacher, room: o.room });
    return { state: put(s, l.id, o) };
  }
  if (type === "mark") {
    const x = s.seats.find((a) => a.id === p.seat);
    if (!l || !x || x.group !== l.group || !["was", "sick", "miss"].includes(p.mark)) return no("bad");
    if (l.state !== "plan" || l.day > s.today) return no(l.state === "plan" ? "early" : "closed");
    const before = l.marks[x.id],
      next = before === p.mark ? null : p.mark;
    if (next) l.marks[x.id] = next;
    else delete l.marks[x.id]; // второе нажатие снимает отметку
    x.left += (eats(before) ? 1 : 0) - (eats(next) ? 1 : 0);
    return { state: s };
  }
  if (type === "all") {
    if (!l || l.state !== "plan" || l.day > s.today) return no("bad");
    let n = 0;
    for (const x of seatsOf(s, l.group))
      if (!l.marks[x.id]) {
        l.marks[x.id] = "was";
        x.left--;
        n++;
      }
    return n ? { state: s, n } : no("same");
  }
  if (type === "clear") {
    if (!l || l.state !== "plan" || !Object.keys(l.marks).length) return no("bad");
    const n = Object.keys(l.marks).length;
    wipe(s, l);
    return { state: s, n };
  }
  if (type === "reopen") {
    if (!l || l.state !== "done" || l.day !== s.today) return no("bad");
    l.state = "plan";
    return { state: s };
  } // ошибку в журнале видно и после закрытия
  if (type === "close") {
    // сообщения уходят только здесь: до закрытия отметку можно исправить
    if (!l || l.state !== "plan" || l.day > s.today) return no("bad");
    const all = seatsOf(s, l.group);
    if (all.some((x) => !l.marks[x.id])) return no("marks");
    l.state = "done";
    const told = l.told ?? {};
    l.told = {}; // после исправления не повторяем то, что родителям уже написали
    for (const x of all) {
      const was = told[x.id] ?? [],
        now = [...(l.marks[x.id] === "miss" ? ["missed"] : []), ...(x.left === 1 ? ["last"] : x.left <= 0 ? ["debt"] : [])];
      if (was.includes("missed") && !now.includes("missed")) say(s, x.name, "fixed", { group: l.group });
      for (const k of now) if (!was.includes(k)) say(s, x.name, k, { group: l.group, sum: GROUPS[l.group].price });
      l.told[x.id] = now;
    }
    return { state: s };
  }
  if (type === "pay") {
    const x = s.seats.find((a) => a.id === p.seat);
    if (!x) return no("bad");
    const sum = GROUPS[x.group].price;
    x.left += PASS;
    s.paid += sum;
    s.pays.unshift({ id: ++s.seq, seat: x.id, by: p.by === "cash" ? "cash" : "kaspi", sum });
    say(s, x.name, "paid", { group: x.group, n: x.left });
    return { state: s };
  }
  if (type === "unpay") {
    const q = s.pays.find((a) => a.id === p.pay),
      x = q && s.seats.find((a) => a.id === q.seat);
    if (!x) return no("bad");
    x.left -= PASS;
    s.paid -= q.sum;
    s.pays = s.pays.filter((a) => a !== q);
    say(s, x.name, "unpaid", { group: x.group, n: x.left });
    return { state: s };
  }
  if (type === "day") {
    if (s.today >= DAYS - 1) return no("end");
    if (s.lessons.some((x) => x.day === s.today && x.state === "plan")) return no("open");
    s.today++;
    return { state: s };
  }
  return no("bad");
}
export function report(s) {
  const wage = Object.fromEntries(
    Object.keys(TEACHERS).map((t) => {
      const d = s.lessons.filter((l) => l.teacher === t && l.state === "done").length;
      return [t, { done: d, plan: s.lessons.filter((l) => l.teacher === t && l.state === "plan").length, sum: d * TEACHERS[t].rate }];
    }),
  );
  const live = s.lessons.filter((l) => l.state !== "cancel"),
    seats = live.reduce((a, l) => a + seatsOf(s, l.group).length, 0),
    cap = live.reduce((a, l) => a + ROOMS[l.room], 0);
  return {
    wage,
    fill: cap ? seats / cap : 0,
    debts: s.seats.filter((x) => x.left <= 0),
    soon: s.seats.filter((x) => x.left === 1),
    paid: s.paid,
    kaspi: s.pays.filter((x) => x.by === "kaspi").reduce((a, x) => a + x.sum, 0),
    due: s.seats.filter((x) => x.left <= 0).reduce((a, x) => a + GROUPS[x.group].price, 0),
  };
}
