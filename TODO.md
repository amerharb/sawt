# TODO — sawt

## Flag and Map content

- **Recordings beyond English, German, Swedish and Arabic** — a hundred and
  sixty-two entries speak those four only (`sounds: ['en', 'de', 'sv', 'ar']`;
  German, Swedish and Arabic landed as the first full batches); each still
  needs its name recorded in the other six sound languages: Danish, Albanian,
  Portuguese, Turkish, Persian and Ukrainian. Roughly 1,000 recordings, best
  done language by language.
- **The interface-only languages** — Greek, Thai and Chinese names are
  display-only today; making any of them a sound language means recording
  every country and adding the code to `SoundLanguage` in Map's
  `src/languages.ts` (TypeScript will then point out every gap).

## Anthem

- **Scotland with bagpipes** — "Flower of Scotland" came in with 0.65.0 on
  Keith Terrett's rendering from nationalanthems.info (CC BY 4.0), made with
  Sibelius, because no free recording with bagpipes was found. Replace it
  with a full bagpipe performance that is freely licensed, the composition
  aside (Roy Williamson's, in term until 2060, carried by choice). What was
  looked at and why it is out: the Royal Scots Dragoon Guards' recording on
  Commons and the Wikipedia article is a 2009 Scotdisc album track ("Auld
  Lang Syne", from YouTube's auto-generated "Topic" channel via The Orchard),
  tagged CC BY-SA by an uploader who could not license it; the Internet
  Archive's one take is 29 s of street playing in Glasgow under CC BY-NC-SA;
  and none of Freesound's free bagpipe clips is this tune. A new 🎺 goes in
  as `public/sound/instrument/gb-sct.aac` with its intro measured again, its
  credit replacing Terrett's in the README.

## Sign-in

- **Mail in more languages** — the sheet's mail-language choice (0.51.0)
  offers what baab writes: English, Arabic, German and Swedish. Greek, Thai,
  Turkish, Chinese and Week's Hebrew wait for baab to learn them (baab's
  TODO, "More mail languages"); each then joins `MAIL_LANGUAGES` in
  `packages/game/src/baab.ts`, named in itself, and a new account's
  preference list already reaches it.
