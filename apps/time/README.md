[![Version](https://img.shields.io/badge/version-0.65.0-blue.svg)](https://github.com/amerharb/sawt)
# Time

Learning to read a clock. Sister project of [Week](../week),
[Number](../number) and the other apps in this workspace.

Two clocks, each said aloud, and a game:

- **The analog clock** is set by tapping, not by dragging: the face is two
  rings, and each moves its own hand. Tap an hour number on the inner ring and
  the hour hand goes there; tap a minute on the outer ring and the minute hand
  does. A tap anywhere in a number's slice of the ring counts. The hour hand
  moves on with the minutes, as a real one does — at half past four it is
  halfway between the 4 and the 5. The minute moves in fives, the twelve
  places the minute numbers stand. The minute hand turns by the minutes, not
  the short way: 55 past to 5 past is fifty minutes back, anticlockwise most
  of the way round, and 5 to 55 the same forward, the hour hand drifting back
  and on with it — the hour it points to stays, as a tap on the minutes leaves
  the hour alone. The hour hand turns the short way, 12 to 1 a step on and 11
  to 9 two back; half the face either way, 1 to 7 or 6 to 12, goes on
  clockwise, as a clock does.
- **Each hand shares a colour with its ring** — the hour hand and the hour
  numbers red, the minute hand and the minute numbers blue — which is how a
  child sees which tap moves which hand.
- **The digital clock** is a flip clock, in 24-hour time and to the minute:
  two cards, the hours and the minutes, each set with a + above and a − below
  — red for the hours and blue for the minutes, as the hands are — that flip
  to their new value the way the real thing does: forward on a +, and on a −
  the same flip run backwards, as if the card were going back in time. Holding
  a button keeps it going. Each part wraps on its own, 59 and a minute being
  00 with the hour left alone. It keeps its own time, apart from the analog
  face's. It is read aloud in English in 24-hour time, as everyday speech
  reads it — "sixteen oh five", "sixteen hundred", "nine thirty", the hour's
  leading zero dropped — and in Arabic in formal Arabic: "السادسة عشرة وخمس
  دقائق", "السادسة عشرة تمامًا", "منتصف الليل وخمس عشرة دقيقة", the hour an
  ordinal and the minutes counted in دقيقة — and in German as German reads it,
  the hour with Uhr and then the minutes: "sechzehn Uhr fünf", "neun Uhr
  dreißig", "null Uhr fünfzehn". In Swedish it reads the digits as they stand,
  the timetable's way — "sexton noll fem", "nio trettio" — and on the hour as
  everyday speech does, "klockan sexton", and 00:00 "midnatt". In Spanish it
  joins the minutes with "y", the hours feminine — "las dieciséis y cinco",
  "las nueve y treinta", "las cero y quince" — and on the hour "las dieciséis
  horas", one o'clock "la una". The hour and then the minutes, 84 clips for
  English and for Arabic; German's, Swedish's and Spanish's are 107, their
  hours twice, as on the hour "sechzehn Uhr", "klockan sexton" and "las
  dieciséis horas" end the time and must fall where elsewhere the hour leads
  on. ⚙️'s 👁️ tab switches between the two clocks, each drawn as a small icon
  of itself rather than an emoji.
- **The time is said aloud in English, Arabic, German, Swedish or Spanish**,
  chosen in the bar as the other apps choose their language, as people read an
  analog clock: "quarter past six", "الرابعة والربع", "Viertel nach sechs",
  "kvart över sex", "las seis y cuarto". It is stitched from short clips
  rather than recorded whole — the hours and eleven ways of saying the minutes
  — so that the digital clock, read to the minute, can be said the same way
  later. The twelve on-the-hour times are each recorded whole, "six o'clock",
  "السَّاعَةُ السَّادِسَةْ": an hour said on its own falls, as the last word
  of a sentence does, which is wrong where it leads on. 35 clips a language.
  `src/say.ts` holds the clips and each language's rule for putting them
  together: English says the minutes first, Arabic the hour, written with its
  case vowel — الرَّابِعَةُ — so it is said as the start of a phrase. German
  says the minutes first too, but counts to the next hour's half: 4:30 is
  "halb fünf", 4:25 "fünf vor halb fünf", 4:35 "fünf nach halb fünf"; twenty
  past and twenty to are "zwanzig nach vier" and "zwanzig vor fünf", the forms
  understood everywhere. Swedish counts as German does — "halv fem", "fem i
  halv fem", "tjugo över fyra" over "tio i halv fem" — and says "klockan fyra"
  on the hour. Spanish puts the hour first, as Arabic does, and from
  twenty-five to counts the next hour less the minutes, Spain's way — "las
  cuatro y cuarto", "las cinco menos veinte" — with "las cuatro en punto" on
  the hour; its hours lead on, so they are recorded as "las cuatro," with a
  comma.
- **It is said once the hands rest**, a moment after the last tap, so
  setting the hour and then the minute says the time once. A tap stops what
  is being said, and 🔊/🔇 in the bar mutes it, as in the other apps.
- **The game, 🕹️**, is the other apps' own: a hand of clock cards of the clock
  chosen in ⚙️ — faces without their minute numbers, or the flip clock's cards
  at rest — and a time said for the child to find. The hand is laid out in
  time order, as Number keeps its numbers and Week its days. ⚙️'s 🕹️ sets a
  round to 10, 20 or 50 cards, 10 to start; never the whole board, since a
  clock has no board to run out of. Half of each hand comes in pairs easy to
  mistake for each other: on the face, the hands swapped (4:15 and 3:20), a
  step off (4:20) or an hour off (5:15); on the flip clock a minute or an hour
  off, or twelve hours (04:15 and 16:15). The bar shows the time asked, so it
  can be played muted, and the round goes to sada as the other apps' do. Cards
  are the one way to play: setting the hands to a time said was weighed and
  left, cards being the game the other apps and saha's courtyard share. 🏟️
  opens saha's courtyard, the other apps' race: a card there is a time of day
  as four digits, 1545, and each child reads it on their own clock and hears
  it in their own language, so a face and a flip clock can race each other. A
  clock offers saha the times it can show, in fives — the face 00:00 to 11:55,
  the flip clock the whole day — so a room with a face in it races the
  morning; the board is laid out in time order there too.

The display at the top writes the time out in words, in the language it is
said in — "quarter to eleven", "الحادية عشرة إلا ربعًا", "Viertel vor elf",
"kvart i elva", "las once menos cuarto" — as the other apps show a name in the
language it is heard in. The interface, in English, Arabic, German, Swedish
and Spanish, is for the buttons and ⚙️, whose four tabs are the other apps'
own: 👁️ what you see, 👂 what you hear, 🕹️ the round's length and the animal to
be in 🏟️, and 👤 the account, 🔗 a link to what is on screen, and 💬. The clock
itself never mirrors.

Signing in is the family's, as in the other apps: 👤 in ⚙️ shows who is
signed in and opens baab's sheet, and a signed-in player's settings — the
theme, the interface language, the clock and the languages shown, not ✈️ —
travel with them. It needs baab 0.7.0, which knows Time; an older baab
refuses Time's sign-in as an unknown app.

Sounds are kept on the device as the other apps keep them, in the app's own
IndexedDB cache: what is said is kept, and ✈️ in 👂 keeps every clip of the
languages shown, for both clocks — 664 with all five shown — and a language as
soon as it is shown again. 🔊 beside it counts what is kept, and 🗑️ empties it,
except while ✈️ is on. Raise the cache's version in `src/audioCache.ts` when a
clip is re-recorded under the same name.

## URL parameters

For a shareable link, as in the other apps; 🔗 in ⚙️'s 👤 copies one that
opens on what is on screen. Every value is checked against what Time has, and
a parameter with nothing usable left in it is ignored rather than applied.
What a link chose holds for that visit even against a signed-in player's
settings from baab, and is saved only once the player changes something.

- `l` — interface language: `en`, `ar`, `de`, `sv` or `es`, e.g. `?l=sv`
- `s` — which languages the time is said in are shown, the **first** one
  heard, e.g. `?s=sv,en`
- `t` — theme: `system`, `light` or `dark`; 🔗 leaves `system` out
- `c` — the clock, `analog` or `digital`: Time's own, which the other apps
  have no use for; 🔗 always writes it
- `room` — a courtyard's six digits, the link 🔗 copies inside 🏟️, e.g.
  `?room=004271`

There is no `i`: Time has no items to hide. `src/link.ts` reads and writes
them, the first three through `@sawt/url-state` as every app does.

## Recording

```bash
python3 tools/regen-audio.py en
python3 tools/regen-audio.py ar
python3 tools/regen-audio.py en --clock digital
```

records every clip of a language from the words in `src/say.ts`, trimmed of
the silence at both ends so two clips join without a pause. The digital
clock's hours, which always lead a time, are recorded inside a phrase —
"sixteen twenty" — and cut out where Edge says the next word starts, so they
sound like the start of a time rather than the end of one. Edge does not say
the same words the same way twice, so record only what is new.

## Run it

```bash
npm run dev -w time
```

## Deploying

Like every app here, Time is its own Vercel project, Root Directory
`apps/time` — see the root README. Its subdomain, `time.sawt.info`, is
attached to the project and has its CNAME at the domain's DNS; it answers
once a build of `main` is live. sada knows Time since its 0.13.0 — the app's
opens, its 💬 and the languages chosen — and baab since its 0.7.0.

## Credits

The clips are synthesized with Microsoft Edge neural text-to-speech: English
by Ava, Arabic by Fatima, from the Emirates, German by Katja, Swedish by Sofie
and Spanish by Elvira, from Spain — the voices the other apps speak them in.
