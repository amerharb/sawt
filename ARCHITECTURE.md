# How a sawt app is built

The [README](README.md) covers the workspace: what the apps are, how to run
them, how each one deploys. This file covers the part that is the same in all
of them — the shape every learning app has, the code they share, and the
conventions that make a new one a day's work rather than a rewrite.

**Colour is the example throughout.** It is the smallest complete app: fifteen
colours, six spoken languages, no maps and no anthems. Everything here is true
of the others; where an app differs, it says so.

---

## 1. What every app is

Point at a thing, hear its name in the language you are learning, then find it
by ear. That is the whole product, and it has three modes.

**Learn** — the default. The board is a grid of cards; tapping one plays its
name and writes it in the display. Nothing is scored, nothing is hidden.

**Game** (🕹️) — the same board, but a name is spoken and you tap the card it
belongs to. 👍 correct, 👎 wrong, 🤷‍♂️ gives up and reveals. A round ends when
it has asked its targets; game mode stays on so ▶️ can deal another.

**Courtyard** (🏟️, inside game mode) — the same round, on two devices at once,
against a friend. The board and every verdict come from
[saha](#11-the-courtyard-userace-and-saha); the first correct tap wins the card.

The app bar carries four segments, right to left: the **toolbar** (🕹️, 🔊,
the sound picker, ⚙️), the **display** (what was just spoken), and — in game
mode only — the **score** and the **round actions**. Narrow screens stack them
top to bottom in the same order, so the buttons pressed during a round end up
nearest the board.

---

## 2. An app, file by file

```
apps/color/
├─ public/
│  ├─ sound/lang/<language>/<code>.aac    the words
│  ├─ sound/fx/*.aac                      correct, wrong, giveup, complete, stopped, taken
│  ├─ favicon.svg · manifest.json · robots.txt
├─ src/
│  ├─ App.tsx            the whole app: state, wiring, board
│  ├─ App.css            the board's own layout
│  ├─ index.css          everything else, including the shared 🏟️ styles
│  ├─ colors/            the content: Color.ts + one file per colour
│  ├─ i18n/              en.json … zh.json + index.ts (translator)
│  ├─ settingsStore.ts   the Settings type, defaults, localStorage, theme
│  ├─ SettingsPanel.tsx  ⚙️ — every choice the app offers
│  ├─ GameHud.tsx        a two-line re-export of the shared HUD
│  ├─ useAudio.ts        one <audio> element, mute, the fx sounds
│  ├─ audioCache.ts      this app's IndexedDB database
│  └─ index.tsx          mount
├─ vite.config.ts        port 3000, __APP_VERSION__ from package.json
├─ vercel.json           framework + output dir (and any host redirect)
└─ README.md             what this app teaches, and its own history
```

`App.tsx` is deliberately one file. It holds the settings state, the content
lists, the two hooks (`useGame`, `useRace`) and the board, in that order, so a
reader follows the data downwards without jumping between files. Colour's is
~540 lines; Flag's is ~760, most of it a list of two hundred imports.

**Why some things are shared and some are not.** `useAudio`, `settingsStore`
and `SettingsPanel` read as near-copies across the apps, and they stay
per-app: each has diverged enough — Anthem plays clips with start/end windows,
Verb has a moment switch, Map has zoom-to-fit — that merging them would mean a
parameter for every difference. `audioCache.ts` is per-app for a harder
reason: each app owns its own IndexedDB database, so one app's 🗑️ must not
clear another's sounds while they share `localhost` in development.

---

## 3. Content: an item

Every app teaches a list of items, and an item is always the same shape:

```ts
// apps/color/src/colors/f00.ts
export const red: Color = {
	code: 'f00',
	name: { en: 'Red', ar: 'أحمر', de: 'Rot', sv: 'Röd', uk: 'Червоний', he: 'אדום' },
}
```

The **code** is the item's identity everywhere: the sound file's name
(`/sound/lang/en/f00.aac`), the value in a share link (`?i=f00,0f0`), what
travels to sada and saha. Codes are lowercase letters, digits and hyphens —
that is not style, it is what the two servers accept.

The **name** is a record keyed by *sound* language. It is what the display
shows and what `sortMode: 'name'` sorts by.

`beta?: true` keeps an item out of production builds — see
[§8](#8-beta-what-is-not-ready-yet).

One file per item, one item per file, named for the code. Colour's codes are
three channel digits (`f00` is red, `808` purple); Flag and Map use ISO 3166
alpha-2; Week uses `1`–`7` for the days, `m1`–`m12` for the months and
the season itself (`winter`); Number `0`–`20`; Verb the verb itself (`eat`).

---

## 4. Sound

Every spoken word is one AAC file at a path built from the code:

```
public/sound/lang/<sound language>/<code>.aac      red in Swedish → lang/sv/f00.aac
public/sound/fx/<name>.aac                         correct · wrong · giveup · complete · stopped · taken
```

Apps that have more than one *kind* of sound extend the path rather than the
convention: Verb inserts the moment (`lang/en/did/eat.aac`), Anthem drops the
language entirely (`sound/instrument/<code>.aac`, plus `vocal/` and `choral/`)
because an anthem is a rendering, not a translation. Anthem alone versions its
files: each carries its hash as `?v=`, so a changed recording is a new url and
`cacheVersion` stays put.

Recordings are made with edge-tts (`tools/regen-audio.py` in the apps that
have one). It is **non-deterministic**: the same script run twice gives
different bytes, so a checksum proves nothing and the only real verification
is listening.

**The cache.** `audioCache.ts` calls `createAudioCache(dbName, cacheVersion)`
from `@sawt/audio-cache`, which stores blobs in IndexedDB — playback reads
from there and falls back to the network, which is also what makes the app
work in Safari's Lockdown Mode. Two rules:

- **Flight mode** (✈️ in ⚙️) downloads everything currently visible, and
  anything that becomes visible while it is on.
- **`cacheVersion`** is the only way to replace a file that already exists at
  the same path. Re-record `f00.aac` and every cached copy is stale; raising
  the number retires the old database. One raise per version, not per edit.

---

## 5. The shared packages

`packages/` ships TypeScript source rather than a build — Vite transpiles it
with the app that imports it, so there is no build step to keep in sync. Apps
import them directly (`from '@sawt/game'`), never through a local re-export.

| package | what it is |
| --- | --- |
| `@sawt/audio-cache` | `createAudioCache(db, version)` → the IndexedDB store |
| `@sawt/feature-flags` | `isVisible`, `SHOW_BETA`, the `VITE_SHOW_BETA` gate |
| `@sawt/game` | `useGame`, `useRace`, the HUDs, the feedback and sign-in sheets, and the sada, saha and baab clients |
| `@sawt/order` | `shuffle`, `sortByCodeOrName` |
| `@sawt/ui` | `useFitText`, `useCopyLink` + `COPY_ICON` |
| `@sawt/url-state` | `readUrlParams`, `writeUrlParams`, `hiddenFrom` |
| `@sawt/world` | six continents, nineteen regions, and the grouping helpers |

Every app must declare the packages it uses as real dependencies in its own
`package.json`. That graph is how Vercel decides which projects a commit
affects — a package imported but not declared would leave apps un-rebuilt when
it changes.

---

## 6. Settings, storage and links

`settingsStore.ts` owns one type and one localStorage key:

```ts
export type Settings = {
	theme: Theme,                 // system · light · dark
	uiLanguage: UiLanguage,       // the interface, independent of the sound
	hiddenLanguages: Language[],  // empty means show everything…
	hiddenColors: string[],       // …so new content is visible by default
	flightMode: boolean,
	sortMode: SortMode,           // code · name · random
	randomOrder: string[],        // frozen, and covers hidden items too
}
```

Everything is stored as **one JSON blob** under a single key
(`color:settings`), so a new setting never needs a new storage key or a
migration. Hidden-by-exception is deliberate: a newly added colour appears for
everyone who has ever used the app, rather than staying invisible because
their saved settings predate it.

**URL parameters** are the shareable form of the same state, read by
`@sawt/url-state` and validated against what the app actually has — anything
unusable is *ignored*, never applied, so a mistyped code cannot leave a child
with a blank screen:

| | |
| --- | --- |
| `i` | items shown — `?i=f00,0f0,00f` |
| `s` | sound languages, **first one selected** — `?s=de,en` |
| `l` | interface language — `?l=ar` |
| `t` | theme — `system` · `light` · `dark` |
| `room` | a courtyard's six digits — `?room=350895` |

🔗 in ⚙️ writes one of these for what is on screen right now. Two things are
left out on purpose: `i` when nothing is hidden, and `t` for `system` —
"follow the device" is not a choice worth pinning on someone else's screen.

---

## 7. Two languages, always

Every app separates the **interface language** (button labels, ⚙️, tooltips)
from the **sound language** (what the item is called). A child can read the
app in Arabic while learning colours in Swedish.

The interface lives in `src/i18n/*.json` — flat `"key": "text"` dictionaries,
one per language, plus `index.ts` with `translator(lang)`. The lookup falls
back twice: the chosen language, then English, then the key itself. That last
step is load-bearing — `errorText` in the courtyard uses "did the translator
hand the key back?" to tell a message it knows from one it does not.

`languageName(t, code, native)` names a *content* language in the interface
language ("Arabic" / "Arabisch"), falling back to its own native spelling.

Colour ships eight interface languages (en ar de el sv th tr zh) and six sound
languages; Week has a ninth interface dictionary (Hebrew). Adding a key means
adding it to every dictionary in that app — `en.json` is the full key set.

The page says which interface language it is in: `usePageLanguage` (in
`@sawt/game`) sets `<html lang>` to it, and again whenever it changes, so a
screen reader speaks Arabic in an Arabic voice and a browser's translation
starts from the right language — every `index.html` is served as
`lang="en"`. It sets the language only, never the direction: boards,
toolbars and panels keep their layout in every language, and `dir` goes to
the parts that read in it — the sheets, and Week's and Anthem's board.

---

## 8. Beta: what is not ready yet

```ts
export const flagOfNowhere = { code: 'xx', name: {…}, beta: true }
```

`isVisible(item)` from `@sawt/feature-flags` filters those out of production
builds and keeps them in dev ones. `SHOW_BETA` is true when
`import.meta.env.DEV` or the build was made with `VITE_SHOW_BETA=true`, so a
preview deploy can show everything.

It applies to anything with the field: an item, a language, an anthem type, a
home-page tile. The rule is that an unfinished thing is *visible while
developing and absent in production* — never half-drawn in front of a child.

---

## 9. The game: `useGame`

The app hands `useGame` the pieces only it knows, and gets back the round.

```ts
const game = useGame<Color>({
	canPlay: LANGUAGES.length > 0 && COLORS.length > 0,
	buildBoard: () => shuffle(COLORS),          // the board for a new round
	promptUrl: c => colorUrl(c.code),           // what to play for an item
	preload: async urls => { await ensureCached(urls) },
	audio,                                      // play, stop, fx, unlock
	mode: lang,                                 // labels the round in its result
	app: 'color',                               // the collector's slug
	roundSize: settings.roundLength,            // 0 or absent = the whole board
	enterOnMount: Boolean(INVITED_TO),          // a ?room= link opens game mode
	onRoundStart: () => setName(''),
})
```

Back: `gameOn`, `board`, `target`, `solved`, `wrongGuesses`, `gaveUpCodes`,
`mistakes`, `giveUps`, `total`, `elapsedMs`, `preparing`, `feedback`,
`results`, and the verbs — `enterGame`, `startRound`, `stopRound`,
`exitGame`, `guess`, `giveUp`, `replay`, `sweepSolved`.

Three details that are easy to get wrong:

- **🕹️ enters game mode without starting a round.** The board shows and the
  clock reads 0; ▶️ deals the first round. That pause is where pre-round
  settings live.
- **`preparing`** is true while the round's sounds are being cached. The
  toggle shows ⏳ and the whole thing is guarded by `try/finally`, because a
  hung IndexedDB request once left an app on ⏳ until reload.
- **`total`** is the score's denominator: `min(roundSize, board length)`,
  frozen when the round starts so a mid-round settings change cannot bend a
  running round.

A second prompt type is supported for apps whose prompt is not a URL: Anthem
passes `useGame<Country, Clip>` plus `urlsOf`, because a clip can be a window
into a shared recording, or a synthesized score with no file at all.

---

## 10. The board

The board renders from one array and four booleans per card. Colour:

```tsx
{board.map(c => {
	const isGivenUp = !racing && game.gameOn && game.gaveUpCodes.includes(c.code)
	const isSolved  = (racing || game.gameOn) && solved.includes(c.code) && !isGivenUp
	const isWrong   = (racing || game.gameOn) && wrongs.includes(c.code)
	…
})}
```

`solved` / `wrongs` are the *merged* view — the solo game's when playing
alone, the room's when racing — which is what keeps one board serving all
three modes. A settled card wears 👍 (or 🤷‍♂️), and in a courtyard the winner's
animal in the opposite corner.

---

## 11. The courtyard: `useRace` and saha

`useRace` is `useGame` turned inside out. Where `useGame` *is* a state
machine, `useRace` **receives** one: the server owns the board, the order and
every verdict, and this hook holds a socket and speaks each target aloud in
whatever language this child chose. That asymmetry is the only way two
children hearing different languages can play the very same round.

```ts
const race = useRace({
	app: 'color',
	playable: () => COLORS.map(c => c.code),  // what this child can hear
	promptUrl: colorUrl,                      // (code, sound?) — honour the room's
	preload, audio,
	mode: lang,                               // posted as `race:<mode>`
	sound: lang,                              // what a host may hold the room to
	roundSize: settings.roundLength,          // Flag and Anthem pass theirs
})
```

Rules worth knowing before touching it:

- **The wire carries only item codes.** The server has no idea whether `f00`
  is a colour, a flag or a verb.
- **A room can be held to one sound** — the *host's own*, never a nominated
  one, so the board can never be dealt for a sound nobody has. When held, the
  audio *and* the name on the display follow the room: a race heard in Arabic
  whose display read "Blå" would hand the answer to whoever can read.
- **A sound id is lowercase, digits and hyphens.** Anthem's renderings travel
  kebab-cased (`introInstrument` → `intro-instrument`), Verb sends a pair
  (`en-did`). Every id is read back through the app's own list, so one no
  build knows names nothing rather than putting a stranger's word on screen.
- **A wrong tap locks the player for two seconds on the server**, while the
  client greys only the card that was tapped.
- **Nothing appears unless it is configured and answering.** `VITE_SAHA_ENABLED`
  and `VITE_SAHA_URL` in the app's committed `.env`, a `/health` probe cached
  ten minutes, and a version rule: the server must report `MIN_SAHA_VERSION`
  or above **and the same major**, since a major is the number that changes
  when the wire does. A server that fails either test leaves 🏟️ simply absent,
  the same as one that is down — being ahead is not the same as being
  compatible.

Kid-safety is a property of the design, not a setting: no accounts, no names,
no free text between children. A room is six digits; a player is an emoji
chosen by *index* from a palette the server owns.

---

## 12. The state machine

One game, two machines. The solo game is `useGame`'s own. The courtyard's
belongs to saha and arrives over the socket as `phase`; `useRace` only
mirrors it. The doors on the action bar decide which one is driving the board.

### Alone: `useGame`

```mermaid
stateDiagram-v2
    direction LR
    [*] --> learn
    learn --> ready : 🕹️ enterGame, or a ?room= link
    state "game mode" as game {
        direction LR
        ready --> preparing : ▶️ startRound
        preparing --> round : sounds cached, or not
        round --> round : 👍 guess, 🤷‍♂️ giveUp
        round --> ready : last target, or ⏹️ stopRound
    }
    game --> learn : 🕹️ exitGame
```

- **learn** — game mode off. A tap on a card plays it; nothing is scored.
- **ready** — game mode on, no round running. ▶️ deals one; 🕹️ leaves. The
  settings that shape a round — the sound language, which languages and
  items are in the pool, the round length — are open here and shut in
  *preparing* and *round*. The interface language, the theme and flight mode
  are never shut in any state: they shape the screen, not the round.
- **preparing** — ⏳ while the round's sounds are cached. A cache that fails
  still leads to `round`; the prompts then play from the network.
- **round** — a target is set and the clock runs. Each 👍 or 🤷‍♂️ moves to the
  next target; the last one, or ⏹️, ends the round and posts it.

Four states, not five: a finished round does not need a state of its own.
After a round, *ready* shows the score, the frozen clock and the 👍 and 🤷‍♂️
marks until the next deal, and before the first round it shows zeros — but
every edge out of it is the same either way, and so is what a child may
touch. What differs is a **result on the board**, which is data about the
last round, not a state of the machine.

No variable holds the state today. Each one is read off a combination:

| state | read from |
| --- | --- |
| learn | `gameOn` false |
| ready | `gameOn`, `target === null`, not `preparing` |
| preparing | `preparing` |
| round | `target !== null` |

Two facts ride alongside, both about the result rather than the state:

- **A result is showing** — `solved` or `targets` non-empty, `endedAt` set.
  The `total` getter reads it to decide whether the score's denominator
  follows the round-length setting (no result) or stays frozen at the last
  round's (result showing). Today it is inferred from "nothing played yet";
  one explicit flag would say the same thing without the inference.
- **How the round ended** — ran out, or ⏹️. sada hears about the edge into
  *ready* from *round* and nothing else, and can only tell the two apart by
  `solved === total`. It never hears about entering game mode, nor a round
  dealt and abandoned. The edges are the events worth naming: *round
  started*, *round ended*, *round stopped*.

Naming the four states in the hook, keeping the result beside them as a
flag, and posting the edges by name is the next step.

### Together: `useRace`

```mermaid
stateDiagram-v2
    direction LR
    [*] --> off
    off --> connecting : 🏟️ create, 🔢 join
    off --> connecting : reload with a seat: resume
    connecting --> room : welcome
    connecting --> off : refused at the door
    connecting --> lost : the seat did not come back
    state "in a room" as room {
        direction LR
        lobby --> dealing : host ▶️ start
        dealing --> playing : go
        playing --> playing : target, scored, wrongTap, skipped
        playing --> finished : roundEnded
        finished --> dealing : host ▶️ start
    }
    room --> off : 🚪 leave
    room --> connecting : socket dropped: resume, three tries
    room --> lost : the server closed the courtyard
    lost --> off : dismiss
```

- **off** — not in a room. Both doors show.
- **connecting** — the socket is open and the first message (`create`, `join`
  or `resume`) is out. `welcome` lands at whatever phase the room is in — a
  resume can arrive mid-round. A refusal (the animal already worn, the room
  full, the round started, a seat the server no longer knows) closes the
  socket and steps back to *off*, keeping the reason for the join sheet.
- **lobby → dealing → playing → finished** — the server's phases, verbatim.
  Only the host's ▶️ moves the room on, from *lobby* or *finished*; the
  `roundEnded` that closes a round is what posts it to sada, as `race:<mode>`.
  When the host leaves, the player who has been there longest becomes host.
- **lost** — the socket went and did not come back within three tries, or the
  server closed the room. The app says so and falls back to playing alone;
  dismissing it is *off*.

`race.on` is every phase but *off* and *lost*. The apps also derive `racing`,
which is `on` minus *connecting* and *lobby*: the board follows the room only
once a round has been dealt, and shows the solo game's marks until then.

The room sheet is a layer of UI state on top of this, not a phase: it opens
for each `phase@room` until dismissed, hides itself while *playing*, and
comes back by itself when the round ends. Outside a room the same slot holds
the join keypad.

### Where they meet

The doors sit on the game-mode bar, so a room is only ever opened from game
mode; an invite link enters game mode first (`enterOnMount`) and then knocks.
While `race.on`, the room's score and action cluster replace the solo ones —
one cluster with a conditional spread, not two conditional siblings, because
React remounts a sibling that comes and goes and the courtyard would lose its
state with it. Both machines post to sada at the same kind of edge: a round
ending — *round → ready* alone, `roundEnded` in a room.

That seam is closed. The doors used to show in *round* too, and 🏟️ did not
stop the round it was pressed in: the solo clock kept running under the lobby
with its ⏹️ hidden behind the room's cluster, and 🚪 handed the child back a
round that had been ticking the whole time. Of the two ways out — the doors
belong to *ready* only, or opening a room ends the round — it is the first.
**🏟️ and 🔢 are disabled while `game.roundOn`**, so the only edge into a room
starts from *ready*, which is one less thing for the machine to explain.

Nothing leaves the action bar on the way into a room either. ▶️ and ⏹️ are
two buttons rather than one that changes its face, and 🧹 stays: a control the
child may not use right now is drawn disabled, never removed. In a room ▶️
belongs to the host and ⏹️ to nobody — stopping would stop everyone's round —
and both sit there greyed to say so. The two exceptions are week and map,
which have no 🧹 in any state, because a week's board order *is* the content
and a map is not a grid.

That also makes this section easier to write: *ready* and *round* used to
differ by what one button meant, where now each state simply lists which
buttons are live.

The keypad follows by derivation rather than by an effect: `mode` is
`'joining'` only when no round is on, so a round starting while the digits are
half typed simply closes the sheet, and ending the round brings it back with
those digits still in place. Nothing is reset and no state is switched off
behind the child's back.

The same rule of thumb reads across to the room, and this is where it was
finally made to. Alone, the sound language is open in *ready* and shut in
*round*. In a room it used to be shut in every phase, because the app-bar 🔊
was disabled by `race.on` as a whole: the phases said where it could open —
*lobby* and *finished* are the room's *ready* — but the wire did not carry
the change, since saha learnt a child's codes once, at `create` or `join`.
saha 0.6.0 added `retune`, the gate is `race.roundOn` now, and one sentence
covers both machines: shut while a round is being dealt or played, open
between them.

---

## 13. The collector: sada

`packages/game/src/sada.ts` posts finished rounds and language switches to
[sada](https://github.com/amerharb/sada), gated exactly like saha:
`VITE_SADA_ENABLED` + `VITE_SADA_URL`, `/health` probed at most every ten
minutes, every send fire-and-forget with `keepalive`. Four endpoints:
`POST /v1/events` — one anonymous `{ site: "<app>.sawt.info", kind: "open" }`
per page load, each app a site of its own as amerharb.com and
palestinethanksyou.com are, posted by `postOpen` from each app's `index.tsx` at
module scope so
StrictMode's second mount cannot count it twice (sada 0.10.0 and up) —
`POST /v1/rounds`, `POST /v1/settings`, and `POST /v1/feedback` — a user
telling the developer something (`bug`, `add` or `other`, with a JSON object
of the app's own choosing, sada 0.7.0 and up), sent by the shared
`FeedbackSheet` that 💬 in every app's ⚙️ opens; the app hands it a
translator, its language lists and how an item is drawn, and styles its
class names in `index.css` the way it styles the 🏟️ sheet's. A courtyard
round posts like
any other, labelled `race:<mode>` so it can be told apart from a child
playing alone. Nothing in sawt ever *reads* from sada.

---

## 14. Sign-in: baab

`packages/game/src/baab.ts` is the client of
[baab](https://github.com/amerharb/baab), the family's passwordless sign-in,
gated by `VITE_BAAB_ENABLED` + `VITE_BAAB_URL` like the other two but with no
health probe: the first thing a page asks is `GET /v1/profile`, and its answer
— a profile, a 401, or silence — already says whether baab is up. Every
call carries `credentials: 'include'`.

The session is baab's httpOnly cookie for `.sawt.info`. The browser attaches
it to baab.sawt.info from any page under sawt.info, so a sign-in on one app is
a sign-in on all of them with nothing passed between them — and nothing about
it is ever kept in localStorage, not "in" and not "out": another app may have
changed it, so each page asks on load, and `useBaab` asks again when the tab
is looked at. Silence from baab reads as "signed out, for now". Preview builds on
`*.vercel.app` are a different site, so the browser withholds the cookie and
they run signed out.

`useBaab(app, wanted)` owns the session (`unknown` → `out` | `in` with the
profile), the outstanding email while a code is out, and the seven actions:
`knock` (`POST /v1/login`, which mails a six-digit code and a magic link that
lands back on `app` as `?login=<token>` — and sends `languages`, the
interface language the sheet is handed first and the browser's own list
after it, from which baab picks a new account's mail language), `enter`
(`POST /v1/verify`),
`leave`, `rename`, `setLanguage` (`PUT /v1/profile` with `{ language }`,
the language baab mails the account in — the sheet offers baab's
languages, `MAIL_LANGUAGES`, each named in itself), and the two that delete
the account, as baab ≥ 0.5.0
asks: `prove` (`POST /v1/sudo` with the account's email and
`delete_account`, which mails a code to it if it is this account's and
answers the same either way) and `erase` (the code to `POST
/v1/sudo/verify` for a one-use token, then `DELETE /v1/profile` with it in
`Sudo-Token`, which deletes the account and clears the cookie; the session
turns `out` only once baab says the account is gone). The token is taken out of the address bar before it is
spent, so a reload never replays it. `BaabSheet` is the one sheet every page
shows for all of this, handed `t` and `dir` and styled per app under
`baab-*`, like the feedback sheet. In an app, the way in is ⚙️'s fourth tab,
👤: `AccountSetting` says who is signed in, opens the sheet and signs out in
one tap — line icons: an arrow into and out of a box, and a person in a
circle for the profile — and the tab holds 🔗 and 💬 beside it. Every app
with a ⚙️ has it; the landing page has its own control at the top of the
page. The sheet asks before it deletes an account: a box of its own says
what goes and what stays, asks for the account's email, and unlocks its red
yes only with the six digits baab mails there — proof the inbox is at hand,
not only a signed-in browser. Under every view the
sheet links the privacy notice at sawt.info/privacy/<code> — in the
interface language where the notice is written in it (`/ar`, `/de`, `/sv`),
English (`/privacy/en`) otherwise, `/privacy` itself redirecting there; the pages are written from one template by
`apps/home/tools/privacy.mjs`, see home's README.
All of it is open to everyone since 0.49.0; `VITE_BAAB_ENABLED` alone turns
it off.

Signed in, an app's settings travel too. `useBaabSettings(app, session,
{ read, apply })` keeps them at `/v1/settings/{app}` — one object per app,
so two apps saving at once cannot overwrite each other — beside the app's own
copy in localStorage, which stays what it loads from. At sign-in the
account's copy wins, unless the account never saved for this app, when this
device's seeds it; after that each change the player makes is sent a moment
later (600 ms, so a run of taps is one save), and what came from baab is
never sent back; a tab looked at again asks again, unless a change of its
own is still on its way. Each app decides what travels and checks what comes
back against what its build knows, in its own `settingsStore.ts`
(`toSaved` / `fromSaved`): every preference but flight mode, which is the
device's — Week's first day, the round length in Flag, Map and Anthem, Map's
dealing and zoom, Anthem's display mode, Dino's board art — and beside them
the courtyard animal, `avatar`, which is the game package's. It holds baab's
copy while a round is in play or a room is open, and lets a shared link's
choices stand for the visit. The ref that names those choices is declared
ahead of the settings-load effect that fills it: declared after it, the
React Compiler's lint refuses the write that clears it.

---

## 15. The four repos

| repo | what it is |
| --- | --- |
| **sawt** (صوت, the voice) | this one — the apps, frontend only |
| **sada** (صدى, the echo) | rounds and language pings; Rust/Axum on Fly.io + Postgres, and its own dashboard |
| **saha** (ساحة, the courtyard) | the multiplayer rooms; Rust/Axum, no database, one machine |
| **baab** (باب, the door) | sign-in and the profile behind it; Rust/Axum on Fly.io + Postgres, the email kept only as a keyed hash |

saha must run on **exactly one** Fly machine (`fly scale count 1`,
`auto_stop_machines = 'off'`): rooms live in one process's memory, so a second
machine or a scale-to-zero sleep loses games.

---

## 16. Adding things

**An item** — one file in the content folder, one line in the app's
`ALL_*` list, one sound file per language, and a row in the app's README
table. It appears for everyone the moment it ships, because hiding is by
exception.

**A sound language** — add the code to the app's `Language` union
(TypeScript then points at every gap), add it to `LANGUAGE_DEFS` with its
native name, record every item, and add `language.<code>` to the i18n
dictionaries so it can be named in the interface.

**An interface language** — a new `src/i18n/<code>.json` with the full key
set from `en.json`, plus its entry in `UI_LANGUAGES` and the `UiLanguage`
union.

**A whole app** — copy the closest existing one, then:

1. `apps/<name>/package.json` with a unique `name` and the shared packages it
   actually imports, declared as dependencies.
2. `.env` with the sada (and, if it has a courtyard, saha) switch and URL.
3. `vercel.json`, a README with a version badge, and a tile in
   `apps/home/src/apps.ts` (`beta: true` until its subdomain answers).
4. A Vercel project — Root Directory, install command, domain. See the
   [README](README.md#deploying-one-vercel-project-per-app-one-repo).

---

## 17. Version, changelog, CI

**One version covers the repository.** All nineteen `package.json` files,
the lockfile and the eleven README badges carry the same number, and
[CHANGELOG.md](CHANGELOG.md) has one section per version.

The section for the version being worked on is `## [X.Y.Z] (unreleased)` with
its body inside an HTML comment — working notes, deployment pendings, and a
carried ledger of content state, traps and dead ends. Publishing turns that
comment into prose: a dated header, an intro, `### Added` / `### Changed` /
`### Fixed`, and visible deployment notes. The ledger **moves** to the next
version's unreleased section rather than being copied, so there is exactly one
copy of it in the file at any time.

**Every gate CI runs, in order** ([ci.yml](.github/workflows/ci.yml), Node 24):

```bash
npm ci                              # lockfile-strict
npm run typecheck                   # tsc --noEmit across every workspace
npx eslint . --max-warnings 26      # the ratchet: one more finding fails
npm test                            # vitest in packages/game and packages/world
npm run build                       # all eleven apps
```

The **26** is today's accepted `react-hooks/set-state-in-effect` debt, kept
visible as warnings; fixing some means lowering the cap so they cannot creep
back. It is three per learning app and always the same three — the cache
count on mount, the `?s=` one inside the settings effect, and the language
fallback — but two in Anthem, which has no sound language to fall back from,
so a new app raises the cap by three rather than diverging from its eight
siblings. Nothing else is in it: any other finding is a fix, not debt.

House style is enforced rather than agreed: tabs, single quotes, no
semicolons, trailing commas in multiline.

One trap worth carrying: a test that touches browser globals must declare
`// @vitest-environment jsdom`. Node 26 ships `sessionStorage` and CI's Node 24
does not, so the default node environment passes locally and fails there —
`NODE_OPTIONS=--no-experimental-webstorage` reproduces CI.
