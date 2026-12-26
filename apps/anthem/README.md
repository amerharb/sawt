[![Version](https://img.shields.io/badge/version-0.66.0-blue.svg)](https://github.com/amerharb/anthem)
# Anthem

Small React project to play national anthems and guess the country. Pick an
anthem type (🎺 instrument, 🎤 solo, 👥 choir, or the melody played live from
notes), then listen and recognise the country.
Sister project of [Flag](../flag),
[Color](../color),
[Week](https://github.com/amerharb/week) and
[Number](../number).

## Countries supported
- Albania 🇦🇱
- Andorra 🇦🇩
- Argentina 🇦🇷
- Australia 🇦🇺
- Austria 🇦🇹
- Azerbaijan 🇦🇿
- Bangladesh 🇧🇩
- Belgium 🇧🇪
- Bolivia 🇧🇴
- Brazil 🇧🇷
- Bulgaria 🇧🇬
- Canada 🇨🇦
- Chile 🇨🇱
- China 🇨🇳
- Colombia 🇨🇴
- Croatia 🇭🇷
- Cuba 🇨🇺
- Czech Republic 🇨🇿
- Denmark 🇩🇰
- Ecuador 🇪🇨
- Egypt 🇪🇬
- El Salvador 🇸🇻
- Estonia 🇪🇪
- Finland 🇫🇮
- France 🇫🇷
- Germany 🇩🇪
- Greece 🇬🇷
- Guatemala 🇬🇹
- Haiti 🇭🇹
- Honduras 🇭🇳
- Hungary 🇭🇺
- India 🇮🇳
- Indonesia 🇮🇩
- Iran 🇮🇷
- Iraq 🇮🇶
- Ireland 🇮🇪
- Italy 🇮🇹
- Japan 🇯🇵
- Jordan 🇯🇴
- Kazakhstan 🇰🇿
- Latvia 🇱🇻
- Lebanon 🇱🇧
- Liberia 🇱🇷
- Luxembourg 🇱🇺
- Malta 🇲🇹
- Mexico 🇲🇽
- Moldova 🇲🇩
- Morocco 🇲🇦
- Myanmar 🇲🇲
- Netherlands 🇳🇱
- New Zealand 🇳🇿
- Norway 🇳🇴
- Oman 🇴🇲
- Pakistan 🇵🇰
- Palestine 🇵🇸
- Panama 🇵🇦
- Peru 🇵🇪
- Poland 🇵🇱
- Portugal 🇵🇹
- Puerto Rico 🇵🇷
- Qatar 🇶🇦
- Romania 🇷🇴
- San Marino 🇸🇲
- Saudi Arabia 🇸🇦
- Serbia 🇷🇸
- Slovakia 🇸🇰
- South Korea 🇰🇷
- Spain 🇪🇸
- Sweden 🇸🇪
- Switzerland 🇨🇭
- Syria 🇸🇾
- Thailand 🇹🇭
- Tonga 🇹🇴
- Tunisia 🇹🇳
- Turkey 🇹🇷
- Ukraine 🇺🇦
- United Arab Emirates 🇦🇪
- United Kingdom 🇬🇧
- United States of America 🇺🇸
- Uruguay 🇺🇾
- Vatican City 🇻🇦
- Venezuela 🇻🇪
- More to come, see How to contribute

## Anthem types
- 🎺 **Instrument** — the instrumental anthem
- 🎤 **Solo vocal** — the anthem sung by one singer in its native language
- 👥 **Choir** — the anthem sung by a chorus
- 🎼 **Notes (live)** — the melody synthesized in the browser from stored notes,
  a few hundred bytes of text instead of a recording

Each plays the whole anthem, its intro included, unless ⚙️'s 👂 skips that kind
of intro: three switches, 🥁 a drum roll, 📣 a fanfare and 🎻 a prelude, and a
kind switched off starts the anthem after it, whatever the type. The drum roll
starts off and the other two on.
They are kept with the other settings and follow a signed-in player, as is the
list of the four types above them in 👂: each with a checkbox and the number of
the countries shown that have it, an unticked type leaving the app bar's menu
and what ✈️ downloads — so the counts say what caching would take. The last type
ticked cannot be unticked, and a link to an unticked type shows it for that
visit. Until
0.65.0 there were also 🥁 **Intro**, the opening alone, and 🥁🎺 **Intro +
Instrument**, and 🎺 started after the intro. 🎤 and 👥 apply to countries with that kind of sung
recording, and 🎼 to those whose melody has been written out; a country without
the selected type is shown disabled rather than hidden.

## Interface languages
- English
- Arabic (عربي)
- German (Deutsch)
- Greek (Ελληνικά)
- Swedish (Svenska)
- Thai (ไทย)
- Turkish (Türkçe)
- Simplified Chinese (简体中文)

Every country's name is translated into all eight, so the cards read in
whichever one is selected. Any UI string missing from a translation falls back
to English.

## How it works
Pick the anthem type from the dropdown in the top right, then click a card to
hear that country's anthem. Each card shows either the country's **flag** or its
**name** — switch between them in settings.

### URL parameters
For a shareable deep link. Every value is checked against what the app actually
has, and a parameter with nothing usable left in it is **ignored** rather than
applied — so a mistyped code cannot leave you with a blank screen.

- `i` — items: which countries are shown, e.g. `?i=sy,iq`
- `l` — interface language, e.g. `?l=ar`
- `s` — sound: which anthem rendering plays — `instrument`, `vocal`, `choral` or
  `notes`. Anthem's sound is a single choice with nothing to hide, so this takes one
  value rather than a list. A link from before 0.65.0 with `intro` or
  `introInstrument` is passed over, and the app opens on `instrument`
- `t` — theme: `system`, `light` or `dark`
- `room` — a courtyard's six digits, e.g. `?room=004271`. This is the link 🔗
  copies inside 🏟️: opening it lands on the join screen with the number already
  filled in. It is cleared from the address bar once you are inside, so a reload
  never points at a room that is over. The leading zeros are part of the code,
  so `?room=4271` is not the same room — it is not a room at all.

Example: `/?i=sy,iq,se&s=choral&l=ar`

List order does not affect the on-screen order.

You do not have to build these links by hand: **🔗 in the settings panel copies a
link to what you are looking at now** — the visible countries, the rendering, the
interface language and the theme.

Two things are left out on purpose: `i` when nothing is hidden, because "everything"
is what the app shows anyway, and `t` for `system`, which means "follow the device"
rather than a choice worth pinning on someone else's screen.

- App bar, right to left: the toolbar (🕹️ game, 🔊 mute, language, ⚙️), then
  in a round the round actions, the display and the score — the actions sit
  beside the toolbar so the two things pressed during a round are together.
  Narrow screens stack the bar instead: toolbar, display, score, actions.
- Mute (🔊/🔇, right of 🕹️): silences everything — anthems, game prompts and
  feedback sounds — until clicked again.
- Settings (⚙️ top right): theme (system / light / dark, system is the default),
  interface language (👁️ English / عربي), how each card is shown (🏳️ flag or 🔤
  name), how the cards are ordered (⇵ 🌐 by code, 🔤 by name, 🎲 random),
  **round length** (🏁 10 · 20 · 50 · ∞), a country grid to show/hide countries
  (with ✅/⬜ select-all/deselect-all buttons and ➕/➖ menus that add or remove a
  whole group at once), a flight mode toggle (✈️), cache info (🔊 count and a 🗑️
  clear button), and under 👤 the account, 🔗 to copy a share link to the
  current settings and 💬 for feedback. Saved in localStorage, remembered
  between visits — and, signed in, kept by baab as well, so they follow the
  player to another device, the courtyard animal with them. Flight mode stays
  with the device: it is about this device's downloads.
- Round length (🏁): how many anthems one round asks before it ends — 20 by
  default, ∞ for the whole board. A round deals a hand of that size; the
  number can be changed in game mode between rounds, but not while one is
  running.
- Groups (➕/➖ beside the country grid): add or remove a whole set of countries
  in one tap — the six continents, or one of nineteen regions. The regions
  overlap on purpose and do not cover the world; they are a way of choosing,
  not a taxonomy.
- Flight mode (✈️): downloads all visible anthems to the cache; anything newly
  shown while it is on is downloaded right away. Turning it off keeps the cached
  files.
- Game (🕹️ in the top bar): start a guessing game — a random country's anthem is
  played and you tap the matching card (👍 correct, 👎 wrong). Stuck? The give-up
  button (🤷‍♂️) reveals it (tracked separately from mistakes). It runs through
  every visible country, with your progress (played, mistakes, give-ups, time)
  shown live in the app bar. ⏹️ stops a round that is running and ▶️ starts the next, and
  pressing 🕹️ again leaves game mode. Needs at least one country visible.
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
  number they were told). The host presses ▶️ and the same anthem plays for
  everyone at once: **the first correct tap wins it**, a wrong tap greys that
  card for you for two seconds, and 🤷‍♂️ is a *vote* — a country is only
  revealed when most of the room agrees. A won card keeps 👍 in its top corner
  and **the winner's animal in the other**. A country the room gave up wears 🤷‍♂️
  and nobody's animal. Whoever wins the most gets 🏆; a tie is shared. If a
  tablet sleeps, its place and score are kept for a minute and it walks
  straight back in. The board is dealt from the countries everyone in the room
  can actually play, and it is as long as the **host's** round length — the
  room keeps that number for every rematch, which is why the 🏁 buttons rest
  while you are in one.
  **Whose rendering?** By default everybody hears the anthem in **their own**
  selected rendering, so one child can be learning it from 🎺 the recording
  while another hears 🎼 the written melody. The host can also hold the room to
  their own — 🔒 *Everyone hears mine* — and the panel always says which it is
  (🔓 or 🔒 with the rendering named), on the join screen too, before you go in.
  Nothing on screen has to follow it here: a card is a flag or a name either
  way, and the display stays blank during a round so the anthem never gives the
  country away. Nobody's settings are changed: leaving the courtyard leaves you
  hearing whatever you chose.
  Leaving game mode with 🕹️ leaves the courtyard too, and so does 🚪. A child
  who arrives on a friend's link is put straight into game mode with the
  keypad already filled in, so they never have to know to press 🕹️ first.
  Multiplayer only appears when the build has a courtyard to connect to
  (`VITE_SAHA_ENABLED` and `VITE_SAHA_URL` in `.env`) and it answers; otherwise
  the app is exactly the single-player app it has always been.
- First visit: the interface language comes from your browser's language settings
  (English if we have no dictionary for it). All countries are visible.

## Feedback

💬 beside the share link in ⚙️ opens a sheet for telling the developer
something. A dropdown at the top says what kind of thing it is, and the
fields follow from that: **something is wrong** or **something to add** want
a title, and can carry a description, which interface language and which
rendering it concerns (🎺, 🎤 …) (or all, or none in particular), which countries, and — for
an addition — a link to a file; **something else** is a message. An email
is optional throughout, for when an answer is wanted. The app adds its own
version and the languages it is set to, so nobody has to type those.

The sheet is its own view — ✕, Escape, or a click anywhere outside closes it
— and it appears only when the app has a collector to send to
(`VITE_SADA_ENABLED` and `VITE_SADA_URL`). What it sends goes to
[sada](https://github.com/amerharb/sada)'s `POST /v1/feedback`,
fire-and-forget like every other post there: "sent" means handed to the
browser, and the note under the thanks says so.

## Bringing a country out of beta

A country added in bulk arrives with a recording and its names, and nothing else —
`beta: true` keeps it out of production until it has been worked through. **The
list is empty as of 0.58.0**, every country having been through these steps, but
the next bulk import will fill it again. Seven steps, in this order, because each
one settles a question the next depends on:

1. **A reference recording** — Wikipedia, the Commons category for the anthem,
   and the country's page on nationalanthems.info, so there is something
   authoritative to compare against.
2. **Listen to what the app already plays.** Length, where the music starts and
   ends, any internal silences.
3. **Find the intro.** `silencedetect` finds a gap if there is one, but a gap is
   not proof: several of these turned out to be strain boundaries inside the
   melody. Cut candidates and decide by ear.
4. **Find a melody source, and check its licence.** A monophonic MIDI is worth far
   more than a good-sounding arrangement — see `midi/README.md`. Public-domain
   files are committed; anything else stays local and gitignored, with only the
   transcribed notes shipping.
5. **Write the score.** Get the key from the *recording*, measured from
   fundamentals rather than a chroma histogram, which has misread one already.
   Transpose the source to match, set the tempo against the recording's length,
   and listen before accepting.
6. **Look for a sung recording.** 🎤 for one singer, 👥 for a choir. Public
   domain, or freely licensed with its credit added under Credits below, as the
   United Kingdom's 👥 is.
7. **Fetch the lyrics** with `tools/fetch-lyrics.py`. Do this last: it is
   independent of everything above, and its question is about the *poet*, not
   the recording.

Then drop `beta: true`.

**nationalanthems.info** is worth a look at steps 1, 4 and 6. It is the one
anthem site licensed CC BY 4.0 throughout, and its FAQ grants every anthem file
on it to anyone for any use, commercial or not. The exception is a file marked ©,
and as of 2026 that is St Barthélemy's alone. Three things to know before taking
anything from it:

- **A file used is credited** under Credits below, with a link to the country's
  page. That is the licence's condition and the site's own request.
- **About half its recordings are rendered, not played** — converted from MIDI or
  notation software. Each page names who made its file ("Special thanks to … for
  the music file"), and that name goes in the credit. Palestine's 🎺 is one of
  these, Keith Terrett's from Sibelius.
- **The licence covers the site's own work**: its files, sheet music,
  translations and notes. It does not cover the anthem underneath. The FAQ says
  anthems are in the public domain, but that does not settle a composition still
  in its own term. Greenland's is not settled; Iran's 🎼, read from the site's
  sheet, rests on Iranian law instead, as its words and recording do.

Each page's recording is at `https://nationalanthems.info/<code>.mp3`. The site
refuses a request that does not carry a browser's headers.

## How to contribute
### Media files
Audio lives under `public/sound/` as AAC, one file per recording, and each
recording is an object of the same shape in the country file — `hash`, `intro`
and, where there is an intro, `introType`. A country carries the ones it has:

- `instrument/<code>.aac` (`anthem.instrument`) — the **whole** instrumental
  recording, intro included, which 🎺 plays from start to end. `intro` (seconds)
  marks where the intro ends, nothing being split or trimmed at it: until 0.65.0
  it divided 🥁 from 🎺, and it is kept for the setting to play or skip the intro
- `vocal/<code>.aac` (`anthem.vocal`) — sung by one singer
- `choral/<code>.aac` (`anthem.choral`) — sung by a chorus

The 🎼 melody is a text file beside them, `public/melody/<code>.txt` — the
notes in the format `src/synth.ts` describes — with `anthem.score` holding its
tempo, its key and its hash. **An empty line splits the file**: the notes before
the first one are the intro, the notes after it the tune, and 🎼 plays both, as
🎺 plays a recording whole. A file with no empty line is all
tune. `score.introType` says what the intro is, as it does for a recording.
**A drum intro is not written into the melody**: where a recording opens on a
roll (Austria, Belgium, Egypt, Pakistan, the United Kingdom), its melody file has no
intro part, and 🎼 starts on the tune.

**Every file is versioned by its hash.** `hash` is the first twelve hex digits of
the file's SHA-256, and the app requests `…/<code>.aac?v=<hash>`, so a changed
file is a new url to every cache. After adding, replacing or trimming a file,
run `python3 tools/hash-sounds.py`; `--check` changes nothing and fails while a
hash is stale or a named file is missing. `cacheVersion` no longer moves for a
changed file.

The anthem's words, where they are carried, live outside the bundle at
`public/lyrics/<code>/<language>.txt` — one file per language, listed in
`anthem.lyrics`.

**Since 0.60.0, an anthem still in its author's term is carried by choice.**
Until then the app carried only music and words that were free: their authors
long dead, or the country's own law putting the anthem outside copyright, as
Iran's and Kazakhstan's do. Anthem sites treat national anthems as free to play,
and Anthem now does the same, so Qatar and Saudi Arabia are here though their
composers and poets are in term. That is a choice, not a licence, and each such
country file says so, with the term written out. Recordings are unchanged: a
recording is carried only if its performance is free, the Navy Band's or one
freely licensed, because that question is about the performers.

`tools/fetch-lyrics.py` fetches them from Wikisource. It works from an allowlist
rather than a blocklist: a country it has never been told about is refused, and
adding one means recording the author and their death year. A blocklist would
fail open — a country nobody thought about would sail through — whereas this way
adding a country forces someone to look the term up.

It also checks the stanza count. Several of these pages carry a whole poem when
the anthem is only its first stanza, which is exactly what the Czech act says of
*Kde domov můj*, so a page that comes back the wrong shape is rejected rather
than written.

### Coding
Anthem is an open source project built on Vite, React 19, TypeScript v6.x and
npm. All the code is Frontend, no backend needed.

To add a country:
1. Create `src/countries/<code>.ts` exporting a `Country` (`code`, `name`, `flag`,
   `nativeLanguage`, `anthem`) with the name in English and Arabic.
2. Set `anthem.instrument` to `{ hash: '', intro: 0 }`, and if the recording has
   a distinct intro, `intro` to the second it ends (e.g. `intro: 4.3`) with its
   `introType` — `drum`, `fanfare` or `prelude`.
3. Import it and add it to the `ALL_COUNTRIES` array in `src/App.tsx`.
4. Drop the audio at `public/sound/instrument/<code>.aac` (plus `vocal/` or
   `choral/<code>.aac`, with `anthem.vocal` or `anthem.choral`, if a sung
   recording is available).
5. Optionally write the 🎼 melody to `public/melody/<code>.txt` and set
   `anthem.score` (`tempo`, `key`, `hash: ''`), and `anthem.lyrics` with the
   languages whose words are on file. `midi/README.md` records where each
   melody was transcribed from and which sources are safe to redistribute.
6. Run `python3 tools/hash-sounds.py` to fill in the hashes.

#### Setup environment
- Node 24 or above
- npm 9.x or above
- Install `npm install`
- Build: `npm run build` (output in `dist/`)
- Start dev server: `npm start`
- Preview production build: `npm run preview`

### Deploying
Once a PR is merged to the main branch it is automatically deployed using the
Vercel integration tool with GitHub.

## Credits
### For information
- [nationalanthems.info](https://nationalanthems.info/) — anthem histories,
  composer and lyricist credits, sheet music and translations,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A source to check
  every country against; a recording taken from it is credited one by one
  below.

### For sound
- National anthem recordings: [Wikimedia Commons](https://commons.wikimedia.org/)
  public-domain uploads, including performances by the United States Navy Band
- 🎼 live melodies: transcribed to notes from public-domain or freely available
  MIDI and published scores — see `midi/README.md` for the per-country sources

Everything above is public domain and needs no attribution. These sources are
freely licensed but **not** public domain, so the credit below is a condition of
using them and has to travel with the app:

- 👥 United Kingdom —
  ["God Save The King (Royal Exchange 2022)"](https://commons.wikimedia.org/wiki/File:God_Save_The_King_(Royal_Exchange_2022).wav)
  by Alison Pope, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- 👥 South Korea —
  ["2018 애국가(합창) 1~4절"](https://gongu.copyright.or.kr/cntr/wrt/wrt/view.do?wrtSn=13211046&menuNo=300004),
  기증 안익태, 서울시립교향악단, 차웅, 서울시합창단, 박인영, 공유마당,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — the Seoul
  Metropolitan Chorus with the Seoul Philharmonic Orchestra; the intro, the
  first verse and the refrain, trimmed and mixed down to mono for the app
- 🎺 Palestine — "Fida'i", arranged and rendered by Keith Terrett (2023), from
  [nationalanthems.info](https://nationalanthems.info/ps.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); trimmed and mixed
  down to mono for the app
- 🎺 Chile —
  ["Gob 2022-2026 Material audiovisual Himno Nacional Orquestado"](https://commons.wikimedia.org/wiki/File:Gob_2022-2026_Material_audiovisual_Himno_Nacional_Orquestado.mp3),
  Gobierno de Chile, from its [digital kit](https://kitdigital.gob.cl/material-audiovisual),
  [CC BY 3.0 CL](https://creativecommons.org/licenses/by/3.0/cl/) — the
  government's official orchestral recording; trimmed and mixed down to mono
  for the app
- 👥 Chile —
  ["Gob 2022-2026 Material audiovisual Himno Nacional Cantado"](https://commons.wikimedia.org/wiki/File:Gob_2022-2026_Material_audiovisual_Himno_Nacional_Cantado.mp3),
  Gobierno de Chile, from the same kit,
  [CC BY 3.0 CL](https://creativecommons.org/licenses/by/3.0/cl/) — the same
  recording with a choir; trimmed and mixed down to mono for the app
- 👥 Azerbaijan — the state anthem on the
  [official website of the President of the Republic of Azerbaijan](https://president.az/en/pages/view/azerbaijan/symbols),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as the site's
  [about page](https://president.az/en/pages/view/site_info/about) licenses
  everything on it — Aydın Əzimov's arrangement for choir and orchestra; mixed
  down to mono and raised to the app's level
- 👥 Russia —
  ["Государственный гимн Российской Федерации"](https://commons.wikimedia.org/wiki/File:Russian_Anthem_chorus.ogg),
  the Presidential Orchestra of the Russian Federation under Pavel Ovsyannikov
  and the State Kremlin Capella under Gennady Dmitryak (2001), from
  [Kremlin.ru](http://flag.kremlin.ru/gimn/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — the official
  recording; the first verse and its chorus joined to the third verse's final
  ending, and mixed down to mono for the app
- 🎺 Scotland — "Flower of Scotland", rendered by Keith Terrett, from
  [nationalanthems.info](https://nationalanthems.info/sco.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); trimmed and mixed
  down to mono for the app
- 🎼 Scotland — the melody transcribed from the sheet on
  [nationalanthems.info](https://nationalanthems.info/sco.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to F major
- 🎼 Puerto Rico — the melody transcribed from the top line of the piano sheet
  on [nationalanthems.info](https://nationalanthems.info/pr.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to F minor
- 🎼 Bangladesh — the melody transcribed from the voice line of Johan
  Schoone's engraving, "My Golden Bengal (Amar Shonar Bangla)", from
  [Cantorion](https://web.archive.org/web/20111011014402/http://cantorion.org/music/3793/My-Golden-Bengal-%28Amar-Shonar-Bangla%29-Voice-Piano)
  (archived) and [Commons](https://commons.wikimedia.org/wiki/File:Amar_Sonar_Bangla_Music.svg),
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); corrected in
  three places where the recordings agree against it, and transposed to E♭
- 🎼 South Korea — the melody transcribed from the choir's soprano in
  ["2018 애국가 악보"](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13209175&menuNo=200019),
  기증 안익태, 박인영, 공유마당,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), its intro from
  the flute; checked against the sheet music on
  [nationalanthems.info](https://nationalanthems.info/kr.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to A♭
- 🎼 Ireland — the melody transcribed from the sheet music with Irish and
  English words on [nationalanthems.info](https://nationalanthems.info/ie.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); checked against an
  engraved score on Commons
- 🎼 Sweden — the melody transcribed from "Sång till Norden" on
  [nationalanthems.info](https://nationalanthems.info/se.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Albania — the melody transcribed from the sheet music with Albanian lyrics on
  [nationalanthems.info](https://nationalanthems.info/al.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to A♭
- 🎼 Andorra — the melody transcribed from the treble staff of the piano score on
  [nationalanthems.info](https://nationalanthems.info/ad.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Norway — the soprano of the four-part setting on
  [nationalanthems.info](https://nationalanthems.info/no.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); checked against
  Nordraak's 1864 manuscript on
  [IMSLP](https://imslp.org/wiki/Norsk_F%C3%A6drelandssang_(Nordraak,_Rikard)),
  public domain; transposed to E♭
- 🎼 Portugal — the melody transcribed from the sheet music with Portuguese lyrics
  on [nationalanthems.info](https://nationalanthems.info/pt.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); G♭ for G in two bars,
  as the band plays them
- 🎼 Iran — the melody transcribed from Sid Dabir's sheet music on
  [nationalanthems.info](https://nationalanthems.info/ir.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the top staff,
  transposed to A♭
- 🎼 Egypt — the top line of Sayed Darwish's "Bilady" in the piano arrangement on
  [nationalanthems.info](https://nationalanthems.info/eg.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Italy — the voice line of Maurizio Benedetti's revision of Novaro's score,
  from the sheet music on [nationalanthems.info](https://nationalanthems.info/it.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Chile — the chorus corrected from the voice line of Jo Hyo-roe's sheet
  music on [nationalanthems.info](https://nationalanthems.info/cl.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as decree 6476 of
  1980 has it
- 🎼 Azerbaijan — the voice line of the official score, in the Presidential
  Library's [*Azərbaycan: dövlət rəmzləri və atributları — Himn*](https://files.preslib.az/projects/remz/pdf/remz_himn.pdf),
  read with the help of the sheet music on
  [nationalanthems.info](https://nationalanthems.info/az.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Colombia — the soprano line of José Rozo Contreras's arrangement for
  mixed choir, the official version, edited by Juan Carlos Marulanda López for
  the Biblioteca Nacional de Colombia (2007), from
  [IMSLP](https://imslp.org/wiki/Himno_nacional_de_Colombia_(S%C3%ADndici,_Oreste)),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Cuba — the melody transcribed from the voice line of Jo Hyo-roe's sheet
  music on [nationalanthems.info](https://nationalanthems.info/cu.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); checked against the
  score in Law 128 of 2019 and transposed to E♭
- 🎼 Venezuela — the voice line of the 1947 official edition's reduction for
  voice and piano, from the Biblioteca Nacional de Venezuela's volume on
  [IMSLP](https://imslp.org/wiki/Gloria_al_Bravo_Pueblo_(Landaeta,_Juan_Jos%C3%A9)),
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- 🎼 Ecuador — the voice line of the Ministry of Education's 1957 booklet for
  voice and piano, from [IMSLP](https://imslp.org/wiki/Salve,_Oh_Patria_(Neumane,_Antonio)),
  public domain, read with the help of the sheet music on
  [nationalanthems.info](https://nationalanthems.info/ec.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to F

- 🎺 Tonga — "Ko e fasi ʻo e tuʻi ʻo e ʻOtu Tonga", arranged and rendered by
  Keith Terrett (2022), from [nationalanthems.info](https://nationalanthems.info/to.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); trimmed and mixed
  down to mono for the app
- 🎺 San Marino — the recording on
  [nationalanthems.info](https://nationalanthems.info/sm.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a rendering whose
  page names no maker; trimmed and mixed down to mono for the app
- 🎼 El Salvador — the rhythms and the interlude checked against the sheet
  music on [nationalanthems.info](https://nationalanthems.info/sv.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Moldova — the melody transcribed from the sheet music on
  [nationalanthems.info](https://nationalanthems.info/md.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 🎼 Myanmar — the voice line printed by the Embassy of Myanmar in Washington,
  from [Commons](https://commons.wikimedia.org/wiki/File:%27Gaba_Ma_Kyei%27_sheet_music.jpg),
  public domain in the United States; checked against the sheet music on
  [nationalanthems.info](https://nationalanthems.info/mm.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); transposed to F
- 🎼 Kazakhstan — the melody transcribed from the sheet music on
  [nationalanthems.info](https://nationalanthems.info/kz.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), Philip Schäfer's
  engraving, which is also on
  [Commons](https://commons.wikimedia.org/wiki/File:Kazakhstan_National_Anthem.png),
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); transposed
  to D minor
- 🎼 Saudi Arabia — the melody transcribed from the "orchestra basic line"
  written out at Radio Riyadh by Tarek Ali, on
  [nationalanthems.info](https://nationalanthems.info/sa.htm),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
