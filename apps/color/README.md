[![Version](https://img.shields.io/badge/version-0.65.0-blue.svg)](https://github.com/amerharb/sawt)
# Color

Small react project to show colors (as swatches) and display the color name in
the selected language. Sister project of
[Flag](../flag).

## Colors supported
| code | colour | | code | colour |
| --- | --- | --- | --- | --- |
| `f00` | Red `#FF0000` | | `f0f` | Magenta `#FF00FF` |
| `f80` | Orange `#FF8000` | | `f8c` | Pink `#FF80BF` |
| `ff0` | Yellow `#FFFF00` | | `840` | Brown `#804000` |
| `0f0` | Green `#00FF00` | | `000` | Black `#000000` |
| `088` | Teal `#008080` | | `888` | Gray `#808080` |
| `0ff` | Cyan `#00FFFF` | | `fff` | White `#FFFFFF` |
| `00f` | Blue `#0000FF` | | | |
| `80f` | Violet `#8000FF` | | | |
| `808` | Purple `#800080` | | | |

A code is three digits, one per channel, and each digit is a step on a five-level
ladder:

| digit | `0` | `4` | `8` | `c` | `f` |
| --- | --- | --- | --- | --- | --- |
| channel | `00` | `40` | `80` | `BF` | `FF` |
| | 0% | 25% | 50% | 75% | 100% |

This is deliberately **not** CSS's own three-digit shorthand, which repeats each
digit and so can only reach `00`, `44`, `88`, `CC`, `FF`. Half intensity would land
on `88` (136) rather than `80` (128) — grey would read warm rather than neutral,
and violet could not be the `#8000FF` it is meant to be. `cssColor` in
`src/colors/Color.ts` does the expansion, so the codes stay short and the colours
stay exact.

A note on the names, since they are not always a direct translation. Some
languages divide this range differently from English, and where a language has no
everyday word for a colour the loanword is used — `#00FFFF` is *Cyan* in German and
Swedish but *سماوي* ("sky-coloured") in Arabic, *Блакитний* in Ukrainian and *Camgöbeği*
("glass-blue") in Turkish, which are those languages' own basic terms for light
blue rather than for cyan.

The purple end of the palette is where this matters most. English stretches
"purple" across a range that Arabic, Ukrainian and Hebrew divide in two, so those
three carry different words for `#8000FF` and `#800080`:

| | `#8000FF` violet | `#800080` purple | `#FF00FF` magenta |
| --- | --- | --- | --- |
| Arabic | بنفسجي | أرجواني | ماجنتا |
| Ukrainian | Фіолетовий | Пурпуровий | Маджента |
| Hebrew | סגול | ארגמן | מג'נטה |
| German | Violett | Lila | Magenta |
| Swedish | Violett | Lila | Magenta |
| Spanish | Violeta | Morado | Magenta |
| Turkish | Menekşe | Mor | Fuşya |
| Portuguese | Violeta | Roxo | Magenta |

The distinction is spectral violet (`#8000FF`) against non-spectral purple
(`#800080`) — values the palette now hits exactly. German and Swedish keep *Lila*
for the purple rather than *Purpur*, which names a redder and more literary colour
than this swatch, and Spanish takes *Morado* over *Púrpura* for the same reason,
as Portuguese takes *Roxo*.

Portuguese is Portugal's, as Flag's is, said by the same voice: `#804000` is
*Castanho* rather than Brazil's *Marrom*, `#808080` *Cinzento* rather than
*Cinza*, and `#FF80C0` *Cor-de-rosa*. `#008080` is *Azul-petróleo*, the same
petrol blue German, Swedish, Arabic and Turkish name it after.

## Languages supported
Spoken (what you hear and guess):
- English
- Arabic
- German
- Swedish
- Ukrainian
- Hebrew
- Spanish
- Turkish
- Portuguese

The interface is separately available in eight languages: English, Arabic,
German, Greek, Swedish, Thai, Turkish and Simplified Chinese.

## URL parameters
For a shareable deep link. Every value is checked against what the app actually
has, and a parameter with nothing usable left in it is **ignored** rather than
applied — so a mistyped code cannot leave you with a blank screen.

- `i` — items: which colours are shown, e.g. `?i=f00,0f0,00f`
- `l` — interface language, e.g. `?l=ar`
- `s` — sound: which spoken languages are shown, the **first** selected, e.g. `?s=en,ar`
- `t` — theme: `system`, `light` or `dark`
- `room` — a courtyard's six digits, e.g. `?room=004271`. This is the link 🔗
  copies inside 🏟️: opening it lands on the join screen with the number already
  filled in. It is cleared from the address bar once you are inside, so a reload
  never points at a room that is over. The leading zeros are part of the code,
  so `?room=4271` is not the same room — it is not a room at all.

Example: `/?i=f00,0f0&s=de,en&l=de`

List order does not affect the on-screen order.

You do not have to build these links by hand: **🔗 in the settings panel copies a
link to what you are looking at now** — the visible colours, the spoken languages
with the selected one first, the interface language and the theme.

Two things are left out on purpose: `i` when nothing is hidden, because "everything"
is what the app shows anyway, and `t` for `system`, which means "follow the device"
rather than a choice worth pinning on someone else's screen.

## How it works
Pick a language from the dropdown in the top right, then click a color swatch to
hear its name spoken and see it written in that language. Click the swatch again
(▶ while it plays) to stop.

- App bar, right to left: the toolbar (🕹️ game, 🔊 mute, language, ⚙️), then
  in a round the round actions, the display and the score — the actions sit
  beside the toolbar so the two things pressed during a round are together.
  Narrow screens stack the bar instead: toolbar, display, score, actions.
- Mute (🔊/🔇, right of 🕹️): silences everything — names, game prompts and
  feedback sounds — until clicked again.
- Settings (⚙️ top right): theme (system / light / dark, system is the default),
  a language checklist and a color grid to show/hide anything on the main screen
  (with ✅/⬜ select-all/deselect-all buttons), a flight mode toggle (✈️), and
  cache info (🔊 count and a 🗑️ clear button), and under 👤 the account, 🔗 to
  copy a share link to the current settings and 💬 for feedback. Saved in
  localStorage, remembered between visits — and, signed in, kept by baab as
  well, so they follow the player to another device, the courtyard animal
  with them. Flight mode stays with the device: it is about this device's
  downloads.
- Flight mode (✈️): downloads all visible sounds into the browser's Cache Storage
  so they play offline; anything newly shown while it is on is downloaded right
  away. Turning it off keeps the cached files (🗑️ clears them).
- Game (🕹️ in the top bar): start a guessing game — a random color name is spoken
  and you tap the matching swatch (👍 correct, 👎 wrong). Stuck? The give-up
  button (🤷‍♂️) reveals it (tracked separately from mistakes). It runs through
  every visible color, with your progress (played,
  mistakes, give-ups, time) shown live in the app bar next to the round
  buttons. The prompted name is also written in the display segment (even
  while muted), and the 👂 button plays it again. When every color has been played the round is over — the clock
  freezes and the score stays — but game mode stays on: ⏹️ stops a round that is
  running and ▶️ starts the next, and pressing 🕹️ again leaves game mode. Theme and flight mode stay
  changeable mid-game; the language and color lists, and the selected
  language, are locked while a round is on and open between rounds (after ⏹️
  or when a round finishes). Needs at least one language and one color visible.
- Play together (🏟️ **the courtyard**, inside game mode): the same round, on two
  devices at once. Press 🕹️ first — a courtyard is a way of playing, so its two
  doors sit at the head of the round buttons rather than in the toolbar: 🏟️
  opens a room on the spot, 🔢 brings the keypad to type a friend's number
  into. Once you are in, they give way to 🚪 to leave and 🏟️ to bring the
  room's own sheet back — the digits, 🔗, the QR code, the hold switch and who
  is here — which also shows itself when a round ends.
  One child opens a courtyard and gets **six digits** — `004271` — which the
  other types in to come in; 🔗 copies a link that does the same thing from
  another house. The number is read out, so it is six digits rather than four:
  five hundred rooms in a million codes means guessing your way into somebody
  else's game takes about half an hour of solid trying, where four digits would
  take seconds. Type it on the keypad, on a keyboard, or on the number pad your
  phone raises by itself — and the Arabic-Indic digits (`٠٠٤٢٧١`) count as the
  same code, so it can be typed on the keyboard a child actually has. Everyone
  then picks an animal to be (no names, and the only thing anyone types is a
  number they were told). The host presses ▶️ and the same colour is asked of
  everyone at once: **the first correct tap wins it**, a wrong tap greys that
  swatch for you for two seconds, and 🤷‍♂️ is a *vote* — a target is only
  revealed when most of the room agrees. A won swatch keeps 👍 in its top
  corner and **the winner's animal in the other**, so a finished board reads
  as a record of the race: who took which colour, at a glance. A colour the
  room gave up wears 🤷‍♂️ and nobody's animal. Whoever wins the most colours gets 🏆;
  a tie is shared. If a tablet sleeps, its place and score are kept for a
  minute and it walks straight back in.
  **Whose language?** By default everybody hears the colour in **their own**
  selected language, so a child hearing Arabic and a child hearing Swedish can
  race the same round. The host can also hold the room to their own — 🔒
  *Everyone hears mine* — which turns the same board into a different game:
  not "find the red one" in the language you know, but in the one you are
  learning. The panel always says which it is (🔓 or 🔒 with the language
  named), and so does the join screen, before you go in. While a room is held,
  the name on the display follows the language being spoken rather than yours —
  otherwise it would give the answer away. Nobody's settings are changed:
  leaving the courtyard leaves you hearing whatever you chose. The switch is
  the host's alone and only between rounds, and a round keeps the language it
  started in even if the host walks out.
  Leaving game mode with 🕹️ leaves the courtyard too, and so does 🚪. A child
  who arrives on a friend's link is put straight into game mode with the
  keypad already filled in, so they never have to know to press 🕹️ first.
  Multiplayer only appears when the build has a courtyard to connect to
  (`VITE_SAHA_ENABLED` and `VITE_SAHA_URL` in `.env`) and it answers; otherwise
  the app is exactly the single-player app it has always been.
- First visit: the interface language comes from your browser's language settings
  (English if we have no dictionary for it), and the spoken language starts on that
  same language when we have sounds for it. Every spoken language is visible —
  nothing starts hidden.

## Feedback

💬 beside the share link in ⚙️ opens a sheet for telling the developer
something. A dropdown at the top says what kind of thing it is, and the
fields follow from that: **something is wrong** or **something to add** want
a title, and can carry a description, which interface language and which
sound it concerns (or all, or none in particular), which colours, and — for
an addition — a link to a file; **something else** is a message. An email
is optional throughout, for when an answer is wanted. The app adds its own
version and the languages it is set to, so nobody has to type those.

The sheet is its own view — ✕, Escape, or a click anywhere outside closes it
— and it appears only when the app has a collector to send to
(`VITE_SADA_ENABLED` and `VITE_SADA_URL`). What it sends goes to
[sada](https://github.com/amerharb/sada)'s `POST /v1/feedback`,
fire-and-forget like every other post there: "sent" means handed to the
browser, and the note under the thanks says so.

## How to contribute
### Media files
Each color has one sound file in AAC format per language, with the spoken color
name. Audio files live under `public/sound/lang/<lang>/<code>.aac`, for example
`public/sound/lang/en/f00.aac` for Red in English (the `<code>` is the color's
three-digit code, not its full hex).

### Coding
Color is an open source project built on Vite, React 19, TypeScript v6.x and
npm. All the code is Frontend, no backend needed.

To add a color:
1. Create `src/colors/<code>.ts` exporting a `Color` (`code`, `name`) with the
   name in every supported language.
2. Import it and add it to the `ALL_COLORS` array in `src/App.tsx`.
3. Drop the audio files at `public/sound/lang/<lang>/<code>.aac`.

To add a language:
1. Add its code to the `Language` type in `src/colors/Color.ts` — TypeScript will
   then point out every color file missing the new name.
2. Add it to the `LANGUAGE_DEFS` array in `src/App.tsx` and to `SPOKEN_LANGUAGES`
   in `src/settingsStore.ts`.
   Name it in each interface language too, as `language.<lang>` in every
   `src/i18n/*.json`, or the dropdown shows its own name among translated ones.
3. Add its voice to `VOICES` in `tools/regen-audio.py` and run
   `python3 tools/regen-audio.py <lang>`, which reads the names from the colour
   files and writes the audio at `public/sound/lang/<lang>/<code>.aac`.

A new colour is recorded the same way, one language at a time, with
`--only <code>`, so the other recordings are not re-rolled.

#### Setup environment
- Node 24 or above
- npm 9.x or above
- Install `npm install`
- Build: `npm run build` (output in `dist/`)
- Start dev server: `npm start`
- Preview production build: `npm run preview`

## Credits
### For sound
Color name pronunciations synthesized with Microsoft Edge neural
text-to-speech voices: English (Ava), Arabic (Amany), German (Katja),
Swedish (Sofie), Ukrainian (Polina), Hebrew (Hila), Spanish (Elvira), Turkish
(Emel) and Portuguese (Raquel), like the sister projects.
The game's correct/wrong feedback sounds are shared with the
[Flag](../flag) sister project.
