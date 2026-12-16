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
- **No sounds yet.** Saying the time comes next, in English and Arabic: the
  analog clock read as people say it — "quarter to six", "الرابعة والنصف".
- **No game yet.** 🕹️ holds its place in the bar, disabled. Whether a round
  deals clock faces as cards, as the other apps do, or says a time for the
  child to set the hands to, is still open.

The interface is in English and Arabic. The clock itself never mirrors.

## Run it

```bash
npm run dev -w time
```

## Deploying

Like every app here, Time is its own Vercel project, Root Directory
`apps/time` — see the root README. Its subdomain, `time.sawt.info`, needs the
project to exist and a CNAME at the domain's DNS before it answers, so the
landing page's tile is beta until then.
