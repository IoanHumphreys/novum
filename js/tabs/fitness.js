// Fitness tab: kept simple. One big card to start (or resume) a workout, then small tiles that each open
// their own screen: this week, routines, history, exercises, and goals & habits.
// The pieces live in js/fitness/ (parts.js has the shared building blocks).
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, Icon, Page, openSheet, SheetBar, useNow, lazyOpen } from '../ui.js';
import { EXERCISES, exById, history, nextRoutine } from '../fitness/data.js';
import { startWorkout, openLogger, Elapsed } from '../fitness/logger.js';
import { openLibrary } from '../fitness/library.js';
import { openRoutines, openProgrammes, openRoutineEditor } from '../fitness/routines.js';
import { renuOpen } from '../renu-core.js';
import { openWeek, openHistory } from '../fitness/history.js';
import { Tile, weekData, ago, plural } from '../fitness/parts.js';
import { NudgeButton } from '../fitness/nudges.js';
import { nextUp, whenText } from '../fitness/plan.js';
const openFitnessProgress = lazyOpen(() => import('../fitness/progress.js'), 'openFitnessProgress');
import { GoalsBody, openGoalEditor } from './goals.js';

export function Fitness({ s }) {
  const now = useNow(60000); // (also moves the Nudges count on as each time passes)
  const f = s.fitness;
  const a = f.active;
  // The next workout: from your planned days if you've planned any ("Up next" today, otherwise its day and date)
  const nu = nextUp(s, now);
  const next = nu?.r || nextRoutine(s);
  const wk = weekData(s, now);
  const last = history(s)[0];
  const goals = s.goals.filter((g) => S.goalProgress(g, s).pct < 1).length;
  const month = f.workouts.filter((w) => w.start > now - 30 * 864e5).length;
  const startBtn = html`<div class="fx-title-btns"><${NudgeButton} s=${s} /><button class="icon-btn accent" aria-label="Start an empty workout" onClick=${() => startWorkout()}>${Icon.plus()}</button></div>`;

  return html`<${Page} title="Fitness" titleRight=${startBtn}>
    <${StartCard} a=${a} next=${next} when=${nu && !nu.today ? whenText(nu.k, now) : 'Up next'} s=${s} />

    <div class="fx-tiles-grid">
      <${Tile} icon=${Icon.calendar()} color="#30D158" title="This week" value=${plural(wk.list.length, 'workout')}
        sub=${wk.streak ? `${plural(wk.streak, 'week')} in a row` : `${wk.sets} sets · ${wk.mins} min`} onClick=${openWeek} />
      <${Tile} icon=${Icon.dumbbell()} color="#3B9BFF" title="Routines" value=${f.routines.length ? `${f.routines.length} saved` : 'None yet'}
        sub=${f.routines.length ? (next ? `Next: ${next.name}` : '') : 'Pick a starter plan'} onClick=${f.routines.length ? openRoutines : openProgrammes} />
      <${Tile} icon=${Icon.clock()} color="#FF9F0A" title="History" value=${plural(f.workouts.length, 'workout')}
        sub=${last ? `Last: ${ago(last.start, now).toLowerCase()}` : 'Nothing logged yet'} onClick=${openHistory} />
      <${Tile} icon=${Icon.search()} color="#BF5AF2" title="Exercises" value=${String(EXERCISES.length + f.custom.length)}
        sub="How-to and muscles" onClick=${openLibrary} />
      <${Tile} icon=${Icon.progress()} color="#FFD60A" title="Progress" value=${plural(month, 'workout')}
        sub="last 30 days · charts" onClick=${openFitnessProgress} />
      <${Tile} icon=${Icon.goals()} color="#FF375F" title="Goals & habits" value=${goals ? `${goals} active` : 'None yet'}
        sub=${goals ? 'Tick off habits and track targets' : 'Set goals for 2027 or any date'} onClick=${openGoals} />
    </div>
  <//>`;
}

// The big card: resume the workout in progress, or start the routine that's next (or an empty one)
function StartCard({ a, next, when, s }) {
  if (a) return html`<button class="card fx-live tap" onClick=${openLogger}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${a.name}</span><span class="row-sub">In progress · <${Elapsed} start=${a.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;
  // Renu can build a workout from a description (same rules as Build it with Renu on New routine)
  const canAsk = renuOpen() && !s.bot?.blocked && !(S.ageOf(s.profile) != null && S.ageOf(s.profile) < 18) && !!s.bot?.agreedAt;
  return html`<div class="card fx-hero">
    <span class="fx-hero-k">${next ? when : 'Ready when you are'}</span>
    <b>${next ? next.name : 'Start a workout'}</b>
    <span class="fx-hero-s">${next ? `${plural(next.ex.length, 'exercise')} · ${next.ex.slice(0, 3).map((e) => exById(e.x, s).n).join(', ')}${next.ex.length > 3 ? '…' : ''}` : 'Add exercises as you go, or pick a routine.'}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${() => startWorkout(next)}>Start Workout</button>
      ${canAsk && html`<button class="btn fx-hero-btn renu" onClick=${() => openRoutineEditor()}>${Icon.sparkle()} Build With Renu</button>`}
    </div>
  </div>`;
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
