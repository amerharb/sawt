[![Version](https://img.shields.io/badge/version-0.63.0-blue.svg)](https://github.com/amerharb/sawt)
# Time

Learning to read a clock. Sister project of [Week](../week),
[Number](../number) and the other apps in this workspace.

**A first draft**, to try how the clock looks and how its hands are set
before anything is built on it:

- **The analog clock** is the whole of it so far. It is set by tapping, not
  by dragging: the face is two rings, and each moves its own hand. Tap an hour
  number on the inner ring and the hour hand goes there; tap a minute on the
  outer ring and the minute hand does. A tap anywhere in a number's slice of
  the ring counts. The hour hand moves on with the minutes, as a real one
  does — at half past four it is halfway between the 4 and the 5. The minute
  moves in fives, the twelve places the minute numbers stand.
- **Each hand shares a colour with its ring** — the hour hand and the hour
  numbers red, the minute hand and the minute numbers blue — which is how a
  child sees which tap moves which hand.
- **The digital clock** is a placeholder. It is to be a flip clock, set to the
  minute rather than to five, and designed later. 🔢 in the bar and ⚙️ switch
  between the two.
- **The time is said aloud in English**, as people read an analog clock:
  "six o'clock", "quarter past six", "quarter to six". It is stitched from
  short clips rather than recorded whole — eleven ways of saying the minutes
  and the twelve hours that follow them — so that the digital clock, read to
  the minute, can be said the same way later. The twelve o'clock times are
  the exception, each recorded whole: an hour said on its own falls, as the
  last word of a sentence does, which is wrong at the start of "six o'clock".
  35 clips in all. `src/say.ts`
  holds the clips and the rule for putting them together; each language has
  its own, since Arabic puts the hour first ("الرابعة والنصف"), and Arabic is
  next.
- **It is said once the hands rest**, a moment after the last tap, so
  setting the hour and then the minute says the time once. A tap stops what
  is being said, and 🔊/🔇 in the bar mutes it, as in the other apps.
- **No game yet.** 🕹️ holds its place in the bar, disabled. Whether a round
  deals clock faces as cards, as the other apps do, or says a time for the
  child to set the hands to, is still open.

The interface is in English and Arabic. The display at the top writes the
time out in words in the interface's language — "quarter to eleven",
"الحادية عشرة إلا ربعًا" — whichever language it is said in. The clock itself
never mirrors.

## Recording

```bash
python3 tools/regen-audio.py en
```

records every clip of a language from the words in `src/say.ts`, trimmed of
the silence at both ends so two clips join without a pause. Edge does not say
the same words the same way twice, so record only what is new.

## Run it

```bash
npm run dev -w time
```

## Deploying

Like every app here, Time is its own Vercel project, Root Directory
`apps/time` — see the root README. Its subdomain, `time.sawt.info`, needs the
project to exist and a CNAME at the domain's DNS before it answers, so the
landing page's tile is beta until then.

## Credits

The clips are synthesized with Microsoft Edge neural text-to-speech: English
by Ava, the voice the other apps speak English in.
