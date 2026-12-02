# Renuvia design rules

One page, so every new screen looks like it belongs. Written from the choices made while building v70–v152.
When something new doesn't fit a rule, decide, then add the rule here.

## The feel

Calm, dark and premium. Quiet surfaces, colour only where it means something, gentle motion tied to a moment.
Nothing that looks playful or cheap.

## Never

- **Emoji as icons or decoration.** No emoji in labels, buttons, toasts, list rows, headings or share cards.
  Use the line icons in `Icon.*` (js/ui.js) or `GoalIcon`. (Emoji the *person* types, or reactions they send in
  Renu's chat, are theirs to use.)
- **Colour washes.** No gradient or tinted backgrounds filling a card. Cards are plain `var(--card)`.
- **Coloured pills or badges** for categories and labels. Write them as one grey line instead:
  `Health · Daily habit · Until end of 2027`.
- **Permanent glows.** A glow is only allowed for a moment (a tap, Renu thinking, a milestone), never always on.
- **Heavy text everywhere.** Extra-bold (800) is only for big numbers and page titles.

## Text

| Use | Size | Weight |
|---|---|---|
| Page title (large) | as `Page` | 800 |
| Section heading (`.group-h`) | 19px | 700 |
| Card title | 15–18px | 600 |
| Row title, body | 15–17px | 400–500 |
| Secondary line | 13–14px | 400, `var(--text-2)` |
| Hint, footnote | 12–13px | 400, `var(--text-3)` |
| Big numbers (stats, timers) | 22–40px | 700–800, tabular numbers |

- **Buttons are Title Case**: "Delete Goal", "Save as Routine", "Start Now" (small words a/as/to/of/and stay
  lowercase unless first).
- **Everything else is sentence case**: headings, titles, body. Status and mood labels are Title Case because
  they read like names: "Feeling Good", "Tough Day".
- UK English. "Cannabis", not "weed". "Cannabis free", no hyphen.

## Buttons

- **Main action**: soft white, `rgba(255,255,255,0.92)` with near-black text. One per screen at most.
- **Secondary**: glass, `rgba(255,255,255,0.08)` with a 0.5px light edge.
- **Destructive** (Delete, Discard): quiet grey text at the bottom (`.fx-discard`), red only when pressed.
  Confirm in a sheet.
- Soft corners: 14px on big buttons, 11px small, 10px chips.

## Icons

- Line icons only, in a 32–44px rounded box.
- Box colour: calm grey (`#AEB6C6` on a faint white fill) for most things; the blue-violet AI gradient box
  (`.ai-ic`) only for Renu-related or AI-native cards.
- Colour carries meaning only where it helps: muscle groups on exercises, mood colours on check-in dots,
  quit colours on streak cards.

## AI-native (Renu's look)

A dark card with a slow light moving round the edge, a faint aurora inside, blue (#5AC8FA) to violet (#A26BFF).
Class `.ai-card`.

- **Use it for**: Renu's tab and anything Renu made or does (Build with Renu, Write with Renu, Renu's take,
  Renu's chat widgets, the Start Workout card), and Find People.
- **Don't use it for** ordinary cards. (The Profile Progress card was tried AI-native and changed back.)
- Glass (frosted, `backdrop-filter`) only on Renu's tab and over its glows: chat bubbles, welcome tiles.

## Colour

- Background `--bg` #04060b, cards `--card` #10141d, separators `--sep`.
- Accent blue `--accent` #3B9BFF for links and selection. Green/red/orange only for meaning (done, delete,
  warning).
- Mood: `MOOD_COLORS` in content.js, shown clean and slightly softened (never mixed with grey).

## Motion

- Calm and slow. Ambient things (Renu's glows, the aurora) take 30–110 seconds to drift.
- Moments get a short glow or spring (a tap, a new milestone, a reply arriving).
- Everything respects reduced motion.
- On iPhone, never animate a scaling element that has `filter: drop-shadow` or `blur` (it clips to a square):
  put the glow on a separate element with a radial gradient.

## Layout

- Fitness and other big areas: a short stack of cards that each open their own screen. No hidden gestures.
- Sheets for detail and editing, with Done (right) and Cancel or Edit (left).
- Destructive actions at the bottom of a screen, never next to the main action.
