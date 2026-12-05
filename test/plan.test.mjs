// Tests for the date rules behind Nudges and planned workouts (js/fitness/plan.js): what's due, what's coming up
// this week, the next workout, missed days. Run: `npm run test:logic` (also runs in GitHub's check).
// UK time, so the clock change (Sunday 25 October 2026, 2am → 1am) is covered.
process.env.TZ = 'Europe/London';
const P = await import('../js/fitness/plan.js');

let pass = 0, fail = 0;
const ok = (label, cond, extra = '') => { if (cond) pass++; else { fail++; console.log('FAIL', label, extra); } };
const eq = (label, got, want) => ok(label, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
const at = (y, mo, d, h = 12, mi = 0) => new Date(y, mo - 1, d, h, mi);
const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const workout = (d, rid = null) => ({ id: 'w' + d.getTime(), name: 'W', rid, start: d.getTime(), end: d.getTime() + 3600e3, ex: [] });
const state = ({ routines = [], workouts = [], nudges = [] } = {}) => ({ fitness: { routines, workouts, nudges, custom: [] } });

/* ---------- nudges ---------- */
// Wednesday 2 December 2026
const wed = (h, m = 0) => at(2026, 12, 2, h, m);
const shake = { id: 'n', name: 'Shake', times: ['10:00', '16:00'], days: [], log: {} };
eq('Wednesday is weekday 2', P.weekday(wed(12)), 2);
eq('nothing due before the first time', P.dueOf(shake, wed(9, 59)), 0);
eq('one due at 10:00', P.dueOf(shake, wed(10, 0)), 1);
eq('two due after 4pm', P.dueOf(shake, wed(16, 30)), 2);
eq('a tick takes one off', P.dueOf({ ...shake, log: { '2026-12-02': 1 } }, wed(16, 30)), 1);
eq('ticked ahead of time: nothing due', P.dueOf({ ...shake, log: { '2026-12-02': 2 } }, wed(10, 30)), 0);
eq('yesterday’s ticks don’t count today', P.dueOf({ ...shake, log: { '2026-12-01': 2 } }, wed(16, 30)), 2);
eq('just after midnight: a fresh day', P.dueOf({ ...shake, log: { '2026-12-02': 2 } }, at(2026, 12, 3, 0, 5)), 0);
eq('no set time: due all day until ticked', P.dueOf({ ...shake, times: [] }, wed(7)), 1);
eq('not on today’s days: nothing due', P.dueOf({ ...shake, days: [5, 6] }, wed(18)), 0);
eq('goal: one per time, at least one', [P.goalOf(shake), P.goalOf({ times: [] })], [2, 1]);
eq('doneOf never above the goal', P.doneOf({ ...shake, log: { '2026-12-02': 5 } }, wed(12)), 2);
eq('next time', [P.nextTime(shake, wed(9)), P.nextTime(shake, wed(11)), P.nextTime(shake, wed(17))], ['10:00', '16:00', undefined]);
eq('dueCount adds them up', P.dueCount(state({ nudges: [shake, { ...shake, id: 'b', times: ['08:00'] }] }), wed(16, 30)), 3);
/* ---------- habits on the Nudges screen ---------- */
const hb = (o = {}) => ({ id: 'h', type: 'habit', name: 'Read', perWeek: 7, ticks: [], remindAt: '', ...o });
const hs = (goals, notifyPrefs = { habits: true, habitsAt: '18:00' }) => ({ ...state(), goals, notifyPrefs });
eq('habit uses the shared reminder time', P.habitAt(hs([]), hb()), '18:00');
eq('habit with its own time', P.habitAt(hs([]), hb({ remindAt: '07:30' })), '07:30');
eq('shared reminder off: no time', P.habitAt(hs([], { habits: false }), hb()), '');
eq('habit not owed before its time', P.dueCount(hs([hb()]), wed(17)), 0);
eq('habit owed after its time', P.dueCount(hs([hb()]), wed(18, 5)), 1);
eq('no reminder: owed all day', P.dueCount(hs([hb()], { habits: false }), wed(8)), 1);
eq('ticked today: not owed', P.dueCount(hs([hb({ ticks: ['2026-12-02'] })]), wed(19)), 0);
eq('habit not set for Wednesday: not shown or owed', [P.habitsToday(hs([hb({ days: [0, 4] })]), wed(19)).length, P.dueCount(hs([hb({ days: [0, 4] })]), wed(19))], [0, 0]);
eq('2× a week already done this week: not owed', P.dueCount(hs([hb({ perWeek: 2, ticks: ['2026-11-30', '2026-12-01'] })]), wed(19)), 0);
eq('habits and nudges add up', P.dueCount({ ...hs([hb()]), fitness: { nudges: [shake], routines: [], workouts: [] } }, wed(18, 5)), 3);
eq('habits left today', P.habitsLeft(hs([hb(), hb({ id: 'x', ticks: ['2026-12-02'] })]), wed(9)), 1);
/* ---------- a nudge counting towards a habit ---------- */
const water = { id: 'w', type: 'habit', name: 'Drink 2 litres of water' };
const read = { id: 'r', type: 'habit', name: 'Read 10 pages' };
eq('names share a word: linked', P.linkedHabit([water, read], { name: 'Drink water' })?.id, 'w');
eq('same name: linked', P.linkedHabit([water, read], { name: 'Read 10 pages' })?.id, 'r');
eq('only filler words in common: not linked', P.linkedHabit([water], { name: 'Drink a protein shake' }), null);
eq('picked in the editor wins', P.linkedHabit([water, read], { name: 'Drink water', habit: 'r' })?.id, 'r');
eq('"No habit" picked: never linked', P.linkedHabit([water], { name: 'Drink water', habit: 'none' }), null);
eq('two habits match: not clear, not linked', P.linkedHabit([water, { id: 'x', type: 'habit', name: 'Water the plants' }], { name: 'Drink water' }), null);
eq('time text',['16:00', '09:30', '00:00', '12:05'].map(P.fmtTime), ['4pm', '9:30am', '12am', '12:05pm']);
eq('days text', [[], [0, 1, 2, 3, 4], [5, 6], [2, 0], [0, 1, 2, 3, 4, 5, 6]].map((days) => P.daysText({ days })), ['Every day', 'Weekdays', 'Weekends', 'Mon, Wed', 'Every day']);

/* ---------- planned week ---------- */
const push = { id: 'p', name: 'Push', days: [0, 2, 4], ex: [] }; // Mon, Wed, Fri
const legs = { id: 'l', name: 'Legs', days: [5], ex: [] };       // Sat
let s = state({ routines: [push, legs], workouts: [workout(at(2026, 11, 30, 18), 'p')] }); // trained Monday
eq('planned: Wed, Fri, Sat to come', P.upcoming(s, wed(9).getTime()).map((u) => [u.k, u.r.name, u.planned]),
  [['2026-12-02', 'Push', true], ['2026-12-04', 'Push', true], ['2026-12-05', 'Legs', true]]);
s = state({ routines: [push, legs], workouts: [workout(wed(8), 'p')] });
eq('trained today: today drops off', P.upcoming(s, wed(9).getTime()).map((u) => u.k), ['2026-12-04', '2026-12-05']);
eq('missed: Monday (no workout)', P.missed(s, wed(9).getTime()).map((m) => [m.k, m.r.name]), [['2026-11-30', 'Push']]);
eq('nothing missed when Monday was trained', P.missed(state({ routines: [push], workouts: [workout(at(2026, 11, 30, 18))] }), wed(9).getTime()), []);
eq('no plan: nothing counts as missed', P.missed(state({ routines: [{ id: 'x', name: 'X', ex: [] }] }), wed(9).getTime()), []);

// Next workout
s = state({ routines: [push, legs] });
let n = P.nextUp(s, wed(9).getTime());
eq('next: today (planned)', [n.r.name, n.k, n.today], ['Push', '2026-12-02', true]);
s = state({ routines: [push, legs], workouts: [workout(wed(8))] });
n = P.nextUp(s, wed(9).getTime());
eq('trained today: next is Friday', [n.r.name, n.k, n.today], ['Push', '2026-12-04', false]);
n = P.nextUp(state({ routines: [push] }), at(2026, 12, 6, 10).getTime()); // Sunday
eq('Sunday: next week’s Monday', [n.k, n.today], ['2026-12-07', false]);
n = P.nextUp(state({ routines: [{ id: 'a', name: 'A', ex: [] }, { id: 'b', name: 'B', ex: [] }], workouts: [workout(at(2026, 12, 1), 'a')] }), wed(9).getTime());
eq('no plan: the one done longest ago, today', [n.r.name, n.today], ['B', true]);
eq('no routines: nothing next', P.nextUp(state(), wed(9).getTime()), null);
eq('when text', [P.whenText('2026-12-02', wed(9).getTime()), P.whenText('2026-12-03', wed(9).getTime()), P.whenText('2026-12-10', wed(9).getTime())],
  ['Up next', 'Tomorrow', 'Thursday 10 Dec']);
eq('when text, short', P.whenText('2026-12-10', wed(9).getTime(), true), 'Thu 10 Dec');

// Suggestions (no plan)
const a = { id: 'a', name: 'A', ex: [] }, b = { id: 'b', name: 'B', ex: [] };
eq('no history: 3 this week, spread out', P.upcoming(state({ routines: [a, b] }), at(2026, 11, 30, 9).getTime()).map((u) => u.k), ['2026-11-30', '2026-12-02', '2026-12-04']);
eq('Sunday with nothing done: just today', P.upcoming(state({ routines: [a] }), at(2026, 12, 6, 9).getTime()).map((u) => u.k), ['2026-12-06']);
const twoAWeek = [1, 2, 3, 4].flatMap((w) => [workout(at(2026, 11, 30 - 7 * w + 1, 18)), workout(at(2026, 11, 30 - 7 * w + 3, 18))]);
eq('usual 2 a week, 1 done: 1 more', P.upcoming(state({ routines: [a], workouts: [...twoAWeek, workout(at(2026, 11, 30, 18))] }), wed(9).getTime()).length, 1);
eq('usual met: none', P.upcoming(state({ routines: [a], workouts: [...twoAWeek, workout(at(2026, 11, 30, 18)), workout(at(2026, 12, 1, 18))] }), wed(9).getTime()), []);

/* ---------- the clock change week (Mon 19 – Sun 25 Oct 2026) ---------- */
const sun = { id: 's', name: 'Sunday run', days: [6], ex: [] };
eq('clock change: Saturday sees Sunday 25th', P.upcoming(state({ routines: [sun] }), at(2026, 10, 24, 20).getTime()).map((u) => u.k), ['2026-10-25']);
eq('clock change: on the Sunday itself', P.upcoming(state({ routines: [sun] }), at(2026, 10, 25, 9).getTime()).map((u) => u.k), ['2026-10-25']);
n = P.nextUp(state({ routines: [sun] }), at(2026, 10, 25, 23, 30).getTime());
eq('late Sunday of the change: still today', [n.k, n.today], ['2026-10-25', true]);
eq('clock change: Monday after counts last week', P.upcoming(state({ routines: [a], workouts: [1, 2, 3, 4].flatMap((w) => [workout(at(2026, 10, 26 - 7 * w + 1, 18))]) }), at(2026, 10, 26, 9).getTime()).length, 1);
eq('nudge at 1:30am on the change night', P.dueOf({ ...shake, times: ['01:30'] }, at(2026, 10, 25, 1, 45)), 1);

/* ---------- a gym goal follows the workout plan ---------- */
const St = await import('../js/store.js');
const gymState = (routines, goals) => ({ fitness: { routines, workouts: [] }, goals });
let gs = gymState([{ id: 'p', days: [0, 2] }, { id: 'l', days: [4] }], [{ id: 'g', type: 'habit', gym: true, name: 'Gym 3× a week', perWeek: 3, ticks: [] }, { id: 'r', type: 'habit', name: 'Read', perWeek: 7 }]);
St.syncGym(gs);
eq('gym goal takes the planned days', [gs.goals[0].days, gs.goals[0].perWeek, gs.goals[0].name], [[0, 2, 4], 3, 'Gym 3× a week']);
eq('other habits left alone', gs.goals[1].days, undefined);
gs.fitness.routines[1].days = [4, 5];
St.syncGym(gs);
eq('plan grows: the goal and its name follow', [gs.goals[0].perWeek, gs.goals[0].name], [4, 'Gym 4× a week']);
gs.goals[0].name = 'Lift heavy';
gs.fitness.routines[1].days = [4];
St.syncGym(gs);
eq('a name you typed stays', [gs.goals[0].perWeek, gs.goals[0].name], [3, 'Lift heavy']);
gs = gymState([{ id: 'p', days: [0, 2] }, { id: 'l', days: [4] }], []);
St.setPlanDays(gs, [0, 3, 4]);
eq('days picked in the goal go into the plan (a new day goes to the routine with fewest)', [gs.fitness.routines[0].days, gs.fitness.routines[1].days], [[0, 3], [4]]);
eq('no routines: nothing to plan', St.setPlanDays(gymState([], []), [1]), false);
gs = gymState([], [{ id: 'g', type: 'habit', gym: true, name: 'Gym 2× a week', days: [1, 3], perWeek: 2 }]);
St.syncGym(gs);
eq('no plan: the goal keeps its own days', gs.goals[0].days, [1, 3]);
St.gymTick(gs, '2026-12-05'); St.gymTick(gs, '2026-12-05');
eq('a workout ticks the day once', gs.goals[0].ticks, ['2026-12-05']);
eq('old ready-made gym goal becomes a gym goal', St.migrate({ goals: [{ id: 'x', type: 'habit', name: 'Gym 3× a week', perWeek: 3 }] }).goals[0].gym, true);

// Added on a Saturday, after training Mon, Wed and Fri: that week's ticks count
const gp = St.goalProgress({ type: 'habit', perWeek: 3, period: '2027', start: '2026-12-05', ticks: ['2026-11-30', '2026-12-02', '2026-12-04', '2026-11-27'] }, { quits: [] });
eq('the starting week counts from its Monday (not the week before)', gp.current, 3);

console.log(`plan: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
