// Fitness tab: kept simple. One big card to start (or resume) a workout, then small tiles that each open
// their own screen: this week, routines, history, exercises, and goals & habits.
// The pieces live in js/fitness/ (parts.js has the shared building blocks).
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, Icon, Page, openSheet, SheetBar, useNow, lazyOpen } from '../ui.js';
import { EXERCISES, exById, history, nextRoutine } from '../fitness/data.js';
import { startWorkout, openLogger, Elapsed } from '../fitness/logger.js';
import { openLibrary } from '../fitness/library.js';
import { openRoutines, openProgrammes } from '../fitness/routines.js';
import { openWeek, openHistory } from '../fitness/history.js';
import { Tile, weekData, ago, plural } from '../fitness/parts.js';
import { CardioStart, openCardio, cardioWeek } from '../fitness/cardio.js';
import { unitOf, distText } from '../fitness/geo.js';
const openFitnessProgress = lazyOpen(() => import('../fitness/progress.js'), 'openFitnessProgress');
import { GoalsBody, openGoalEditor } from './goals.js';

export function Fitness({ s }) {
  const now = useNow(60000);
  const f = s.fitness;
  const a = f.active;
  const next = nextRoutine(s);
  const wk = weekData(s, now);
  const last = history(s)[0];
  const goals = s.goals.filter((g) => S.goalProgress(g, s).pct < 1).length;
  const U = unitOf(s);
  const cw = cardioWeek(s, S.weekStart(new Date(now)).getTime());
  const cwM = cw.reduce((x, c) => x + c.m, 0);
  const month = [...f.workouts, ...(f.cardio || [])].filter((w) => w.start > now - 30 * 864e5).length;
  const startBtn = html`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${() => startWorkout()}>${Icon.plus()}</button>`;

  return html`<${Page} title="Fitness" titleRight=${startBtn}>
    <${StartCard} a=${a} next=${next} s=${s} />
    <${CardioStart} s=${s} />

    <div class="fx-tiles-grid">
      <${Tile} icon=${Icon.calendar()} color="#30D158" title="This week" value=${plural(wk.list.length + wk.cardio.length, wk.cardio.length && !wk.list.length ? 'session' : 'workout')}
        sub=${wk.streak ? `🔥 ${plural(wk.streak, 'week')} in a row` : `${wk.sets} sets · ${wk.mins} min`} onClick=${openWeek} />
      <${Tile} icon=${Icon.dumbbell()} color="#3B9BFF" title="Routines" value=${f.routines.length ? `${f.routines.length} saved` : 'None yet'}
        sub=${f.routines.length ? (next ? `Next: ${next.name}` : '') : 'Pick a starter plan'} onClick=${f.routines.length ? openRoutines : openProgrammes} />
      <${Tile} icon=${Icon.clock()} color="#FF9F0A" title="History" value=${plural(f.workouts.length, 'workout')}
        sub=${last ? `Last: ${ago(last.start, now).toLowerCase()}` : 'Nothing logged yet'} onClick=${openHistory} />
      <${Tile} icon=${Icon.search()} color="#BF5AF2" title="Exercises" value=${String(EXERCISES.length + f.custom.length)}
        sub="How-to and muscles" onClick=${openLibrary} />
      <${Tile} icon=${Icon.route()} color="#5AC8FA" title="Cardio" value=${cw.length ? `${distText(cwM, U)} ${U.l}` : (s.fitness.cardio || []).length ? plural(s.fitness.cardio.length, 'session') : 'None yet'}
        sub=${cw.length ? 'this week' : 'Runs, walks and rides'} onClick=${openCardio} />
      <${Tile} icon=${Icon.progress()} color="#FFD60A" title="Progress" value=${plural(month, 'session')}
        sub="last 30 days · charts" onClick=${openFitnessProgress} />
      <${Tile} wide icon=${Icon.goals()} color="#FF375F" title="Goals & habits" value=${goals ? `${goals} active` : 'None yet'}
        sub=${goals ? 'Tick off habits and track targets' : 'Set goals for 2027 or any date'} onClick=${openGoals} />
    </div>
  <//>`;
}

// The big card: resume the workout in progress, or start the routine that's next (or an empty one)
function StartCard({ a, next, s }) {
  if (a) return html`<button class="card fx-live tap" onClick=${openLogger}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">In progress · <${Elapsed} start=${a.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;
  return html`<button class="card fx-hero tap" onClick=${() => startWorkout(next)}>
    <span class="fx-hero-k">${next ? 'Up next' : 'Ready when you are'}</span>
    <b>${next ? next.name : 'Start a workout'}</b>
    <span class="fx-hero-s">${next ? `${plural(next.ex.length, 'exercise')} · ${next.ex.slice(0, 3).map((e) => exById(e.x, s).n).join(', ')}${next.ex.length > 3 ? '…' : ''}` : 'Add exercises as you go, or pick a routine.'}</span>
    <span class="btn fx-hero-btn">${Icon.plus()} Start</span>
  </button>`;
}

// Goals & habits on their own screen
function openGoals() {
  openSheet((close) => html`<${SheetBar} title="Goals & habits" left=${html`<button class="link" onClick=${() => openGoalEditor()}>New</button>`} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><${GoalsSheet} /></div>`, { tall: true });
}
function GoalsSheet() {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  return html`<${GoalsBody} s=${s} />`;
}
