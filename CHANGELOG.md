# Sawt Changelog

<!-- https://keepachangelog.com/en/1.0.0/ -->

One version covers the whole repository: the workspace and every app in
`apps/` share a version number and this changelog.

Each app also keeps its own `CHANGELOG.md`, covering the years it spent as a
separate repository up to 0.17.0. Those files are frozen — everything from
0.18.0 onwards is recorded here.

## [0.66.0] (unreleased)
<!--
Deployment pendings, if still open by release time:
  · production runs sada 0.13.1, saha 0.8.1 and baab 0.7.1, more than the
    0.13.0, 0.8.0 and 0.7.0 that 0.47.0 to 0.66.0 need — the apps' open event,
    Dino's rounds and 🏟️, the feedback sheet, sign-in's per-app settings,
    deleting the account with a mailed code (baab's sudo, 0.5.0), the notice's
    letters and sealed address (baab 0.6.0), and Time, which all three now know:
    sada its opens, 💬 and language reports (0.13.0), baab its sign-in and
    settings (0.7.0), saha its courtyard (0.8.0). Each reports its version at
    /health, which is the check; all three answered on 2026-12-26
  · after the merge, that Vercel started eleven production builds: 0.47.0's
    merge started none, and 0.48.0's was the push that took both live; 0.49.0's
    to 0.62.0's started all ten, and 0.63.0's to 0.65.0's all eleven, Time's
    first among them in 0.63.0. The merge commit's statuses on GitHub show them,
    and the Vercel CLI, logged in now, can see each project
  · Vercel Install Commands: none of the eleven projects sets one, so each runs
    Vercel's default install, which has built every release; the root
    README's setup says to override it with `npm ci --include-workspace-root
    --workspace=<app>`. One of the two is to change
  · Face's home tile stays beta-gated by choice — its subdomain answers, so
    it is a one-word change in apps/home/src/apps.ts
  · Fly.io's data processing agreement: Fly offers it pre-signed, and it
    becomes active only once the customer signs it (fly.io/documents). The
    privacy notice says the four services handle the data under their own
    data processing terms, which for Fly holds once it is signed
  · a courtyard round on Week's timeline, open since 0.57.0, which local
    dev cannot reach: a room of two new Weeks (23 names), and one with a Week from 0.56.0 in it
    (the days alone, the months and seasons dimmed)

Open questions carried in:
  · the feedback sheet's strings were machine-drafted in eight languages —
    68 dictionaries, Week's Hebrew included — and have not had a native
    reader. Arabic first, since it is in front of children; the keys are the
    21 `feedback.*` in every app's i18n/<lang>.json. The sign-in strings
    want the same reader: the 40 `baab.*` keys and `tab.profile`, drafted the
    same way. Thirty were proofread once — the hash made a keyed one, not an
    encrypted one, and Arabic's, Greek's and Hebrew's forms made neutral
    rather than masculine — and the eight for deleting the account and the
    privacy link and the two for the mail language not yet; none by anyone
    whose language they are. The privacy notice's Arabic, German and Swedish
    want one more than any of these, binding as much as its English. So do
    Colour's Spanish and Turkish names and their `language.es` and
    `language.tr` in eight dictionaries, drafted in 0.52.0 and 0.53.0,
    Week's Spanish dictionary, all 172 keys, drafted in 0.59.0, Verb's 28
    Spanish words with its `language.es` in eight dictionaries, drafted in
    0.60.0, and Colour's fifteen and Week's 23 Portuguese names with their
    `language.pt` in eight and ten dictionaries, drafted in 0.61.0
  · six apps have no round length — color, week, face, number, verb and
    dino — so their 🕹️ tab is the animals alone. Adding one is a real setting
    with storage and url state behind it, and on a fifteen-colour board 20 and
    50 would both mean the whole thing. Dino is one where it bites: ten
    cards, so the board is the round every time. Number is the other since
    0.56.0: in English and German, and in Swedish since 0.57.0, its board is
    105 cards, and so is a round
  · English 0–12 are still the recordings of an archive.org upload
    (numbers0-100englishpronouciation) that states no licence, where thirteen
    and up are Ava's, Edge's voice; the same upload's 21–100 were passed over
    for that in 0.56.0. Recording 0–12 with Ava would make English one voice
    and settle it, heard on a review page beside thirteen first
  · German's 84 number words past twenty were machine-drafted in 0.56.0 and
    heard on a review page, but have not been read by a German speaker. They
    count as German is said, hundert and tausend rather than einhundert and
    eintausend, by choice
  · ARCHITECTURE.md §12 is two machines side by side and describes only the
    solo one's states. It should be one drawing covering both — learn, alone's
    ready/preparing/round, and hosting or joining a room with saha's four
    phases inside each — and a table of what every control does in every
    state. Drafted in 0.41.0 and reverted: the diagram sprawled and the table
    was hard to read. Worth doing properly rather than quickly; the courtyard
    doors belonging to *ready* since 0.42.0 leaves it one exception fewer
  · §12's four solo states are still unnamed in `useGame`. Naming them,
    keeping "a result is showing" beside them as a flag, and posting the edges
    to sada by name is the step that section was written for
  · the item lists still lock for the whole of a room, not just for a round.
    saha 0.6.0's `retune` carries a pool as well as a sound, so the same
    message would open them — if the board changing between rounds is wanted
  · Australia's 🎤 is open. Peter Dawson's 1927 is public domain and is the
    Australian voice for this anthem, but it runs 173 s against the 88 s of
    the longest vocal in the app, and opens on an orchestral introduction none
    of the others has — so it would have to be cut to one verse first
  · China and Pakistan carry no words. Tian Han died in 1968, which frees his
    in China, where the term is life plus fifty, and not until 2039 where it
    is life plus seventy; Hafeez Jalandhari died in 1982, so Pakistan's wait
    until 2033 at home and 2053 abroad. Iran's are carried here on Iranian law
    with the places that reasoning fails written out beside them; China could
    go the same way
  · Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥. The free sung
    recordings found were all acoustic-era 78s (Finland's 1929 Odeons,
    Brazil's 1917 Celestino, Estonia's of 1908 and 1927), judged too poor; the
    clean ones are not free — Pakistan's 2022 re-recording and Brazil's
    government recordings are tagged for the composition only, and IMSLP's
    1955 Coral Paulistano is public domain in Brazil but not in the United
    States until 2056
  · Romania's words are the English Wikipedia's text of the law, the one
    in its wording, which still differs from Law 75/1994's own in a little
    punctuation and in "Viața-n" for "Viață-n". Kept as fetched, as every
    country's are; Egypt is the one reshaped by hand
  · Bangladesh's 🎼 rests on Johan Schoone's engraving, CC BY-SA 3.0 — the
    first share-alike source in Anthem's credits. Only the voice line is
    taken and Tagore's notes are public domain, so a credit is all it asks
    here, but a share-alike source is new ground
  · the Philippines is left out on Republic Act 8491, which forbids the
    anthem "for mere recreation, amusement or entertainment" outside a short
    list of occasions, and wants Julián Felipe's arrangement. Its words are
    free — the act itself prints them — and the Navy Band's tape is public
    domain; the law is the whole question
  · the places on amerharb.com's visit page not in Anthem, looked at in 0.55.0:
    Bulgaria and Slovakia joined; Bosnia and Herzegovina's music is Dušan
    Šestić's (born 1946), its copyright the state's; Morocco's music (Léo
    Morgan, died 1984) and words (Ali Squalli Houssaini, died 2018) are in term,
    and it joined in 0.62.0 on the rule of 0.60.0; Gibraltar's anthem is God
    Save the King, its own 1994 song in term; and Iceland's are free, but its
    1983 anthem act forbids performing or publishing it in any form but the
    original, or in trade, on pain of up to two years in prison — left out, like
    the Philippines. Scotland has no anthem of its own
  · Lithuania is left out on its anthem law, which says the anthem may not
    be used "as applied music — for background, advertising, in
    entertainment montages and similar purposes". Its words and music are
    Vincas Kudirka's, who died in 1899, so the law is the whole question, as
    it is for the Philippines and Iceland. The law's own page refuses
    scripts; the sentence is quoted from it in two other sources, and the
    Lithuanian encyclopedia says the same
  · Azerbaijan's words are carried as Ahmad Javad's, as both anthem laws and
    the president's site have them. Some scholars give them to Jamo bey
    Jabrayilbeyli, who died in 1965, because the poem was first printed in
    1919 over "Cəmo bəy". If so, they are in term until the end of 2035
    where the term is seventy years after death, though not in Azerbaijan,
    which leaves the anthem outside copyright, nor in the United States,
    where they were published in 1919
  · the Dominican Republic waits on a call about its law. José Reyes's music
    (he died in 1905) and Emilio Prud'Homme's words (he died in 1932) are
    free, but Law 210-19 of 2019 allows the anthem at solemn public or
    private events "siempre que por su propia naturaleza la actividad
    constituya una exaltación a los valores patrios", and counts changing
    its words or its musical tempo as an outrage — the kind of question
    Slovakia's act raised
  · Costa Rica is left out on its law, like the Philippines. Ley 551 of
    1949 says the anthem "sólo deberá ejecutarse en ocasión de actos
    oficiales y celebraciones patrióticas", and the regulation of 2008
    (decree 34616-MEP-C) lists the only other uses allowed: schools,
    officially sponsored cultural and sports events, and broadcasts at the
    start or end of programming. Its words (José María Zeledón, died 1949)
    and music (Manuel María Gutiérrez, died 1887) are free, and the Navy
    Band's recording is public domain; the law is the whole question
  · Puerto Rico's 🎺 is the Navy Band's 1860s danza, chosen by ear over its
    recording of the march Ley Núm. 2 has at government ceremonies, and its
    🎼 was read from a 548 px sheet and checked against both Navy recordings,
    not against a second score. Its words are the law's, shaped by hand
    like Egypt's, so fetch-lyrics.py refuses to overwrite either
  · Anthem's country names are Map's but for two older ones: Andorra's Greek,
    Ανδόρρα where Map has Ανδόρα, and the United States' Swedish, USA where
    Map and Flag have Amerikas förenta stater. Which way each should go is
    open. Ecuador's Greek was matched to Map's Εκουαδόρ in 0.55.0, though
    Greek often says Ισημερινός
  · the Ghibli prompts were not recorded. `art/ghibli/README.md` leaves a
    column for them; the eleventh animal is made in the same voice only if
    they are found
  · Window Seat's spacing in the join field — 0.25em as today, 0.1em, or the
    font's own one-stroke gap — and where else it should go. Since 0.50.0 it
    holds the capitals and - . / : \ as well as the digits, so these fit
    whole: Number's cards (`face(n)`, the one place the digit is the content,
    with a narrow no-break space from 1 000 up since 0.56.0), the courtyard
    scoreboard's points, the score chip's `3 / 10`, `2` and `1`, and ⚙️'s
    cache count. The timer fits only as `m:ss` — under a minute it says
    `45 s`, and the small letters are not in the font — and the version's `v`
    is not either. To be shown side by side with the system font before any is
    chosen
  · the mail provider: Resend, Inc. is a US company and sends through
    Amazon Web Services, its subprocessor list says, even with the domain on
    its Frankfurt region. Moving sign-in mail to a European provider on its
    own infrastructure — Lettermint and Scaleway's Transactional Email the
    closest fits — is in baab's TODO.md; the privacy notice's table changes
    with it. The other services under sawt: Neon runs on AWS too (its EU
    regions are AWS regions), Vercel's regions carry AWS's own names (fra1
    is eu-central-1, arn1 eu-north-1), and Fly.io runs on its own hardware.
    All four are US companies, which the notice says under its table
  · Vercel's Node: `engines` (≥ 24) overrides each project's own setting —
    Number's still says 20.x, which its builds log as not applying — and a
    range takes the newest major Vercel offers, 24 today. The day Vercel adds
    26 it moves there alone, where CI's `node-version: 24` moves only by
    hand; `"node": "24.x"` would hold Vercel with CI, if that is wanted
  · one ask of baab left of three: `/v1/verify` answers `{status:"ok"}`
    where returning the profile would save every sign-in a round trip. baab
    0.4.0 answered the other two — CORS allows `DELETE`, so the way out can
    be called from an app, and settings are per app (`/v1/settings/{app}`),
    which is what every app syncs with
  · a session lasts 180 days from sign-in whatever its use: baab records
    `last_seen_at` but never moves `expires_at`, so a daily player is signed
    out on day 180 like one who never came back. Sliding it would be baab's
    change, in `profile_by_session`
  · San Marino plays the anthem as it stands. A constitutional law of
    September 2025 left its music and words to an ordinary law, and the bill
    for it, before the Council in 2026, would set an official instrumental
    version and words revised from Carducci with a living co-author. When it
    passes, the recording and 🎼 follow the official version and the words
    are looked at again — nothing flags it, so it is checked by hand
  · Tonga's and San Marino's 🎺 are renderings from nationalanthems.info,
    not performances, as Palestine's is: the Navy Band never recorded either.
    Tonga's is Keith Terrett's; San Marino's page names no maker. A played
    recording, freely licensed, would replace either
  · Myanmar's words rest on its 2019 copyright act, which leaves the
    constitution unprotected, and the constitution sets them out: they are
    U Sein Mya Maung's 1947 rework of Saya Tin's song, and his death year was
    not found. Its 2010 anthem law forbids undignified use, read as a rule of
    dignity rather than a block on a learning game. Dropping the words is two
    lines if that reading is doubted
  · Guatemala's decree 43-97 forbids singing a shortened version. The app
    sings nothing — 🎺 and 🎼 play what the Navy Band plays, a stanza and the
    chorus — so it is not read as a block
  · Kazakhstan, since 0.60.0, is carried on Kazakh law, as Iran is on
    Iran's: the anthem is a state symbol whose music and words are set out
    in constitutional law 258-III, and article 8 of the copyright law leaves
    state symbols and laws outside copyright. Where the term is life plus
    seventy it is a song like any other — Qaldayaqov's music protected until
    the end of 2062, Najimedenov's words until 2053, and Nazarbayev, who
    revised them, living. The same law forbids building other works on the
    anthem; 🎼 is the tune itself, so it is not read as a block. 🎼 rests on
    Philip Schäfer's engraving, CC BY 4.0 on nationalanthems.info and CC
    BY-SA 3.0 on Commons, credited both ways
  · since 0.60.0 an anthem still in its author's term is carried by choice, as
    the anthem sites carry it: Qatar and Saudi Arabia came in so, their files
    saying it is a choice and not a licence, with the term written out.
    Recordings are unchanged, carried only when the performance is free. Jordan
    came in on it next, and Morocco in 0.62.0. The rule opens what was left on
    terms alone — Bosnia and Herzegovina, and China's and Pakistan's words — but
    not the countries left out on anthem laws (the Philippines, Iceland,
    Lithuania, Costa Rica), nor Greenland, which has no free recording
  · Qatar has no 🎼. nationalanthems.info's sheet is a 630 × 414 scan whose
    tune cannot be read note by note, the Navy Band plays it inside full
    harmony, and BitMidi's two files are the anthem of 1954 to 1996. A
    legible sheet would settle it (midi/README.md, "Not yet sourced")
  · Morocco's words are Wikipedia's with one word corrected by hand, line 8's
    "ذِكْرَىٰ" to "ذِكْرُ", the "ذكر" of the official text in the annex to Dahir
    1-05-99 of 2005, so fetch-lyrics.py refuses to overwrite them, as it does
    Egypt's and Puerto Rico's. Its 🎼 MIDI stays out of the repository: the
    Commons file is tagged PD-self, but its track names are those of the 1991
    World Atlas set, so the tag is not trusted. The tune was checked against the
    dahir's score, which is the source that settles it
  · Time's Arabic display words, since 0.63.0: the on-the-hour "الساعة الرابعة",
    and "والنصف إلا خمس دقائق" for 25 past and "والنصف وخمس دقائق" for 35, are
    choices; they and Time's own Arabic interface strings want a reader
  · Time's German, since 0.63.0: its 18 interface strings of its own and its
    clips have not been read by a German speaker — the face was heard and kept,
    the flip clock checked only in the pane
  · a courtyard in Time races in fives, the flip clock's 1440 minutes being more
    than saha takes a player, and without the solo hand's easy pairs, saha
    dealing at random. A room with a face in it races the morning
  · local dev keeps sada off in Time's `.env.local`, sada admitting localhost,
    so 💬 is not drawn there; a sada running locally, as baab is, would bring it
    back without touching production's numbers
  · Time's Swedish, since 0.64.0: its 18 interface strings of its own and its
    clips have not been reviewed, the strings not proofread and the clips not
    heard. The three readings — "tjugo över fyra", "sexton noll fem" and
    "klockan sexton" — were chosen before recording; "midnatt" for 00:00 only by
    analogy with Arabic's 00 hour
  · Edge refused most Swedish requests for a while on 2026-12-18, from both its
    Swedish voices, while it went on answering English. The clips were then
    recorded one at a time with retries, which `tools/regen-audio.py` does not
    do on its own; it gives up on the first clip Edge will not say
  · Time's Spanish, since 0.65.0: its 21 interface strings of its own and its
    clips have not been reviewed. The four readings — "las cinco menos veinte",
    "las cuatro en punto", "las dieciséis y cinco" and "las dieciséis horas" —
    were chosen before recording, and every Spanish hour is recorded by comma
  · Anthem's labels for the intro switches and the renderings list, since
    0.65.0, were written in its eight languages without a native reader for
    Arabic, Greek, Thai, Turkish or Chinese
  · Russia's 👥, since 0.65.0, is the Kremlin's 2001 recording re-cut, verse 1
    and its chorus joined to verse 3's final ending at bar 19; CC BY 4.0 allows
    it with the change said, as the README's credit does
  · Scotland, since 0.65.0: "Flower of Scotland" is an unofficial anthem and a
    song in term until 2060, carried by choice. Its 🎺 is Keith Terrett's
    rendering, not a performance, and TODO.md asks for a free bagpipe recording
    to replace it. Its words are open: Wikipedia does not print them, and
    nationalanthems.info prints them in English, Scots and Gaelic. The Royal
    Scots Dragoon Guards' recording on Commons and the Wikipedia article is ℗
    2009 Scotdisc, mis-tagged CC BY-SA by its uploader, and could be reported
    there

In this version so far:
  · **Anthem adds Uzbekistan** — O'zbekiston Respublikasining Davlat Madhiyasi,
    carried on Uzbek law as Kazakhstan's and Russia's are on theirs: law 768-XII
    of 1992 makes the anthem a state symbol and the copyright law leaves state
    symbols outside copyright. Mutal Burhonov's music (died 2002) and Abdulla
    Oripov's words (died 2016) are in term where the term is life plus seventy,
    until 2072 and 2086, and carried there by choice. The law lists occasions
    without making them the only ones, wants the anthem played exactly as
    approved, lets an instrumental play the verse and chorus once, and limits no
    use in other works, so it was read as Russia's was, and accepted. 🎺 is the
    Navy Band's of 2003, F major at about 86, its opening fanfare then the verse
    and chorus twice, 145 s — the whole recording, kept over a 75 s one-pass cut
    by choice; 🥁 is the fanfare and its fading echo, ending at 4.22 s in the
    file, 4.30 s in the band's, just before the pickup at 4.35 s, picked by ear
    from seven cuts. 🎼 is Jeromi Mikhael's engraving on Commons, PD-UZ-exempt,
    read by eye past its watermark and transposed from G to the band's F, one
    pass at 86, the band's pace, chosen from 80, 86 and 92; no intro. The words
    are the two verses in Latin script with the chorus after each, from the
    English Wikipedia. No 🎤 or 👥: gov.uz's recordings on Commons carry only the
    state-symbol exemption, which covers the anthem, not its performers, as
    Bulgaria's and Kazakhstan's choirs did
-->

## [0.65.0] 2026-12-20

Time speaks Spanish. Anthem adds Russia and Scotland, takes 🎤 and 👥 out of beta,
plays every rendering whole, lets each kind of intro be played or skipped, and
lists its renderings for what to keep.

Needs saha ≥ 0.8.0, sada ≥ 0.13.0 and baab ≥ 0.7.0, unchanged from 0.64.0;
production runs saha 0.8.1, sada 0.13.1 and baab 0.7.1 — each said so at
`/health` on 2026-12-20.

### Added
- **Time speaks Spanish** — a fifth interface language and a fifth voice,
  Elvira, from Spain, the one Week's, Colour's and Verb's Spanish is in. The
  face puts the hour first, as Arabic does, and from twenty-five to counts the
  next hour less the minutes, Spain's way: "las cuatro y cuarto", "las cuatro y
  media", "las cinco menos veinte", and on the hour "las cuatro en punto", one
  o'clock "la una". The flip clock joins the minutes with "y", the hours
  feminine — "las dieciséis y cinco", "las cero y quince", "las veintiuna y
  diez" — and on the hour says "las dieciséis horas", as 24-hour times are
  announced. The four readings were chosen before recording. Every Spanish hour
  leads on and the minutes open on "y", a vowel a cut finds no silence before,
  so each hour is recorded as "las cuatro," with a comma (`COMMA_LEADS` in the
  recording tool). 35 and 107 clips; of the 170 interface strings, 148 are the
  other apps' Spanish and 21 Time's own
- **Anthem adds Russia** — Государственный гимн Российской Федерации, carried on
  Russian law as Kazakhstan is on Kazakh law: the anthem law of 2000 makes it an
  official state symbol and the Civil Code leaves state symbols outside
  copyright. Alexandrov's music is free everywhere; Mikhalkov's words are in
  term until 2079 where the term is life plus seventy and are carried there by
  choice. The law wants the anthem played exactly as approved, lists its
  occasions without making them the only ones, and leaves its use in other works
  to the President; the app plays the anthem itself and 🎼 is its tune, so none
  of these was read as a block. 🎺 is the Navy Band's, C major, the official
  form, its opening chord the 🥁, cut at 2.55 s. 👥 is the Kremlin's official 2001
  recording, CC BY 4.0 and credited, verse 1 and its chorus joined to verse 3's
  final ending at bar 19, which both sing alike. 🎼 is the top line of the
  official score in the law's annex at its printed ♩ = 76, the Commons MIDI set
  aside as the Soviet anthem's. The words are the three verses with the chorus
  after each, as the annex prints them
- **Anthem adds Scotland** — "Flower of Scotland", the first entry that is not
  an anthem in law: Scotland has none of its own, and this is Roy Williamson's
  song for the Corries, sung at sporting events since 1974, in term until the
  end of 2060 and carried by choice, 0.60.0's rule stretched to an unofficial
  anthem as nationalanthems.info carries it. 🎺 is Keith Terrett's rendering from
  that site, CC BY 4.0 and credited, the one free recording: F major, an
  introduction quoting the last three bars, cut at 6.01 s. 🎼 is the site's
  sheet, one verse of 6/8 in the rendering's F at 100. No 🎤, 👥 or words, and no
  free recording with bagpipes, which TODO.md now asks for. Its code is
  `gb-sct`, as in Flag
- **Anthem plays or skips each kind of intro** — ⚙️'s 👂 has three switches, 🥁 a
  drum roll, 📣 a fanfare and 🎻 a prelude, the three kinds every intro is
  labelled with. The drum roll starts off and the other two on. A kind switched
  off starts the anthem after it, whatever the rendering: 🎺, 🎤 and 👥 from the
  recording's `intro`, 🎼 from its tune. Eight instrumental intros are drum
  rolls, fifteen recordings and eight melodies open on a fanfare, and eighteen
  recordings and seven melodies on a prelude. Kept as `skippedIntros` and synced
  with baab
- **Anthem lists its renderings in 👂** — 🎺, 🎤, 👥 and 🎼, each with a checkbox and
  the number of the countries shown that have it, as the other apps list their
  languages. An unticked rendering leaves the app bar's menu and what ✈️
  downloads, so the counts say what caching would take. The last one ticked
  cannot be unticked, and a link to an unticked one shows it for that visit.
  Kept as `hiddenSounds` and synced with baab

### Changed
- **Anthem's 🎤 and 👥 out of beta** — the solo voice and the choir show in
  production: three countries sung solo and eight by a choir, Russia among them.
  A country without the chosen recording stays on the board greyed out, and a
  round deals only from those that have it
- **Anthem plays every rendering whole** — the menu loses 🥁 Intro and 🥁🎺 Intro +
  Instrument, and 🎺, 🎤, 👥 and 🎼 each play the whole anthem, intro included,
  unless 👂's switches skip it. A link with `?s=intro` or `?s=introInstrument`,
  or a courtyard held to either by an older build, falls back to the child's own
  rendering

Deployment notes: nothing to configure. After the merge, check that Vercel
started eleven production builds, as 0.63.0's and 0.64.0's did; that Time offers
Español in the bar and as its interface language and says a Spanish time on both
clocks; and that Anthem lists Russia and Scotland, offers four renderings in its
menu, 🎤 and 👥 among them, and in 👂 has the three intro switches, the drum roll
off, and the renderings with their counts. New this version: Time's Spanish —
its 21 interface strings of its own and its clips — has not been reviewed.
Anthem's new labels, the intro switches and the renderings list, were written in
its eight languages without a native reader for Arabic, Greek, Thai, Turkish or
Chinese. Russia's 👥 is two verses joined, a recording re-cut, which its CC BY
4.0 allows with the change said, as the credit does. Scotland's "Flower of
Scotland" is an unofficial anthem and a song in term, carried by choice; its 🎺
is a rendering, not a performance, and TODO.md asks for a free bagpipe recording
to replace it; its words are open, Wikipedia not printing them and
nationalanthems.info printing them in English, Scots and Gaelic. The Royal Scots
Dragoon Guards' "Flower of Scotland" on Commons, shown on the Wikipedia article,
is ℗ 2009 Scotdisc from YouTube's auto-generated Topic channel, mis-tagged CC
BY-SA by its uploader, and could be reported there. Still open from 0.64.0:
Time's Swedish — its 18 interface strings of its own and its clips — has not
been reviewed, the strings not proofread and the clips not heard; the three
readings were chosen before recording, "midnatt" for 00:00 among them only by
analogy with Arabic's 00 hour. Edge refused most Swedish requests for a while on
2026-12-18, from both its Swedish voices, while it went on answering English;
the clips were then recorded one at a time with retries, which
`tools/regen-audio.py` does not do on its own. Still open from 0.63.0: Time's
Arabic display words — الساعة الرابعة on the hour, and والنصف إلا خمس دقائق and
والنصف وخمس دقائق for 25 and 35 past — are choices that want a reader, as do its
own Arabic interface strings; its German, the 18 interface strings of its own
and the clips, has not been read by a German speaker, the face heard and kept,
the flip clock checked in the pane. A courtyard in Time races in fives and
without the solo hand's easy pairs, saha dealing at random. Local dev keeps sada
off in Time's `.env.local`, sada admitting localhost, so 💬 is not drawn there.
Still open from 0.62.0: Morocco's words carry a hand correction to the dahir's
text, so a re-fetch with `--force` would undo it, as it would Egypt's and Puerto
Rico's; Morocco's MIDI stays out of the repository, its PD-self tag on Commons
not trusted. Still open from 0.61.0: Colour's fifteen and Week's 23 Portuguese
names, and `language.pt` in eight and ten dictionaries, were machine-drafted and
not heard by anyone who speaks Portuguese, and want a reader like the rest.
Still open from 0.60.0: Kazakhstan rests on Kazakh law, which fails where the
term is life plus seventy: Qaldayaqov's music is protected there until the end
of 2062, Najimedenov's words until 2053, and Nazarbayev, who revised them, is
living; its anthem law forbids building other works on the anthem, which 🎼,
being the tune itself, is not read as doing. The new rule opens what was left on
terms alone — Bosnia and Herzegovina, and China's and Pakistan's words, Morocco
having come in on it in 0.62.0 — but not the countries left out on anthem laws,
nor Greenland, which has no free recording. Qatar has no 🎼 until a legible sheet
turns up; BitMidi's two files are the anthem of 1954 to 1996. Still open from
0.57.0: a courtyard round on Week's timeline, which local dev cannot reach — a
room of two new Weeks (23 names), and one with a Week from 0.56.0 in it (the
days alone, the months and seasons dimmed). Still open from 0.58.0: San Marino
plays the anthem as it stands, and its recording and 🎼 follow the official
version when the bill before its Council is passed, which nothing flags, so it
is checked by hand; Tonga's and San Marino's 🎺 are renderings, not performances;
Myanmar's words rest on its 2019 copyright act leaving the constitution
unprotected, U Sein Mya Maung's death year being unknown; and Guatemala's ban on
singing a shortened version is not read as a block, the app singing nothing. The
Install Command pending stands: none of the eleven Vercel projects sets one, so
each runs Vercel's default install, where the root README says to override it
with `npm ci --include-workspace-root --workspace=<app>`. Carried by choice:
Face's home tile stays beta-gated, a one-word change in `apps/home/src/apps.ts`.
Outside this repository: Fly.io's data processing agreement is pre-signed by Fly
and active only once the customer signs it (fly.io/documents). Still open: the
strings want a native reader, Arabic first — the feedback sheet's 21
`feedback.*` and the sign-in sheet's 40 `baab.*` and `tab.profile`,
machine-drafted in eight languages, 68 dictionaries with Week's Hebrew, and
Week's Spanish dictionary besides — Verb's Spanish words, the notice's Arabic,
German and Swedish, which bind as much as its English, and Colour's Spanish and
Turkish names with their `language.es` and `language.tr`. English 0–12 in Number
are still the recordings of an archive.org upload that states no licence, where
thirteen and up are Ava's; German's 84 words past twenty were heard but not read
by a German speaker. Six apps have no round length — color, week, face, number,
verb and dino — so a round is the whole board: ten cards in Dino, 105 in
Number's English, German and Swedish, and 23 in Week. ARCHITECTURE.md §12 wants
one drawing for both machines, and §12's solo states are still unnamed in
`useGame`; the item lists still lock for the whole of a room. Sign-in mail goes
through Resend, a US company sending through Amazon Web Services; moving it to a
European provider is in baab's TODO. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. baab's `/v1/verify` still answers
`{status:"ok"}` where the profile would save a round trip, and a session lasts
180 days from sign-in whatever its use. Anthem: Australia's 🎤 is open, Peter
Dawson's 1927 being too long and opening on an orchestral introduction; China
and Pakistan carry no words, which the new rule now allows; Pakistan, Finland,
Brazil and Estonia have no 🎤 or 👥 for want of a sung recording newer than a 78;
Romania's words differ from the law's in a little punctuation; Bangladesh's 🎼
rests on a share-alike engraving; Puerto Rico's 🎺 is the 1860s danza by choice
and its 🎼 rests on one 548 px sheet; Azerbaijan's words are carried as Ahmad
Javad's, as its laws have them; Andorra's Greek and the United States' Swedish
names differ from Map's; the Dominican Republic waits on a call about Law
210-19; and the Philippines, Iceland, Lithuania and Costa Rica are left out on
their anthem laws. The Ghibli prompts were not recorded. Window Seat's spacing
and placements are to be shown side by side with the system font before any is
chosen.

## [0.64.0] 2026-12-18

Time speaks Swedish, and in Swedish, and its settings travel in a link.

Needs saha ≥ 0.8.0, sada ≥ 0.13.0 and baab ≥ 0.7.0, unchanged from 0.63.0;
production runs saha 0.8.1, sada 0.13.1 and baab 0.7.1 — each said so at
`/health` on 2026-12-18.

### Added
- **Time speaks Swedish** — a fourth interface language and a fourth voice,
  Sofie, the one the other apps' Swedish is in. The face counts as German does,
  the minutes first and around the half hour to the next hour's half: "kvart
  över fyra", "fem i halv fem", "halv fem", "fem över halv fem", "kvart i fem",
  and "klockan fyra" on the hour, one clip; twenty past and twenty to are "tjugo
  över fyra" and "tjugo i fem", chosen over "tio i halv fem" and "tio över halv
  fem". The flip clock reads the digits as they stand, the timetable's way, the
  hour's leading zero dropped — "sexton noll fem", "nio trettio", "noll femton"
  — and on the hour as speech does, "klockan sexton", 00:00 being "midnatt". Its
  hours come twice, as German's do: cut out of "… trettio", whose t gives the
  cut a silence, to lead on to the minutes, and whole to end a time on the hour;
  "ett" and "tjugoett", which end on the t "trettio" opens with, are recorded as
  "ett," and "tjugoett," instead, as English's four and five are. 35 and 107
  clips; the display writes the time in the words the clips say. Of the 165
  interface strings, 146 are the other apps' Swedish word for word, and
  `language.sv` joins the English, Arabic and German dictionaries
- **Time's link, and 🔗 to copy it** — Time reads the other apps' link
  parameters, `?l=` the interface language, `?s=` the languages shown with the
  first one heard, and `?t=` the theme, through `@sawt/url-state` as they do,
  and one of its own, `?c=analog` or `?c=digital`, the clock. 🔗 in ⚙️'s 👤,
  beside 💬, copies a link to what is on screen, the clock always in it. A value
  Time does not know is passed over, and what a link chose holds for that visit
  against baab's copy of the settings, as in the other apps; nothing of it is
  saved until the player changes something. There is no `?i=`, Time having no
  items to hide. Until now Time read `?room=` alone. The other apps were
  checked: the nine with settings read and write every parameter that applies to
  them, Week no `?i=` since its days cannot be hidden

Deployment notes: nothing to configure. After the merge, check that Vercel
started eleven production builds — 0.63.0's merge started all eleven, Time's
first among them — then that Time offers Svenska both in the bar and as its
interface language, and says a time in Swedish on both clocks; and that a link
copied with 🔗 opens on the same languages, theme and clock. New this version:
Time's Swedish — its 18 interface strings of its own and its clips — has not
been reviewed, the strings not proofread and the clips not heard; the three
readings were chosen before recording, "midnatt" for 00:00 among them only by
analogy with Arabic's 00 hour. Edge refused most Swedish requests for a while on
2026-12-18, from both its Swedish voices, while it went on answering English;
the clips were then recorded one at a time with retries, which
`tools/regen-audio.py` does not do on its own. Still open from 0.63.0: Time's
Arabic display words — الساعة الرابعة on the hour, and والنصف إلا خمس دقائق and
والنصف وخمس دقائق for 25 and 35 past — are choices that want a reader, as do its
own Arabic interface strings; its German, the 18 interface strings of its own
and the clips, has not been read by a German speaker, the face heard and kept,
the flip clock checked in the pane. A courtyard in Time races in fives and
without the solo hand's easy pairs, saha dealing at random. Local dev keeps sada
off in Time's `.env.local`, sada admitting localhost, so 💬 is not drawn there.
Still open from 0.62.0: Morocco's words carry a hand correction to the dahir's
text, so a re-fetch with `--force` would undo it, as it would Egypt's and Puerto
Rico's; Morocco's MIDI stays out of the repository, its PD-self tag on Commons
not trusted. Still open from 0.61.0: Colour's fifteen and Week's 23 Portuguese
names, and `language.pt` in eight and ten dictionaries, were machine-drafted and
not heard by anyone who speaks Portuguese, and want a reader like the rest.
Still open from 0.60.0: Kazakhstan rests on Kazakh law, which fails where the
term is life plus seventy: Qaldayaqov's music is protected there until the end
of 2062, Najimedenov's words until 2053, and Nazarbayev, who revised them, is
living; its anthem law forbids building other works on the anthem, which 🎼,
being the tune itself, is not read as doing. The new rule opens what was left on
terms alone — Bosnia and Herzegovina, and China's and Pakistan's words, Morocco
having come in on it in 0.62.0 — but not the countries left out on anthem laws,
nor Greenland, which has no free recording. Qatar has no 🎼 until a legible sheet
turns up; BitMidi's two files are the anthem of 1954 to 1996. Still open from
0.57.0: a courtyard round on Week's timeline, which local dev cannot reach — a
room of two new Weeks (23 names), and one with a Week from 0.56.0 in it (the
days alone, the months and seasons dimmed). Still open from 0.58.0: San Marino
plays the anthem as it stands, and its recording and 🎼 follow the official
version when the bill before its Council is passed, which nothing flags, so it
is checked by hand; Tonga's and San Marino's 🎺 are renderings, not performances;
Myanmar's words rest on its 2019 copyright act leaving the constitution
unprotected, U Sein Mya Maung's death year being unknown; and Guatemala's ban on
singing a shortened version is not read as a block, the app singing nothing. The
Install Command pending stands: none of the eleven Vercel projects sets one, so
each runs Vercel's default install, where the root README says to override it
with `npm ci --include-workspace-root --workspace=<app>`. Carried by choice:
Face's home tile stays beta-gated, a one-word change in `apps/home/src/apps.ts`.
Outside this repository: Fly.io's data processing agreement is pre-signed by Fly
and active only once the customer signs it (fly.io/documents). Still open: the
strings want a native reader, Arabic first — the feedback sheet's 21
`feedback.*` and the sign-in sheet's 40 `baab.*` and `tab.profile`,
machine-drafted in eight languages, 68 dictionaries with Week's Hebrew, and
Week's Spanish dictionary besides — Verb's Spanish words, the notice's Arabic,
German and Swedish, which bind as much as its English, and Colour's Spanish and
Turkish names with their `language.es` and `language.tr`. English 0–12 in Number
are still the recordings of an archive.org upload that states no licence, where
thirteen and up are Ava's; German's 84 words past twenty were heard but not read
by a German speaker. Six apps have no round length — color, week, face, number,
verb and dino — so a round is the whole board: ten cards in Dino, 105 in
Number's English, German and Swedish, and 23 in Week. ARCHITECTURE.md §12 wants
one drawing for both machines, and §12's solo states are still unnamed in
`useGame`; the item lists still lock for the whole of a room. Sign-in mail goes
through Resend, a US company sending through Amazon Web Services; moving it to a
European provider is in baab's TODO. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. baab's `/v1/verify` still answers
`{status:"ok"}` where the profile would save a round trip, and a session lasts
180 days from sign-in whatever its use. Anthem: 👥 and 🎤 stay beta, seven
countries with a choir and three with a solo voice, out of eighty-two;
Australia's 🎤 is open, Peter Dawson's 1927 being too long and opening on an
orchestral introduction; China and Pakistan carry no words, which the new rule
now allows; Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of a
sung recording newer than a 78; Romania's words differ from the law's in a
little punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto
Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px sheet;
Azerbaijan's words are carried as Ahmad Javad's, as its laws have them;
Andorra's Greek and the United States' Swedish names differ from Map's; the
Dominican Republic waits on a call about Law 210-19; and the Philippines,
Iceland, Lithuania and Costa Rica are left out on their anthem laws. The Ghibli
prompts were not recorded. Window Seat's spacing and placements are to be shown
side by side with the system font before any is chosen.

## [0.63.0] 2026-12-17

A new app, Time, for reading a clock: an analog face set by tapping and a
24-hour flip clock, said aloud in English, Arabic and German, with the game and
the courtyard the other apps share.

Needs saha ≥ 0.8.0, sada ≥ 0.13.0 and baab ≥ 0.7.0, each the first to know Time;
production runs exactly these — each said so at `/health` on 2026-12-17.

### Added
- **Time, a new app for reading a clock** — time.sawt.info, the eleventh. The
  analog face is set by tapping, not dragging: an hour number on the inner ring
  moves the hour hand there, a minute on the outer ring, in fives, the minute
  hand, each hand in its ring's colour, red for hours and blue for minutes. The
  hour hand moves on with the minutes as a real one does, and turns the short
  way — 12 to 1 a step on — but clockwise when half the face is as short either
  way; the minute hand turns by the minutes, back when they go down, so 55 past
  to 5 past sweeps anticlockwise and the two hands move as one clock. The
  digital clock is a flip clock, 24-hour and to the minute, its hours and
  minutes each set with a + and a − in their colour, flipping forward on a + and
  the same flip run backwards on a −; holding repeats, and each part wraps on
  its own. ⚙️'s 👁️ switches between the two, drawn as small icons of themselves
  at 11:14. The interface is in English, Arabic and German
- **Time says the time aloud** — in English by Ava, Arabic by Fatima and German
  by Katja, the voices the other apps speak in, chosen in the bar and said once
  the hands or the + and − rest; 🔊/🔇 mutes it. It is stitched from short clips
  through Web Audio rather than recorded whole: on the face 35 a language, read
  as people read one — "quarter to six"; "السادسة إلا ربعًا", the hour first as
  an ordinal; "Viertel vor sechs", and "halb sechs" for 5:30 — each on-the-hour
  time a whole clip, since a word that ends a sentence falls. The flip clock is
  read in 24-hour time: "sixteen oh five", "nine thirty", "zero forty-five", the
  hour's leading zero dropped; "السادسة عشرة وخمس دقائق" in formal Arabic, the
  minutes counted in دقيقة, تمامًا on the hour and منتصف الليل for 00; "sechzehn
  Uhr fünf", and "sechzehn Uhr" on the hour — 84, 84 and 107 clips. Its hours
  always lead on, so English's and German's are cut out of "… twenty" and "… Uhr
  zwanzig" at the quiet the sound itself shows, Edge's word timings running 0.13
  to 0.18 s ahead of it, and Arabic's carry their case vowel. Picked by ear
  where the voice went wrong: English's four and five, recorded with a comma;
  Arabic's :15 and :20 on the face; the twenties, given a sukun on their و to
  keep the long u; and the 50 minutes ending in ة, given ه to say so they end on
  "h" while the text keeps its ة. The display writes the time in words in the
  language heard. `src/say.ts` holds the clips and `tools/regen-audio.py`
  records them from it. Kept on the device as the other apps keep theirs, in
  `time-audio`, ✈️ keeping every clip of the languages shown
- **Time's game: clock cards** — 🕹️, the shared game: a hand of cards of the
  clock chosen in ⚙️ and a time said for the child to tap, the bar showing it so
  it can be played muted. 10, 20 or 50 cards a round, 10 to start, set in ⚙️'s
  🕹️; laid out in time order, as Number keeps its numbers and Week its days, and
  half of each hand in pairs easy to mistake for each other — the hands swapped,
  a step or an hour off, and on the flip clock twelve hours off. Rounds go to
  sada labelled by language and clock ("en analog"). Setting the hands to a time
  said was weighed as a second way to play and left: cards are the game the
  other apps and the courtyard share
- **Time's courtyard, 🏟️** — saha's race, wired as Number's is. saha takes codes
  of lower-case letters, digits and hyphens, so a raced card is a time of day as
  four digits, 1545, and each child draws it on their own clock and hears it in
  their own language: a face and a flip clock race the same round. Each clock
  offers what it can show, in fives — the face 00:00 to 11:55, the flip clock
  the whole day, its 1440 minutes being more than saha takes a player — so a
  room with a face in it races the morning. The animal to be sits in ⚙️'s 🕹️ and
  travels with baab's settings
- **Time signs in and reports** — baab's sign-in in ⚙️'s 👤, a signed-in player's
  settings kept under `time`; one anonymous open and the languages chosen to
  sada, and 💬 in 👤, the feedback sheet, able to point at either clock
- **Home's Time tile** — on the landing page, out of beta, with its clock icon

Deployment notes: nothing to configure — Time's Vercel project, `time`, is set
up like the others (Root Directory `apps/time`, Vite, Node 24.x, Web Analytics
on), and time.sawt.info points at it. After the merge, check that Vercel started
eleven production builds, not ten — 0.62.0's merge started all ten — then that
time.sawt.info serves this version: it has answered since 2026-12-16 from the
project's first deployment, the first draft, which Vercel made production when
the project was created, every push since being a preview. Then that Home's tile
opens it, that a time is said on both clocks in each of the three languages, and
that 🏟️ opens a courtyard. New this version: Time's Arabic display words —
الساعة الرابعة on the hour, and والنصف إلا خمس دقائق and والنصف وخمس دقائق for
25 and 35 past — are choices that want a reader, as do its own Arabic interface
strings; its German, the 18 interface strings of its own and the clips, has not
been read by a German speaker, the face heard and kept, the flip clock checked
in the pane. A courtyard in Time races in fives and without the solo hand's easy
pairs, saha dealing at random. Local dev keeps sada off in Time's `.env.local`,
sada admitting localhost, so 💬 is not drawn there. Still open from 0.62.0:
Morocco's words carry a hand correction to the dahir's text, so a re-fetch with
`--force` would undo it, as it would Egypt's and Puerto Rico's; Morocco's MIDI
stays out of the repository, its PD-self tag on Commons not trusted. Still open
from 0.61.0: Colour's fifteen and Week's 23 Portuguese names, and `language.pt`
in eight and ten dictionaries, were machine-drafted and not heard by anyone who
speaks Portuguese, and want a reader like the rest. Still open from 0.60.0:
Kazakhstan rests on Kazakh law, which fails where the term is life plus seventy:
Qaldayaqov's music is protected there until the end of 2062, Najimedenov's words
until 2053, and Nazarbayev, who revised them, is living; its anthem law forbids
building other works on the anthem, which 🎼, being the tune itself, is not read
as doing. The new rule opens what was left on terms alone — Bosnia and
Herzegovina, and China's and Pakistan's words, Morocco having come in on it in
0.62.0 — but not the countries left out on anthem laws, nor Greenland, which has
no free recording. Qatar has no 🎼 until a legible sheet turns up; BitMidi's two
files are the anthem of 1954 to 1996. Still open from 0.57.0: a courtyard round
on Week's timeline, which local dev cannot reach — a room of two new Weeks (23
names), and one with a Week from 0.56.0 in it (the days alone, the months and
seasons dimmed). Still open from 0.58.0: San Marino plays the anthem as it
stands, and its recording and 🎼 follow the official version when the bill before
its Council is passed, which nothing flags, so it is checked by hand; Tonga's
and San Marino's 🎺 are renderings, not performances; Myanmar's words rest on its
2019 copyright act leaving the constitution unprotected, U Sein Mya Maung's
death year being unknown; and Guatemala's ban on singing a shortened version is
not read as a block, the app singing nothing. The Install Command pending
stands: none of the eleven Vercel projects sets one, so each runs Vercel's
default install, where the root README says to override it with `npm ci
--include-workspace-root --workspace=<app>`. Carried by choice: Face's home tile
stays beta-gated, a one-word change in `apps/home/src/apps.ts`. Outside this
repository: Fly.io's data processing agreement is pre-signed by Fly and active
only once the customer signs it (fly.io/documents). Still open: the strings want
a native reader, Arabic first — the feedback sheet's 21 `feedback.*` and the
sign-in sheet's 40 `baab.*` and `tab.profile`, machine-drafted in eight
languages, 68 dictionaries with Week's Hebrew, and Week's Spanish dictionary
besides — Verb's Spanish words, the notice's Arabic, German and Swedish, which
bind as much as its English, and Colour's Spanish and Turkish names with their
`language.es` and `language.tr`. English 0–12 in Number are still the recordings
of an archive.org upload that states no licence, where thirteen and up are
Ava's; German's 84 words past twenty were heard but not read by a German
speaker. Six apps have no round length — color, week, face, number, verb and
dino — so a round is the whole board: ten cards in Dino, 105 in Number's
English, German and Swedish, and 23 in Week. ARCHITECTURE.md §12 wants one
drawing for both machines, and §12's solo states are still unnamed in `useGame`;
the item lists still lock for the whole of a room. Sign-in mail goes through
Resend, a US company sending through Amazon Web Services; moving it to a
European provider is in baab's TODO. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. baab's `/v1/verify` still answers
`{status:"ok"}` where the profile would save a round trip, and a session lasts
180 days from sign-in whatever its use. Anthem: 👥 and 🎤 stay beta, seven
countries with a choir and three with a solo voice, out of eighty-two;
Australia's 🎤 is open, Peter Dawson's 1927 being too long and opening on an
orchestral introduction; China and Pakistan carry no words, which the new rule
now allows; Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of a
sung recording newer than a 78; Romania's words differ from the law's in a
little punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto
Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px sheet;
Azerbaijan's words are carried as Ahmad Javad's, as its laws have them;
Andorra's Greek and the United States' Swedish names differ from Map's; the
Dominican Republic waits on a call about Law 210-19; and the Philippines,
Iceland, Lithuania and Costa Rica are left out on their anthem laws. The Ghibli
prompts were not recorded. Window Seat's spacing and placements are to be shown
side by side with the system font before any is chosen.

## [0.62.0] 2026-12-15

Anthem adds Morocco, and Jordan's words are now the whole anthem.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.61.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-12-15.

### Added
- **Anthem adds Morocco** — النشيد الشريف, its eighty-second country, on the
  rule of 0.60.0: Léo Morgan's music is in term until 2054 and Ali Squalli
  Houssaini's words until 2088, so it is carried by choice. 🎺 is the United
  States Navy Band's recording, the anthem once in F minor; the band starts on
  the first sung note, so there is no intro. 🎼 is the tune of a band MIDI on
  Commons, checked against the official score printed with Dahir 1-05-99 of
  2005, at that score's ♩ = 72, chosen by ear over the band's 67. The words are
  all twenty lines, from Wikipedia's vowelled Arabic, with line 8's "ذِكْرَىٰ"
  corrected by hand to "ذِكْرُ", the "ذكر" of the official text in the dahir's
  annex. The dahir fixes the words and the score and sets no limit on the
  anthem's use. No 🎤 or 👥: nothing sung is on Commons

### Changed
- **Jordan's words are the whole anthem** — four stanzas, the chorus written out
  after the second, third and fourth: 27 lines where 0.60.0 carried the short
  form's three. The recording and 🎼 stay the short form the band plays.
  `fetch-lyrics.py` takes them from the same page, skipping its stanza numbers
  and chorus labels; "عاش المليك" is still written once where it is sung twice

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.61.0's merge started all ten, as its statuses
on GitHub show — then that Anthem lists Morocco, plays its 🎺 from the first note
with no 🥁, and plays its 🎼. New this version: Morocco's words carry a hand
correction to the dahir's text, so a re-fetch with `--force` would undo it, as
it would Egypt's and Puerto Rico's; Morocco's MIDI stays out of the repository,
its PD-self tag on Commons not trusted, the file being one of the 1991 World
Atlas set. Still open from 0.61.0: Colour's fifteen and Week's 23 Portuguese
names, and `language.pt` in eight and ten dictionaries, were machine-drafted and
not heard by anyone who speaks Portuguese, and want a reader like the rest.
Still open from 0.60.0: Kazakhstan rests on Kazakh law, which fails where the
term is life plus seventy: Qaldayaqov's music is protected there until the end
of 2062, Najimedenov's words until 2053, and Nazarbayev, who revised them, is
living; its anthem law forbids building other works on the anthem, which 🎼,
being the tune itself, is not read as doing. The new rule opens what was left on
terms alone — Bosnia and Herzegovina, and China's and Pakistan's words, Morocco
having come in on it in this version — but not the countries left out on anthem
laws, nor Greenland, which has no free recording. Qatar has no 🎼 until a legible
sheet turns up; BitMidi's two files are the anthem of 1954 to 1996. Still open
from 0.57.0: a courtyard round on Week's timeline, which local dev cannot reach
— a room of two new Weeks (23 names), and one with a Week from 0.56.0 in it (the
days alone, the months and seasons dimmed). Still open from 0.58.0: San Marino
plays the anthem as it stands, and its recording and 🎼 follow the official
version when the bill before its Council is passed, which nothing flags, so it
is checked by hand; Tonga's and San Marino's 🎺 are renderings, not performances;
Myanmar's words rest on its 2019 copyright act leaving the constitution
unprotected, U Sein Mya Maung's death year being unknown; and Guatemala's ban on
singing a shortened version is not read as a block, the app singing nothing. The
Install Command pending stands: none of the ten Vercel projects sets one, so
each runs Vercel's default install, where the root README says to override it
with `npm ci --include-workspace-root --workspace=<app>`. Carried by choice:
Face's home tile stays beta-gated, a one-word change in `apps/home/src/apps.ts`.
Outside this repository: Fly.io's data processing agreement is pre-signed by Fly
and active only once the customer signs it (fly.io/documents). Still open: the
strings want a native reader, Arabic first — the feedback sheet's 21
`feedback.*` and the sign-in sheet's 40 `baab.*` and `tab.profile`,
machine-drafted in eight languages, 68 dictionaries with Week's Hebrew, and
Week's Spanish dictionary besides — Verb's Spanish words, the notice's Arabic,
German and Swedish, which bind as much as its English, and Colour's Spanish and
Turkish names with their `language.es` and `language.tr`. English 0–12 in Number
are still the recordings of an archive.org upload that states no licence, where
thirteen and up are Ava's; German's 84 words past twenty were heard but not read
by a German speaker. Six apps have no round length — color, week, face, number,
verb and dino — so a round is the whole board: ten cards in Dino, 105 in
Number's English, German and Swedish, and 23 in Week. ARCHITECTURE.md §12 wants
one drawing for both machines, and §12's solo states are still unnamed in
`useGame`; the item lists still lock for the whole of a room. Sign-in mail goes
through Resend, a US company sending through Amazon Web Services; moving it to a
European provider is in baab's TODO. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. baab's `/v1/verify` still answers
`{status:"ok"}` where the profile would save a round trip, and a session lasts
180 days from sign-in whatever its use. Anthem: 👥 and 🎤 stay beta, seven
countries with a choir and three with a solo voice, out of eighty-two;
Australia's 🎤 is open, Peter Dawson's 1927 being too long and opening on an
orchestral introduction; China and Pakistan carry no words, which the new rule
now allows; Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of a
sung recording newer than a 78; Romania's words differ from the law's in a
little punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto
Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px sheet;
Azerbaijan's words are carried as Ahmad Javad's, as its laws have them;
Andorra's Greek and the United States' Swedish names differ from Map's; the
Dominican Republic waits on a call about Law 210-19; and the Philippines,
Iceland, Lithuania and Costa Rica are left out on their anthem laws. The Ghibli
prompts were not recorded. Window Seat's spacing and placements are to be shown
side by side with the system font before any is chosen.

## [0.61.0] 2026-12-13

Colour and Week speak Portuguese, as it is said in Portugal, in the voice Flag
already speaks it in.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.60.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-12-13.

### Added
- **Colour speaks Portuguese** — its ninth sound language: all fifteen colours
  said by Raquel (pt-PT), the voice Flag speaks Portuguese in, so the names are
  Portugal's — Castanho, Cinzento, Cor-de-rosa — and teal is Azul-petróleo, the
  petrol blue German, Swedish, Arabic and Turkish name it after. Spanish's
  *Morado* has its Portuguese match in *Roxo*. `language.pt` names it in all
  eight interface languages, in Flag's words. New paths, so no cache raise
- **Week speaks Portuguese** — its tenth sound language: all 23 names said by
  Raquel — Domingo, Segunda-feira to Sexta-feira and Sábado, Janeiro to
  Dezembro, Inverno to Outono — the days in their full forms rather than
  Portugal's everyday segunda and terça. `language.pt` names it in all ten
  interface languages, Spanish's included. Sound only: the interface stays in
  its ten languages. New paths, so no cache raise

### Changed
- **Colour's and Week's `tools/regen-audio.py` ask again when the speech
  service refuses a word** — it answered Raquel with no audio for a third of
  Colour's words as written, a different third each run, and kept refusing
  that exact request, while the same word in lower case, with a full stop or
  comma after it, or one per cent faster came back. Both tools now try those
  harmless variants in turn and print which one was said, where before the
  first refusal stopped the run

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.60.0's merge started all ten, as its statuses
on GitHub show — then that Colour offers Portuguese and says "azul-petróleo" for
teal, and that Week offers Portuguese and says "verão" for summer. New this
version: Colour's fifteen and Week's 23 Portuguese names, and `language.pt` in
eight and ten dictionaries, were machine-drafted and not heard by anyone who
speaks Portuguese, and want a reader like the rest. Still open from 0.60.0:
Kazakhstan rests on Kazakh law, which fails where the term is life plus seventy:
Qaldayaqov's music is protected there until the end of 2062, Najimedenov's words
until 2053, and Nazarbayev, who revised them, is living; its anthem law forbids
building other works on the anthem, which 🎼, being the tune itself, is not read
as doing. The new rule opens what was left on terms alone — Bosnia and
Herzegovina, Morocco, and China's and Pakistan's words — but not the countries
left out on anthem laws, nor Greenland, which has no free recording. Qatar has
no 🎼 until a legible sheet turns up; BitMidi's two files are the anthem of 1954
to 1996. Still open from 0.57.0: a courtyard round on Week's timeline, which
local dev cannot reach — a room of two new Weeks (23 names), and one with a Week
from 0.56.0 in it (the days alone, the months and seasons dimmed). Still open
from 0.58.0: San Marino plays the anthem as it stands, and its recording and 🎼
follow the official version when the bill before its Council is passed, which
nothing flags, so it is checked by hand; Tonga's and San Marino's 🎺 are
renderings, not performances; Myanmar's words rest on its 2019 copyright act
leaving the constitution unprotected, U Sein Mya Maung's death year being
unknown; and Guatemala's ban on singing a shortened version is not read as a
block, the app singing nothing. The Install Command pending stands: none of the
ten Vercel projects sets one, so each runs Vercel's default install, where the
root README says to override it with `npm ci --include-workspace-root
--workspace=<app>`. Carried by choice: Face's home tile stays beta-gated, a
one-word change in `apps/home/src/apps.ts`. Outside this repository: Fly.io's
data processing agreement is pre-signed by Fly and active only once the customer
signs it (fly.io/documents). Still open: the strings want a native reader,
Arabic first — the feedback sheet's 21 `feedback.*` and the sign-in sheet's 40
`baab.*` and `tab.profile`, machine-drafted in eight languages, 68 dictionaries
with Week's Hebrew, and Week's Spanish dictionary besides — Verb's Spanish
words, the notice's Arabic, German and Swedish, which bind as much as its
English, and Colour's Spanish and Turkish names with their `language.es` and
`language.tr`. English 0–12 in Number are still the recordings of an archive.org
upload that states no licence, where thirteen and up are Ava's; German's 84
words past twenty were heard but not read by a German speaker. Six apps have no
round length — color, week, face, number, verb and dino — so a round is the
whole board: ten cards in Dino, 105 in Number's English, German and Swedish, and
23 in Week. ARCHITECTURE.md §12 wants one drawing for both machines, and §12's
solo states are still unnamed in `useGame`; the item lists still lock for the
whole of a room. Sign-in mail goes through Resend, a US company sending through
Amazon Web Services; moving it to a European provider is in baab's TODO. Vercel
takes its Node version from `engines`, whose range moves to a newer major the
day Vercel adds one, where CI's `node-version: 24` moves only by hand. baab's
`/v1/verify` still answers `{status:"ok"}` where the profile would save a round
trip, and a session lasts 180 days from sign-in whatever its use. Anthem: 👥 and
🎤 stay beta, seven countries with a choir and three with a solo voice, out of
eighty-one; Australia's 🎤 is open, Peter Dawson's 1927 being too long and
opening on an orchestral introduction; China and Pakistan carry no words, which
the new rule now allows; Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥
for want of a sung recording newer than a 78; Romania's words differ from the
law's in a little punctuation; Bangladesh's 🎼 rests on a share-alike engraving;
Puerto Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px
sheet; Azerbaijan's words are carried as Ahmad Javad's, as its laws have them;
Andorra's Greek and the United States' Swedish names differ from Map's; the
Dominican Republic waits on a call about Law 210-19; and the Philippines,
Iceland, Lithuania and Costa Rica are left out on their anthem laws. The Ghibli
prompts were not recorded. Window Seat's spacing and placements are to be shown
side by side with the system font before any is chosen.

## [0.60.0] 2026-12-08

Anthem has four new countries, for eighty-one: Kazakhstan, Qatar, Saudi Arabia
and Jordan. The last three are the first carried by choice while their
composers or poets are in term, as the anthem sites carry them. Verb speaks
Spanish, its fifth sound language.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.59.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-12-08.

### Added
- **Anthem adds Kazakhstan** — Менің Қазақстаным: the United States Navy
  Band's public-domain recording, verse, chorus, verse, chorus, chorus at about
  106, with no intro; a 🎼 in D minor at 106, read from Philip Schäfer's
  engraving on nationalanthems.info (CC BY 4.0, and CC BY-SA 3.0 on Commons,
  credited both ways) and moved down a whole tone to the band's key; and both
  verses with the chorus after each, as the law on state symbols prints them.
  Carried on Kazakh law, which makes the anthem a state symbol and leaves state
  symbols and laws outside copyright; abroad Qaldayaqov's music is in term until
  the end of 2062. No 🎤 or 👥: the sung recordings are the government's, and
  their exemption covers the anthem, not the performers. Kazakh joins the
  anthem languages
- **Anthem adds Qatar and Saudi Arabia** — both the Navy Band's recordings,
  with their words in Arabic. Qatar's السلام الأميري opens on its side drum's
  two bars, the 🥁 intro, cut at 2.51 s, and carries the chorus, both verses
  and the chorus again; it has no 🎼, its only sheet being a scan too blurred
  to read note by note. Saudi Arabia's عاش المليك starts on its first note and
  has a 🎼 in F major at 82, read from the "orchestra basic line" written out
  at Radio Riyadh by Tarek Ali, on nationalanthems.info (CC BY 4.0, credited in
  Anthem's README), with Khafaji's words of 1984. Neither has a 🎤 or 👥,
  nothing sung being free
- **Anthem adds Jordan** — السلام الملكي الأردني, the short form that is
  played on almost every occasion: the Navy Band's recording with its
  side-drum roll as the 🥁 intro, cut at 2.60 s; a 🎼 in F major at 78 from
  the 1991 World Atlas MIDI on BitMidi, the anthem unchanged since 1946; and
  the first stanza as words. No 🎤 or 👥, nothing sung on Commons
- **Verb speaks Spanish** — its fifth sound language: all seven verbs at all
  four moments, 28 words said by Elvira (es-ES), the voice Week and Colour
  speak Spanish in, recorded by `tools/regen-audio.py` and heard on a review
  page. ❗ is the tú command, ¡Come!, as Week's Spanish is; ⏳ is the
  progressive, Está comiendo, because the plain present, come, is the
  command's own word; ⏪ is the pretérito, Comió, and ⌛ the perfecto, Ha
  comido. Spanish is named in all eight interface languages. New paths, so no
  cache raise

### Changed
- **Anthem carries an anthem still in its author's term, by choice** — until
  now it carried only music and words that were free, their authors long dead
  or the country's own law putting the anthem outside copyright, as Iran's and
  Kazakhstan's do. The anthem sites treat national anthems as free to play,
  and Anthem now does the same: Qatar, Saudi Arabia and Jordan came in on it,
  each file saying plainly that it is a choice and not a licence, with the
  term written out. Recordings are unchanged, carried only when the
  performance is free. Anthem's README and `tools/fetch-lyrics.py` say so

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.59.0's merge started all ten, as its statuses
on GitHub show — then that Anthem shows eighty-one countries and plays
Kazakhstan, Qatar, Saudi Arabia and Jordan, and that Verb offers Spanish and a
tap on ⏳ eat says "está comiendo". New this version: Verb's 28 Spanish words
and its `language.es` in eight dictionaries were machine-drafted and want a
native reader like the rest. Kazakhstan rests on Kazakh law, which fails where
the term is life plus seventy: Qaldayaqov's music is protected there until the
end of 2062, Najimedenov's words until 2053, and Nazarbayev, who revised them,
is living; its anthem law forbids building other works on the anthem, which
🎼, being the tune itself, is not read as doing. The new rule opens what was
left on terms alone — Bosnia and Herzegovina, Morocco, and China's and
Pakistan's words — but not the countries left out on anthem laws, nor
Greenland, which has no free recording. Qatar has no 🎼 until a legible sheet
turns up; BitMidi's two files are the anthem of 1954 to 1996. Still open from
0.57.0: a courtyard round on Week's timeline, which local dev cannot reach — a
room of two new Weeks (23 names), and one with a Week from 0.56.0 in it (the
days alone, the months and seasons dimmed). Still open from 0.58.0: San Marino
plays the anthem as it stands, and its recording and 🎼 follow the official
version when the bill before its Council is passed, which nothing flags, so it
is checked by hand; Tonga's and San Marino's 🎺 are renderings, not
performances; Myanmar's words rest on its 2019 copyright act leaving the
constitution unprotected, U Sein Mya Maung's death year being unknown; and
Guatemala's ban on singing a shortened version is not read as a block, the app
singing nothing. The Install Command pending stands: none of the ten Vercel
projects sets one, so each runs Vercel's default install, where the root README
says to override it with `npm ci --include-workspace-root --workspace=<app>`.
Carried by choice: Face's home tile stays beta-gated, a one-word change in
`apps/home/src/apps.ts`. Outside this repository: Fly.io's data processing
agreement is pre-signed by Fly and active only once the customer signs it
(fly.io/documents). Still open: the strings want a native reader, Arabic first —
the feedback sheet's 21 `feedback.*` and the sign-in sheet's 40 `baab.*` and
`tab.profile`, machine-drafted in eight languages, 68 dictionaries with Week's
Hebrew, and Week's Spanish dictionary besides — the notice's Arabic, German and
Swedish, which bind as much as its English, and Colour's Spanish and Turkish
names with their `language.es` and `language.tr`. English 0–12 in Number are
still the recordings of an archive.org upload that states no licence, where
thirteen and up are Ava's; German's 84 words past twenty were heard but not read
by a German speaker. Six apps have no round length — color, week, face, number,
verb and dino — so a round is the whole board: ten cards in Dino, 105 in
Number's English, German and Swedish, and 23 in Week. ARCHITECTURE.md §12 wants
one drawing for both machines, and §12's solo states are still unnamed in
`useGame`; the item lists still lock for the whole of a room. Sign-in mail goes
through Resend, a US company sending through Amazon Web Services; moving it to
a European provider is in baab's TODO. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. baab's `/v1/verify` still answers
`{status:"ok"}` where the profile would save a round trip, and a session lasts
180 days from sign-in whatever its use. Anthem: 👥 and 🎤 stay beta, seven
countries with a choir and three with a solo voice, out of eighty-one;
Australia's 🎤 is open, Peter Dawson's 1927 being too long and opening on an
orchestral introduction; China and Pakistan carry no words, which the new rule
now allows; Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of
a sung recording newer than a 78; Romania's words differ from the law's in a
little punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto
Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px sheet;
Azerbaijan's words are carried as Ahmad Javad's, as its laws have them;
Andorra's Greek and the United States' Swedish names differ from Map's; the
Dominican Republic waits on a call about Law 210-19; and the Philippines,
Iceland, Lithuania and Costa Rica are left out on their anthem laws. The Ghibli
prompts were not recorded. Window Seat's spacing and placements are to be shown
side by side with the system font before any is chosen.

## [0.59.0] 2026-12-05

Week reads and speaks Spanish: Español joins the interface languages, the first
app in sawt with a Spanish dictionary, and is Week's ninth sound language, all
23 names said by Elvira, the voice Colour already speaks Spanish in.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.58.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-12-05.

### Added
- **Week reads in Spanish** — Español joins the interface languages, the first
  app with a Spanish dictionary: its 172 keys machine-drafted in the familiar
  tú, as German's are in du, and every day, month and season named — Domingo
  to Sábado, Enero to Diciembre (on the line Ene to Dic, Sept for September),
  Invierno to Otoño. A browser set to Spanish opens Week in it, and `?l=es`
  links to it
- **Week speaks Spanish** — Spanish is a sound language too, Week's ninth: all
  23 names said by Elvira (es-ES), the voice Colour speaks Spanish in,
  recorded by `tools/regen-audio.py` from the item files and heard on a review
  page before they were kept. `language.es` names it in all ten dictionaries.
  An interface in Spanish now starts on Spanish sounds. New paths, so no cache
  raise

### Fixed
- **The sun's four days no longer run into each other on a phone** — at 375 px
  "23 Sep" ran into "21 Dec" in every language, Spanish's "Sept" a little
  more: the crowded fallback was measured at the weight of plain text but
  drawn bold, and checked where the labels would stand before the last one was
  clamped clear of the arrow. Each fallback is now checked where its labels
  stand, at the weight they are drawn in, and where even the signs crowd only
  the dates are kept. A desktop shows all four in full, as before

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.58.0's merge started all ten, as its statuses
on GitHub show — then that Week offers Español under 👁️ and Spanish in its sound
list, and that a tap on Verano says it. New this version: Week's Spanish dictionary,
all 172 keys, was machine-drafted and wants a native reader like the rest.
Still open from 0.57.0: a courtyard round on Week's timeline, which local dev
cannot reach — a room of two new Weeks (23 names), and one with a Week from
0.56.0 in it (the days alone, the months and seasons dimmed). Still open from
0.58.0: San Marino plays the anthem as it stands, and its recording and 🎼
follow the official version when the bill before its Council is passed, which
nothing flags, so it is checked by hand; Tonga's and San Marino's 🎺 are
renderings, not performances; Myanmar's words rest on its 2019 copyright act
leaving the constitution unprotected, U Sein Mya Maung's death year being
unknown; and Guatemala's ban on singing a shortened version is not read as a
block, the app singing nothing. The Install Command pending stands: none of the
ten Vercel projects sets one, so each runs Vercel's default install, where the
root README says to override it with `npm ci --include-workspace-root
--workspace=<app>`. Carried by choice: Face's home tile stays beta-gated, a
one-word change in `apps/home/src/apps.ts`. Outside this repository: Fly.io's
data processing agreement is pre-signed by Fly and active only once the
customer signs it (fly.io/documents). Still open: the strings want a native
reader, Arabic first — the feedback sheet's 21 `feedback.*` and the sign-in
sheet's 40 `baab.*` and `tab.profile`, machine-drafted in eight languages, 68
dictionaries with Week's Hebrew, now with Week's Spanish besides — the notice's
Arabic, German and Swedish, which bind as much as its English, and Colour's
Spanish and Turkish names with their `language.es` and `language.tr`. English
0–12 in Number are still the recordings of an archive.org upload that states no
licence, where thirteen and up are Ava's; German's 84 words past twenty were
heard but not read by a German speaker. Six apps have no round length — color,
week, face, number, verb and dino — so a round is the whole board: ten cards in
Dino, 105 in Number's English, German and Swedish, and 23 in Week.
ARCHITECTURE.md §12 wants one drawing for both machines, and §12's solo states
are still unnamed in `useGame`; the item lists still lock for the whole of a
room. Sign-in mail goes through Resend, a US company sending through Amazon Web
Services; moving it to a European provider is in baab's TODO. Vercel takes its
Node version from `engines`, whose range moves to a newer major the day Vercel
adds one, where CI's `node-version: 24` moves only by hand. baab's `/v1/verify`
still answers `{status:"ok"}` where the profile would save a round trip, and a
session lasts 180 days from sign-in whatever its use. Anthem: 👥 and 🎤 stay
beta, seven countries with a choir and three with a solo voice, out of
seventy-seven; Australia's 🎤 is open, Peter Dawson's 1927 being too long and
opening on an orchestral introduction; China and Pakistan carry no words;
Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of a sung
recording newer than a 78; Romania's words differ from the law's in a little
punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto Rico's 🎺
is the 1860s danza by choice and its 🎼 rests on one 548 px sheet; Azerbaijan's
words are carried as Ahmad Javad's, as its laws have them; Andorra's Greek and
the United States' Swedish names differ from Map's; the Dominican Republic
waits on a call about Law 210-19; Saudi Arabia and Jordan are left in term; and
the Philippines, Iceland, Lithuania and Costa Rica are left out on their anthem
laws. The Ghibli prompts were not recorded. Window Seat's spacing and
placements are to be shown side by side with the system font before any is
chosen.

## [0.58.0] 2026-11-29

Anthem has ten new countries, for seventy-seven: El Salvador, Guatemala, Haiti,
Honduras, Malta, Moldova, Myanmar, Panama, San Marino and Tonga. Each plays a
recording, has a 🎼 melody in the recording's key, and eight carry their words.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.57.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-11-29.

### Added
- **Anthem has ten new countries** — El Salvador, Guatemala, Haiti, Honduras,
  Malta, Moldova, Myanmar, Panama, San Marino and Tonga, for seventy-seven,
  each taken through the seven steps and heard on a review page before its
  beta flag came down. Eight play the United States Navy Band's public-domain
  recording; San Marino and Tonga, which the band never recorded, play
  renderings from nationalanthems.info, CC BY 4.0, credited in Anthem's
  README, Tonga's by Keith Terrett. Every one has a 🎼 melody, its key measured
  from its recording; eight have their words. Malta's (Dun Karm, died 1961)
  and Guatemala's (José María Bonilla Ruano's revision of 1934, he died in
  1957) are still in copyright. Myanmar's words rest on its 2019 copyright
  act, which leaves the constitution unprotected, as the reviser's death year
  is unknown. None has a 🎤 or 👥: every sung recording found was a YouTube
  copy, a stadium crowd, or of unclear ownership. Maltese, Burmese and Tongan
  join the anthem languages, and Tonga's public-domain MIDI is committed. San
  Marino's is the anthem as it stands: a bill before its Council in 2026 would
  set an official instrumental version and words revised from Carducci, and
  when it is passed the recording and melody follow it. New paths, versioned
  by hash

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.57.0's merge started all ten, as its statuses
on GitHub show — then that Anthem shows seventy-seven countries and plays
Tonga's and Myanmar's. New this version: San Marino's recording and melody are
the anthem as it stands, and follow the official version when the bill before
its Council in 2026 is passed; Tonga and San Marino play renderings rather than
performances, as Palestine does, San Marino's page naming no maker; Myanmar's
words rest on its 2019 copyright act leaving the constitution unprotected, the
reviser U Sein Mya Maung's death year being unknown; and Guatemala's decree
43-97 forbids singing a shortened version, which the app, singing nothing, does
not do. Still open from 0.57.0: a courtyard round on Week's timeline, which
local dev cannot reach — a room of two new Weeks (23 names), and one with a
Week from 0.56.0 in it (the days alone, the months and seasons dimmed). The
Install Command pending stands: none of the ten Vercel projects sets one, so
each runs Vercel's default install, where the root README says to override it
with `npm ci --include-workspace-root --workspace=<app>`. Carried by choice:
Face's home tile stays beta-gated, a one-word change in `apps/home/src/apps.ts`.
Outside this repository: Fly.io's data processing agreement is pre-signed by
Fly and active only once the customer signs it (fly.io/documents). Still open:
the strings want a native reader, Arabic first — the feedback sheet's 21
`feedback.*` and the sign-in sheet's 40 `baab.*` and `tab.profile`,
machine-drafted in eight languages, 68 dictionaries with Week's Hebrew — the
notice's Arabic, German and Swedish, which bind as much as its English, and
Colour's Spanish and Turkish names with their `language.es` and `language.tr`.
English 0–12 in Number are still the recordings of an archive.org upload that
states no licence, where thirteen and up are Ava's; German's 84 words past
twenty were heard but not read by a German speaker. Six apps have no round
length — color, week, face, number, verb and dino — so a round is the whole
board: ten cards in Dino, 105 in Number's English, German and Swedish, and 23
in Week. ARCHITECTURE.md §12 wants one drawing for both machines, and §12's
solo states are still unnamed in `useGame`; the item lists still lock for the
whole of a room. Sign-in mail goes through Resend, a US company sending through
Amazon Web Services; moving it to a European provider is in baab's TODO. Vercel
takes its Node version from `engines`, whose range moves to a newer major the
day Vercel adds one, where CI's `node-version: 24` moves only by hand. baab's
`/v1/verify` still answers `{status:"ok"}` where the profile would save a round
trip, and a session lasts 180 days from sign-in whatever its use. Anthem: 👥
and 🎤 stay beta, seven countries with a choir and three with a solo voice, out
of seventy-seven; Australia's 🎤 is open, Peter Dawson's 1927 being too long and
opening on an orchestral introduction; China and Pakistan carry no words;
Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥 for want of a sung
recording newer than a 78; Romania's words differ from the law's in a little
punctuation; Bangladesh's 🎼 rests on a share-alike engraving; Puerto Rico's 🎺
is the 1860s danza by choice and its 🎼 rests on one 548 px sheet; Azerbaijan's
words are carried as Ahmad Javad's, as its laws have them; Andorra's Greek and
the United States' Swedish names differ from Map's; the Dominican Republic
waits on a call about Law 210-19; Saudi Arabia and Jordan are left in term; and
the Philippines, Iceland, Lithuania and Costa Rica are left out on their anthem
laws. The Ghibli prompts were not recorded. Window Seat's spacing and
placements are to be shown side by side with the system font before any is
chosen.

## [0.57.0] 2026-11-15

Week draws the year: its seven cards are replaced by one line of the current
year — seasons, months, numbered weeks and one week drawn out into its days —
and a round asks for all 23 names. Number counts on in Swedish, and its 🧹
works.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.56.0.

### Added
- **Week draws the year** — the seven cards are gone, and in their place one
  line of the current year: the seasons along the base (meteorology's whole
  months, winter December to February in the north), the months on them as
  wide as their days, the year's numbered weeks above, and one week drawn out
  through a funnel into its seven dated days. The sun's four days are marked —
  longest, shortest, and day = night twice — by Meeus's method for any year,
  dated in the player's own time zone; a small globe swaps north and south, a
  new setting kept by baab beside the first day. The first day still cuts the
  weeks: from Monday they are numbered by ISO 8601, from any other day week 1
  is the one holding 1 January. Arabic and Hebrew lay all of it out right to
  left, January on the right. A round asks for 23 names, the seven days,
  twelve months and four seasons, which meant 128 new recordings in Week's
  eight voices, recorded by a new `tools/regen-audio.py` that reads the words
  out of the item files, each heard on a review page before it was kept.
  Arabic says the Levant's months, كانون الثاني to كانون الأول, and changes
  voice from Amany to Fatima, from the Emirates, all 23 words re-recorded:
  Amany ends a word stopped on ف with an /s/, so الصيف and الخريف came out as
  aṣ-ṣays and al-kharīs, and no spelling changed that. The calendar is pure
  functions in `calendar.ts`, Week's first tests. A courtyard shared with an
  older Week deals the days alone, from what both have. The home tile says
  "days, weeks, months and seasons". Week's cacheVersion goes from 1 to 2, for
  the seven Arabic days replaced in place
- **Number counts on in Swedish** — the same 84 numbers as English and German,
  tjugoett to hundra, then tusen, tiotusen, hundratusen and en miljon,
  recorded with Sofie, the voice of thirteen to twenty, each heard on a review
  page beside twenty before it was kept. Counted as they are said, hundra and
  tusen rather than etthundra and ettusen, as German's are. The home tile says
  "numbers 0–20, more in three languages": naming them would wrap it to a
  third line. New paths, so no cache raise

### Fixed
- **🧹 works in Number** — it swept the board the round dealt, which Number
  never draws: the numbers keep their own order, so the button moved nothing.
  Now the numbers not yet played come first and the played ones after them,
  each half smallest to largest, one-shot as everywhere: a number played after
  a sweep stays where it is until the next one. The game hooks say what their
  last sweep moved, `sweptAway` on `useGame` and `useRace`, and Number splits
  its own order by it, alone or in a courtyard. A room's sweep is dropped on
  every deal now: it held while it was a permutation of the board, and the
  next round can deal the same cards, so in any app a sweep could carry into
  the round after

Deployment notes: merged on 2026-11-15 with this section still a draft, and
written up in 0.58.0's preparation. Vercel started all ten production builds
for the merge, as its statuses on GitHub show. A courtyard round on Week's
timeline was not tried before the merge, local dev not reaching saha; it is
carried into 0.58.0's notes with the rest of the ledger as it stood.

## [0.56.0] 2026-11-10

Number counts past twenty in English and German: twenty-one to a hundred, then
a thousand, ten thousand, a hundred thousand and a million, 84 numbers in
each, recorded with the voices that already say thirteen to twenty. The other
ten languages keep 0–20, so no card is ever silent. From a thousand up a card
widens to fit its number, grouped in threes by a narrow space: 1 000 000.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.55.0;
production runs saha 0.7.0, sada 0.12.0 and baab 0.6.0 — each said so at
`/health` on 2026-11-10. sada moved to 0.12.0 on 2026-11-09, deployed for
Ruya's opens.

### Added
- **Number counts on in English and German** — twenty-one to a hundred, then a
  thousand, ten thousand, a hundred thousand and a million: 84 digit files
  named in those two and recorded with Ava and Katja, the voices of thirteen
  to twenty, each heard on a review page beside twenty before it was kept.
  German counts as it is said, hundert and tausend rather than the formal
  einhundert and eintausend, up to eine Million. A digit is now on the board
  only in a language that names it (`spokenIn` in `Digit.ts`), so the other
  ten keep 0–20 and no card is ever silent. They show from the first visit, as
  anything new does; ⚙️'s checklist or `?i=0-20` narrows the board again.
  Flight mode caches each language's own, and catches numbers put back on the
  board as it did languages shown again. A share link carries the range chosen
  rather than the board, so one copied in Swedish does not hide the numbers
  English and German have, and a courtyard deals from the intersection of
  every child's pool as before, so these come up only when everyone can hear
  them. From a thousand up a card widens to its number rather than shrinking
  its digits, grouped in threes by a narrow no-break space (1 000 000), chosen
  on the review page over 1,000,000 and 1000000; the settings checklist and
  the feedback sheet show the same faces. `regen-audio.py` records, without
  `--only`, just the digits a language names. The home tile says "numbers
  0–20, more in English and German". New paths, so no cache raise

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.55.0's merge started all ten, as its
statuses on GitHub show, like 0.49.0's to 0.54.0's, where 0.47.0's started
none — then that Number opens with 105 cards in English and German and 21 in
the other ten, and plays 21 and 1 000 000 in both. Outside this repository:
Fly.io's data processing agreement is pre-signed by Fly and active only once
the customer signs it (fly.io/documents), and until it is, the notice's "under
its own data processing terms" does not yet hold for Fly. The Install Command
pending stands: none of the ten Vercel projects sets one, so each runs
Vercel's default install, where the root README says to override it with
`npm ci --include-workspace-root --workspace=<app>`. Carried by choice: Face's
home tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`. New this version: English 0–12 are still the
recordings of an archive.org upload that states no licence, where thirteen and
up are Ava's; recording 0–12 with Ava would make English one voice and settle
it. German's 84 words, machine-drafted, were heard on the review page but not
read by a German speaker. Still open: the strings want a native reader, Arabic
first — the feedback sheet's 21 `feedback.*` and the sign-in sheet's 40
`baab.*` and `tab.profile`, machine-drafted in eight languages, 68
dictionaries with Week's Hebrew — the notice's Arabic, German and Swedish,
which bind as much as its English, and Colour's Spanish and Turkish names and
their `language.es` and `language.tr`. Sign-in mail goes through Resend, a US
company sending through Amazon Web Services even from its Frankfurt region;
moving it to a European provider is in baab's TODO, and the notice's table
changes with it. Vercel takes its Node version from `engines`, whose range
moves to a newer major the day Vercel adds one, where CI's `node-version: 24`
moves only by hand. A session lasts 180 days from sign-in whatever its use.
Six apps have no round length — color, week, face, number, verb and dino — so
a round is the whole board, ten cards in Dino and now 105 in Number's English
and German; ARCHITECTURE.md §12 wants one drawing for both machines and §12's
solo states are still unnamed in `useGame`; the item lists still lock for the
whole of a room. Anthem: 👥 and 🎤 stay beta, Australia's 🎤 is open, China and
Pakistan carry no words, Pakistan, Finland, Brazil and Estonia have no 🎤 or 👥
for want of a sung recording newer than a 78, Romania's words differ from the
law's in a little punctuation, Puerto Rico's 🎺 is the 1860s danza by choice
and its 🎼 rests on one 548 px sheet, the Dominican Republic waits on a call
about Law 210-19, and the Philippines, Iceland, Lithuania and Costa Rica are
left out on their anthem laws. Window Seat's spacing and placements are to be
shown side by side with the system font before any is chosen, and since this
version Number's cards from 1 000 up carry a narrow no-break space, which the
font would need as well.

## [0.55.0] 2026-11-08

Eleven anthems arrive in Anthem. Seven are sung in Spanish, already in the
app: Chile's, Colombia's, Cuba's, Venezuela's, Uruguay's, Ecuador's and
Bolivia's. Bulgaria's, Slovakia's, Latvia's and Azerbaijan's each bring a
new language for the words, Bulgaria's in Cyrillic. Chile and Azerbaijan
bring a choir each, both their governments' own recordings. Four came in on
a call about their laws, Slovakia, Uruguay, Ecuador and Bolivia, and three
were left out on theirs, like the Philippines: Iceland, Lithuania and Costa
Rica. Sixty-seven countries now, sixty-five with a written melody and seven
with a choir.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.54.0;
production runs saha 0.7.0, sada 0.11.0 and baab 0.6.0 — each said so at
`/health` on 2026-11-08. baab, down when 0.54.0 was prepared, answered again
on 2026-11-07.

### Added
- **Bulgaria joins Anthem** 🇧🇬 — Мила Родино: Tsvetan Radoslavov's words and
  music (he died in 1931), which since 12 July 1991 are the whole of the
  anthem, his first verse and chorus. 🎺 is the Navy Band's own 2003
  recording, public domain, complete, chosen by ear over a one-pass cut: a
  drum roll, the verse and chorus twice, then the music again for the 1964
  second verse, 119.5 s. Its intro is the roll, a `drum` cut at 5.7 s, so
  the melody has none. A 🎼 in F minor at 66, the choir score's printed
  tempo, chosen by ear from 60, 66 and 72 — read from the public-domain
  engraved sheet on Commons and checked note for note against a
  choir-and-piano score there, F minor measured from the recording. **The
  words are the first verse and chorus**, from Bulgarian Wikisource; the
  1964 verses are neither the anthem now nor free. No 🎤 or 👥: the
  parliament's sung recording is tagged with an exemption that covers laws,
  not a choir's recording
- **Slovakia joins Anthem** 🇸🇰 — Nad Tatrou sa blýska: Janko Matúška's words
  (he died in 1877) to a folk tune, and **the melody from the state-symbols
  act itself**, the score in Annex 5 of Act 63/1993, an official text. **In
  by a call on the law**: the act says the state symbols may be used only in
  the manner it sets out and lists ceremonial occasions, but forbids no
  other use outright. 🎺 is the Navy Band's own MP3, public domain, one
  stanza in G minor, 32.0 s, no intro; the government's recordings came with
  no terms of use and were left. A 🎼 in G minor at 88, the act's printed
  tempo: 40 beats, the band following it within 0.18 s. **The words are both
  stanzas**, the anthem as the act defines it, in the act's own text. No 🎤
  or 👥
- **Latvia joins Anthem** 🇱🇻 — Dievs, svētī Latviju!: Kārlis Baumanis's
  words and music (he died in 1905), which Latvian copyright law also puts
  outside copyright as a state anthem. The anthem law allows it at public
  events in solemn conditions and fines only flagrant disrespect. 🎺 is the
  Navy Band's 1995 recording, public domain, the whole anthem with each half
  twice, in B♭ major, 104.6 s, no intro. A 🎼 in B♭ at 72, chosen by ear from
  68, 72 and 76, and over the F that Cabinet regulation No. 14 sets for a
  single voice line — read from the public-domain engraved sheet on Commons,
  the law's annex score being too blurred to read, B♭ measured from the
  recording. **The words are the law's own text**, its annex's two quatrains
  with its commas. No 🎤 or 👥
- **Chile joins Anthem** 🇨🇱 — Himno Nacional de Chile: Ramón Carnicer's
  music (he died in 1855), Eusebio Lillo's fifth stanza (he died in 1910)
  and Bernardo de Vera y Pintado's chorus (he died in 1827), as decree 6476
  of 1980 fixes them; neither it nor decree 260 of 1990 limits other uses.
  **The 🎺 and the 👥 are the Government of Chile's own official recordings**,
  orchestral and with a choir, CC BY 3.0 Chile and credited in the README,
  the orchestral one chosen by ear over the Navy Band's. Both play
  Carnicer's introduction, a `prelude` cut at 20.1 s and 19.7 s, then the
  stanza and the chorus in C at about 107. A 🎼 in C at 108, the decree's:
  182 beats, the World Atlas MIDI's melody with **the chorus corrected to
  the decree** from Jo Hyo-roe's sheet on nationalanthems.info, CC BY 4.0
  and credited. **The words are the fifth stanza and the chorus**, the ones
  ceremonies sing, from the English article. The music is dated 1826, when
  Carnicer most likely wrote it in London
- **Azerbaijan joins Anthem** 🇦🇿 — Azərbaycan marşı: Uzeyir Hajibeyov's
  music (he died in 1948) to Ahmad Javad's words (he was executed in 1937),
  adopted on 27 May 1992. Azerbaijani copyright law leaves state symbols
  outside copyright, and the 2019 law on the anthem's use restricts only
  singing it in another language and distorting it. **The 🎺 is the Navy
  Band's**, public domain, in G minor, its intro the official score's
  opening roll and chord, a `fanfare` cut at 7.7 s. **The 👥 is the
  government's own**, from the president's site, CC BY 4.0 and credited:
  Aydın Əzimov's 1989 arrangement for large choir and orchestra, in D minor,
  its intro cut at 4.6 s. A 🎼 in D minor, the official key, at 69, both by
  ear: 140½ beats from the official score in the Presidential Library's book
  on the state symbols, read with the help of the engraving on
  nationalanthems.info, CC BY 4.0 and credited. **The words are the official
  text** as the president's site prints it
- **Colombia joins Anthem** 🇨🇴 — Himno Nacional de la República de Colombia:
  Oreste Síndici's music (he died in 1904) to Rafael Núñez's words (he died
  in 1894), first sung in Bogotá in 1887 and made the anthem by Law 33 of
  1920. The law on the national symbols and its 1991 decree ask for respect
  and forbid nothing else. 🎺 is the Navy Band's, public domain, the whole
  ceremonial form — introduction, chorus, first stanza, introduction and
  chorus — in E♭ at a steady 102, its intro a `prelude` cut at 17.9 s. A 🎼
  in E♭ at 102, the band's pace, chosen by ear from 102, 108 and 112: 206
  beats, **the soprano of José Rozo Contreras's arrangement for mixed
  choir**, the version decree 1963 of 1946 made official, in the Biblioteca
  Nacional de Colombia's 2007 edition on IMSLP, CC BY 4.0 and credited.
  **The words are the chorus once and the first stanza**, from the Spanish
  article's official text. No 🎤 or 👥: the one sung candidate is a copy from
  YouTube under a licence its uploader cannot grant
- **Cuba joins Anthem** 🇨🇺 — Himno de Bayamo: Perucho Figueredo's words and
  music (he was executed in 1870), with Antonio Rodríguez Ferrer's
  introduction of 1898 (he died in 1935). Law 128 of 2019 makes the anthem
  its first two stanzas, forbids it in advertising and asks for respect, and
  limits nothing else. 🎺 is the Navy Band's, public domain, in E♭ at a
  steady 110.5, the full file with the second stanza repeated, chosen by ear
  over the abridged one; its intro is Rodríguez Ferrer's introduction, a
  `prelude` cut at 16.8 s. A 🎼 in E♭ at 111, the band's pace, both by ear
  over the law's D and over 118 and 126: 95½ beats from Jo Hyo-roe's sheet
  on nationalanthems.info, CC BY 4.0 and credited, which agrees with the
  law's blurred score. **The words are the law's two stanzas**, as the
  Spanish article prints them. No 🎤 or 👥: the sung recordings are records of
  1907 and 1945, a field recording and a television capture
- **Venezuela joins Anthem** 🇻🇪 — Gloria al Bravo Pueblo: Vicente Salias's
  words and Juan José Landaeta's music of about 1810 (both were executed in
  1814), decreed the anthem in 1881. The symbols law of 2006 lets anyone
  perform it and fines disrespect or improper use as a regulation is to
  define, which could not be found. 🎺 is the Navy Band's, public domain, in
  B♭ at about 91: the chorus, the first stanza and the chorus again, no
  intro, holding the score's fermata. A 🎼 in A, the official score's key, at
  88 from its printed ♩ = 84–92, both by ear: 132 beats from the 1947
  official edition's reduction for voice and piano, in the Biblioteca
  Nacional de Venezuela's volume on IMSLP, CC BY 3.0 and credited. **The
  words are the chorus once and the first stanza**, from Spanish Wikisource.
  No 🎤 or 👥: the one free sung recording is a children's choir singing it in
  Wayuunaiki
- **Uruguay joins Anthem** 🇺🇾 — Himno Nacional de Uruguay: Francisco Acuña
  de Figueroa's words of 1833, reformed by him in 1845 (he died in 1862),
  and Francisco José Debali's music, adopted in 1848 (he died in 1859).
  **In by a call on the law**: the symbols decree of 1952 says the
  anthem may not be performed except whole unless the Executive authorizes
  it, and forbids no use outright. 🎺 is the Navy Band's complete version,
  public domain, in E♭ at a steady 141, 269.9 s, the longest in the app: the
  orchestral introduction, a `prelude` cut at 58.4 s, the chorus, the first
  stanza as far as its pause after "también libertad", the introduction's
  last 20 s and the chorus again, the shape the Uruguayan Army band plays. A
  🎼 in B♭, the key of the decrees of 1934 and 1979, at 144, the 1979
  decree's tempo for the chorus, both by ear: 427 beats from a c. 1900
  edition for voice and piano in the Sibley Music Library's scan on IMSLP,
  public domain, the stanza's notes written 1.8 times longer for the
  decree's ♩ = 80. **The words are the chorus once and the first stanza**,
  from the Spanish article. No 🎤 or 👥: the one free sung recording is a
  Victor 78
- **Ecuador joins Anthem** 🇪🇨 — Salve, oh Patria: Juan León Mera's words of
  1865 (he died in 1894) and Antonio Neumane's music of 1866 (he died in
  1871), made official on 29 September 1948. **In by a call on the law**:
  Congress's resolution R-22-055 of 2001 says sound reproductions are to use
  the national symphony orchestra's recording, and decree 1277 of 1977 drops
  the repeats in public performance; neither forbids any use outright. 🎺 is
  the Navy Band's complete version of about 1997, public domain, in F at a
  steady 113, 198.6 s: its introduction, a `prelude` cut at 33.4 s, then the
  chorus, the second stanza and the chorus again, each with its repeat. A 🎼
  in F, the key the resolution calls customary, at 104, the editions'
  printed tempo, both by ear: 306 beats from the Ministry of Education's
  1957 booklet on IMSLP, public domain, read with the help of the sheet on
  nationalanthems.info, CC BY 4.0 and credited. **The words are the chorus
  and the second stanza** in the text the 1948 decree made intangible, from
  the booklet: no wiki has it whole. No 🎤 or 👥
- **Bolivia joins Anthem** 🇧🇴 — Himno Nacional de Bolivia: José Ignacio de
  Sanjinés's words (he died in 1864) and Leopoldo Benedetto Vincenti's music
  (he died in 1914), first played in La Paz on 18 November 1845 and made the
  anthem in 1851. **In by a call on the law**: Supreme Decree 241 of 2009
  forbids any use of the symbols that does not give them "el valor cívico y
  el respeto que merecen", and asks for at least two stanzas wherever the
  anthem is sung, but names no use outright. 🎺 is the Navy Band's, public
  domain, in C at a steady 98, 98.6 s: its introduction, a `prelude` cut at
  11.4 s, then the first stanza and the chorus. A 🎼 in C at 98, the band's
  pace, by ear, the edition marking only Marcial: 126 beats from the
  Ministry of Education's 1943 official edition on IMSLP, public domain,
  each staff of its warped scan straightened before reading. **The words are
  the first stanza and the chorus**, from Spanish Wikisource. No 🎤 or 👥
- **Bulgarian, Slovak, Latvian and Azerbaijani join `NativeLanguage`**,
  Bulgarian in Cyrillic, and `fetch-lyrics.py` reads all eleven countries'
  words with the options it had. Slovakia's, Latvia's, Azerbaijan's and
  Ecuador's are shaped by hand from their official texts, so it refuses to
  overwrite them. Every new country's names come from Map's

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.54.0's merge started all ten, as its
statuses on GitHub show, like 0.49.0's to 0.53.0's, where 0.47.0's started
none — then that Anthem shows 🇧🇬, 🇸🇰, 🇱🇻, 🇨🇱, 🇦🇿, 🇨🇴, 🇨🇺, 🇻🇪, 🇺🇾, 🇪🇨 and 🇧🇴
and plays each, with Chile's and Azerbaijan's 👥 behind beta. Outside this
repository: Fly.io's data processing agreement is pre-signed by Fly and
active only once the customer signs it (fly.io/documents), and until it is,
the notice's "under its own data processing terms" does not yet hold for
Fly. The Install Command pending stands: none of the ten Vercel projects
sets one, so each runs Vercel's default install, where the root README says
to override it with `npm ci --include-workspace-root --workspace=<app>`.
Carried by choice: Face's home tile stays beta-gated, its subdomain
answering, a one-word change in `apps/home/src/apps.ts`. New this version:
nothing machine-drafted wants a reader. Four countries came in on a call
about laws that restrict how the anthem is used without naming a use like
this one — Slovakia's act, Uruguay's decree, Ecuador's resolution and
Bolivia's decree — and three stay out on laws that do, like the Philippines:
Iceland's 1983 anthem act, Lithuania's anthem law and Costa Rica's Ley 551.
The Dominican Republic waits on a call about Law 210-19. Bosnia and
Herzegovina's and Morocco's anthems and Gibraltar's own song are in
copyright, and Saudi Arabia's, looked at again, stays out until about 2063
under its new copyright law. Azerbaijan's words are carried as Ahmad
Javad's, as its anthem laws have them, though some scholars give them to
Jamo bey Jabrayilbeyli, who died in 1965. Still open: the strings want a
native reader, Arabic first — the feedback sheet's 21 `feedback.*` and the
sign-in sheet's 40 `baab.*` and `tab.profile`, machine-drafted in eight
languages, 68 dictionaries with Week's Hebrew — the notice's Arabic, German
and Swedish, which bind as much as its English, and Colour's Spanish and
Turkish names and their `language.es` and `language.tr`. Sign-in mail goes
through Resend, a US company sending through Amazon Web Services even from
its Frankfurt region; moving it to a European provider is in baab's TODO,
and the notice's table changes with it. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. A session lasts 180 days from
sign-in whatever its use. Six apps have no round length — color, week, face,
number, verb and dino; ARCHITECTURE.md §12 wants one drawing for both
machines and §12's solo states are still unnamed in `useGame`; the item
lists still lock for the whole of a room. Anthem: 👥 and 🎤 stay beta,
Australia's 🎤 is open, China and Pakistan carry no words, Pakistan, Finland,
Brazil and Estonia have no 🎤 or 👥 for want of a sung recording newer than a
78, Romania's words differ from the law's in a little punctuation, Puerto
Rico's 🎺 is the 1860s danza by choice and its 🎼 rests on one 548 px sheet,
and the Philippines is left out on Republic Act 8491. Window Seat's spacing
and placements are to be shown side by side with the system font before any
is chosen.

## [0.54.0] 2026-11-02

Three anthems arrive in Anthem, each bringing a new language for its words.
Estonia's is the tune Finland sings, with Jannsen's Estonian words. Serbia's
and Croatia's take their melodies and their words from their own anthem
laws, Serbia's in Cyrillic. Fifty-six countries now, fifty-four with a
written melody.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.53.0.
On 2026-11-02 saha answered 0.7.0 and sada 0.11.0 at `/health`, but **baab
did not answer**: both its machines were stopped, and Fly's proxy failed
every start with "machine has been migrated to worker-cf-arn1-2608", so
sign-in was down. It answered 0.6.0 on 2026-11-01.

### Added
- **Estonia joins Anthem** 🇪🇪 — Mu isamaa, mu õnn ja rõõm, the tune
  Finland sings: Fredrik Pacius's music (he died in 1891), its first 47
  notes Finland's first stanza note for note and the last held a beat
  longer, and Johann Voldemar Jannsen's words (he died in 1890). 🎺 is the
  Navy Band, public domain, one stanza with no intro, 31.2 s. A 🎼 in D♭
  major at 80, chosen by ear from 73, 80 and 88, neither sheet printing a
  number — read from the public-domain engraving on Commons and checked
  against a 1920 Estonian print there, D♭ measured from the recording.
  **The words are the first of Jannsen's three stanzas**, the one the band
  plays, from Estonian Wikisource. No 🎤 or 👥: the only sung recordings
  are 78s from 1908 and 1927, and Commons' "Official Instrumental Version"
  is a copy from YouTube under a licence its uploader does not seem able
  to grant
- **Serbia joins Anthem** 🇷🇸 — Боже правде: Davorin Jenko's music (he
  died in 1914) and Jovan Đorđević's words (he died in 1900) in the
  wording of the anthem law, Law 36/2009, and **the melody from the
  government's own score** for mixed choir, Official Gazette no. 85/2010 —
  official texts both, which Serbian copyright law leaves unprotected. The
  law was read for what kept the Philippines out: it allows the anthem in
  other uses not contrary to it and forbids changing its words or melody,
  which the app keeps as written. 🎺 is the Navy Band playing the music
  twice, chosen by ear over a one-pass cut, 103.2 s, no intro. A 🎼 in A♭
  major at 96, about the band's pace, chosen by ear from 84, 90 and 96: 79
  beats, the soprano read by eye, both of the band's passes lining up
  within 0.22 s. **The words are the first two of the law's eight
  stanzas**, the two one pass of the music carries and the short form the
  law allows. No 🎤 or 👥: the one sung candidate is a video from the stands
  at a handball match, its licence covering the filming, not the
  performance
- **Croatia joins Anthem** 🇭🇷 — Lijepa naša domovino: Josip Runjanin's
  music (he died in 1878) and Antun Mihanović's words (he died in 1861),
  both printed in the anthem law, Narodne novine 55/1990, whose article 6
  makes using the anthem free for educational purposes. 🎺 is the Navy
  Band's own 2004 MP3, archived from its site: one verse, 58.9 s, no intro;
  Commons' 117 s "both stanzas" file is that recording joined to itself. A
  🎼 in B♭ major at 72, chosen by ear from 66, 72 and 80: 64 beats from
  Peter Gerloff's CC0 MIDI, now `midi/hr.midi`, **checked note for note
  against the score the law prints**. **The words are verse 1**, the first
  two of the law's four quatrains, usually all that is sung. No 🎤 or 👥
- **Estonian, Serbian and Croatian join `NativeLanguage`**, and
  `fetch-lyrics.py` reads all three countries' words with the options it
  had: Serbia's and Croatia's from their laws on Wikisource, the laws'
  quote marks stripped. Every country's names come from Map's

Deployment notes: nothing to configure. **First, baab**: sign-in was down on
2026-11-02, as above, and wants its machine started, or Fly's state to catch
up, whether or not this goes out; nothing in this release depends on it.
After the merge, check that Vercel started ten production builds — 0.53.0's
merge started all ten, as its statuses on GitHub show, like 0.49.0's to
0.52.0's, where 0.47.0's started none — then that Anthem shows 🇪🇪, 🇷🇸 and
🇭🇷 and plays each. Outside this repository: Fly.io's data processing
agreement is pre-signed by Fly and active only once the customer signs it
(fly.io/documents), and until it is, the notice's "under its own data
processing terms" does not yet hold for Fly. The Install Command pending
stands: none of the ten Vercel projects sets one, so each runs Vercel's
default install, where the root README says to override it with `npm ci
--include-workspace-root --workspace=<app>`. Carried by choice: Face's home
tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`. New this version: nothing machine-drafted wants a
reader; Serbia's and Croatia's anthem laws were read for limits on use, and
neither forbids this one; Saudi Arabia and Jordan were looked at and left —
Saudi Arabia's music and words are in copyright at home until about 2062 and
2067, and Jordan's words until 2036, its composer's death year unknown.
Still open: the strings want a native reader, Arabic first — the feedback
sheet's 21 `feedback.*` and the sign-in sheet's 40 `baab.*` and
`tab.profile`, machine-drafted in eight languages, 68 dictionaries with
Week's Hebrew — the notice's Arabic, German and Swedish, which bind as much
as its English, and Colour's Spanish and Turkish names and their
`language.es` and `language.tr`. Sign-in mail goes through Resend, a US
company sending through Amazon Web Services even from its Frankfurt region;
moving it to a European provider is in baab's TODO, and the notice's table
changes with it. Vercel takes its Node version from `engines`, whose range
moves to a newer major the day Vercel adds one, where CI's `node-version:
24` moves only by hand. A session lasts 180 days from sign-in whatever its
use. Six apps have no round length — color, week, face, number, verb and
dino; ARCHITECTURE.md §12 wants one drawing for both machines and §12's solo
states are still unnamed in `useGame`; the item lists still lock for the
whole of a room. Anthem: 👥 and 🎤 stay beta, Australia's 🎤 is open, China
and Pakistan carry no words, Pakistan, Finland, Brazil and Estonia have no
🎤 or 👥 for want of a sung recording newer than a 78, Romania's words differ
from the law's in a little punctuation, Puerto Rico's 🎺 is the 1860s danza
by choice and its 🎼 rests on one 548 px sheet, and the Philippines is left
out on Republic Act 8491. Window Seat's spacing and placements are to be
shown side by side with the system font before any is chosen.

## [0.53.0] 2026-11-01

Puerto Rico arrives in three apps. In Flag and Map it is named in all ten
spoken languages and recorded in the four every country has. In Anthem it is
the first entry that is not a state: La Borinqueña, played as Astol's 1860s
danza, chosen by ear, with a melody read from a sheet at eight times its
size and the words as the island's anthem law has them. Colour speaks
Turkish, its eighth spoken language.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.52.0;
production runs saha 0.7.0, sada 0.10.0 and baab 0.6.0 — each said so at
`/health` on 2026-11-01.

### Added
- **Puerto Rico joins Flag and Map** 🇵🇷 — a US territory with its own
  ISO code, `pr`, and its own flag in the flags font, as Greenland and
  Hong Kong are here. Named in all ten spoken languages (Map's three
  display-only ones too, from Wikipedia) and recorded in the four every
  country has, English, Arabic, German and Swedish, in the same voices;
  in the other six it steps aside like Jamaica. Map needed no geometry —
  Natural Earth already draws it — and no clickable water: it would
  gain 1.6 units², under the 3 that earns one, as Jamaica and Trinidad.
  @sawt/world puts it in North America and the Caribbean
- **Puerto Rico joins Anthem** 🇵🇷 — La Borinqueña, the first entry that
  is not a state. Everything is free: Félix Astol Artés's tune (1867; he
  died in 1901), Manuel Fernández Juncos's words (he died in 1928), and
  Luis Miranda's 1922 march, public domain under the US law Puerto Rico
  falls under; Ley Núm. 2 of 1952 asks for the official music at
  government ceremonies and forbids nothing else. **🎺 is the Navy Band
  playing Astol's 1860s danza**, chosen by ear over its recording of the
  adopted march: F minor at a steady 94, 99.4 s, its own 24.4 s opening
  as a `prelude`, cut in the breath before the band's lead-in chord. A 🎼
  in F minor at 88, the sheet's, chosen by ear from 69, 76 and 88 — the
  top line of the piano sheet on nationalanthems.info (CC BY 4.0,
  credited), 22 bars read at eight times size, following the danza within
  half a second almost throughout. **The words are the law's**, Ley 2's
  article 2, set out in lines by hand like Egypt's: the English article's
  lines have two words of their own. `fetch-lyrics.py` learned a repeat
  sign in brackets, "(𝄆)", which left empty brackets behind; every other
  configured country's words still come back byte-identical, Egypt and
  Puerto Rico excepted, both shaped by hand. No 🎤 or 👥
- **Colour speaks Turkish** — an eighth spoken language, the fifteen names
  in Emel's voice (tr-TR), Number's Turkish voice: Siyah, Mavi, Petrol
  mavisi, Yeşil, Camgöbeği, Mor, Menekşe, Kahverengi, Gri, Kırmızı,
  Fuşya, Turuncu, Pembe, Sarı, Beyaz — picked over Petrol yeşili and
  Çamurcun for teal, Menekşe moru and Magenta. Turkish Wikipedia's own
  names for purple, violet, cyan and magenta; it has no teal article.
  Colour's Turkish interface now plays Turkish first, as the others
  play their own. `regen-audio.py` gains the voice, and all eight
  interface languages name Turkish. The names want a native reader

### Fixed
- **Romania's lyrics entry has a line of its own** — `fetch-lyrics.py`'s
  `ro` entry was written onto the line before it in 0.52.0. It parsed and
  fetched all the same, but a check that reads the table line by line passed
  it over; on its own line, its words come back byte-identical.

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.52.0's merge started all ten, as its
statuses on GitHub show, like 0.49.0's to 0.51.0's, where 0.47.0's started
none — then that Anthem shows 🇵🇷 and plays its danza from the intro, that
Flag and Map list Puerto Rico, and that Colour lists Turkish. Outside this
repository: Fly.io's data processing agreement is pre-signed by Fly and
active only once the customer signs it (fly.io/documents), and until it is,
the notice's "under its own data processing terms" does not yet hold for
Fly. The Install Command pending stands: none of the ten Vercel projects
sets one, so each runs Vercel's default install, where the root README says
to override it with `npm ci --include-workspace-root --workspace=<app>`.
Carried by choice: Face's home tile stays beta-gated, its subdomain
answering, a one-word change in `apps/home/src/apps.ts`. New this version:
Colour's fifteen Turkish names and its eight `language.tr` were drafted here
and want a native reader, like its Spanish ones; Puerto Rico's 🎺 is the
1860s danza, not the march the law has at ceremonies, by choice; its 🎼 was
read from a 548 px sheet and checked against both Navy recordings, not a
second score. Still open: the strings want a native reader, Arabic first —
the feedback sheet's 21 `feedback.*` and the sign-in sheet's 40 `baab.*` and
`tab.profile`, machine-drafted in eight languages, 68 dictionaries with
Week's Hebrew — and the notice's Arabic, German and Swedish, which bind as
much as its English. Sign-in mail goes through Resend, a US company sending
through Amazon Web Services even from its Frankfurt region; moving it to a
European provider is in baab's TODO, and the notice's table changes with it.
Vercel takes its Node version from `engines`, whose range moves to a newer
major the day Vercel adds one, where CI's `node-version: 24` moves only by
hand. A session lasts 180 days from sign-in whatever its use. Six apps have
no round length — color, week, face, number, verb and dino; ARCHITECTURE.md
§12 wants one drawing for both machines and §12's solo states are still
unnamed in `useGame`; the item lists still lock for the whole of a room.
Anthem: 👥 and 🎤 stay beta, Australia's 🎤 is open, China and Pakistan carry
no words, Pakistan, Finland and Brazil have no 🎤 or 👥, Romania's words
differ from the law's in a little punctuation, and the Philippines is left
out on Republic Act 8491. Window Seat's spacing and placements are to be
shown side by side with the system font before any is chosen.

## [0.52.0] 2026-10-24

Four countries join Anthem — Ireland, South Korea, Bangladesh and Romania —
so it holds fifty-two, fifty with a written melody, and South Korea and
Bangladesh bring the fourth and fifth choirs. Each went through the seven
steps: free recordings and sources, the key measured from the recording,
the tempo and the cuts chosen by ear. Colour speaks Spanish, and gains the
audio tool its sister apps have. Window Seat's new build is in every app.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.51.0;
production runs saha 0.7.0, sada 0.10.0 and baab 0.6.0 — each said so at
`/health` on 2026-10-24. baab 0.6.0 is out, so the privacy notice 0.51.0
shipped now says what baab does, no more.

### Added
- **Ireland joins Anthem** 🇮🇪 — Amhrán na bhFiann, the chorus of "A
  Soldier's Song", and everything is free: music Patrick Heeney (died
  1911) with Peadar Kearney (died 1942), Irish words Liam Ó Rinn (died
  1943). The Navy Band tape from Commons, public domain, mixed down to
  mono and trimmed of the 2.7 s of silence at its end, 57.2 s; no intro,
  the tune starting at 0.16 s. A 🎼 in B♭ at 96, chosen by ear from 96,
  102 and 108 — 92 beats, the chorus as 23 bars of 4/4, read from the
  sheet on nationalanthems.info (CC BY 4.0, credited) and checked note
  by note against an engraved score on Commons in G; B♭ measured from the
  recording, a minor third above the engraving fitting at 0.166 against
  0.119 for any other key, and the held notes agreeing from their
  fundamentals. The fermata on "rifles' peel" is not written, 🎼 having
  one tempo. **The words in two languages**: the Irish chorus as the
  Department of the Taoiseach prints it, in the standard spelling, and
  Kearney's English original, eleven lines each, from the English
  Wikipedia article. No 🎤 or 👥: Commons' two RTÉ recordings from about
  1961 are copies taken from YouTube under tags that do not fit them.
  Irish joins `NativeLanguage`. `fetch-lyrics.py` learned three templates
  for the page — `{{#tag:ref|…}}` footnotes, discarded whole; `{{'}}`, an
  apostrophe; and `{{lang|xx|words}}` mid-line, unwrapped to the words
  without the code — and every other configured country still comes back
  byte-identical, Egypt excepted as before, its file reshaped by hand
- **South Korea joins Anthem** 🇰🇷 — 애국가, verse 1 and the refrain, and
  everything is free to use: Ahn Eak-tai's family gave the music's copyright
  to the state in 2005, the government's 2018 score and recordings are
  donated free-use works on Gongu (공유마당), credited as Gongu asks, and the
  words, by an unknown author, were printed by 1908. The Navy Band tape from
  Commons, public domain, mixed down to mono and trimmed of the second of
  near-silence at its end, 56.2 s; no intro. A 🎼 in A♭ at 70, chosen by ear
  from 64, 70 and 76 — 64 beats, an 8-bar verse and an 8-bar refrain, read
  from the choir's soprano in the 2018 score and checked note by note
  against the sheet on nationalanthems.info (CC BY 4.0, credited); A♭
  measured from the recording, a semitone below the score's A fitting at
  0.200 against 0.146 for any other key, and the held notes agreeing from
  their fundamentals. **Its intro is the score's four bars** on the flute,
  an octave down, without the timpani roll in front of them. **A fourth 👥**:
  the Seoul Metropolitan Chorus with the Seoul Philharmonic Orchestra, from
  Gongu, cut from all four verses to the intro, verse 1 and the refrain,
  76.3 s, its prelude ending at 16.9 s. **The words** are verse 1 and the
  refrain in the government's spacing, from the Korean Wikipedia article:
  Wikisource joins each verse's two lines with a `<br/>` mid-line, which the
  fetcher reads as one. Korean joins `NativeLanguage`. Every other
  configured country's words still come back byte-identical, Egypt excepted
  as before
- **Bangladesh joins Anthem** 🇧🇩 — আমার সোনার বাংলা, the song's first
  ten lines as the constitution has it, and everything is free:
  Rabindranath Tagore (died 1941) wrote the words and the tune, after
  Gagan Harkara's baul song (he died 1910), and **both recordings are the
  government's own**, from the Press Information Department, which puts
  its audio in the public domain. The official instrumental, E♭ at a
  steady 77, 175 s, chosen over the Navy Band's (A♭, about 98); an
  8.8 s fanfare before the tune. **A fifth 👥**: the official vocal, a
  choir, the same structure and the same cut. A 🎼 in E♭ at 80, the
  printed ♪=160, chosen by ear from 77, 80 and 98 — 212½ beats of 6/8
  with every repeat written out, read from Johan Schoone's engraving
  (CC BY-SA 3.0, credited) with noteheads found by machine and rhythms
  read by eye. **Three corrections to it, each where both recordings
  agree**: three missing sharps, an extra tied bar, and a bar left out;
  with those the official recording lines up within 0.1 s after its
  opening. The words from the Gitabitan on Bengali Wikisource, two
  stanzas of five; `fetch-lyrics.py` learned `{{gap|1em}}`, a printed
  space, and every other configured country's words still come back
  byte-identical, Egypt excepted as before
- **Romania joins Anthem** 🇷🇴 — Deșteaptă-te, române!, and everything is
  free: words Andrei Mureșanu (died 1863), music Anton Pann (died 1854), and
  **the melody from the anthem law itself**, Annex 3 of Law 75/1994, the
  official score of the sung version, an official text without copyright.
  The Navy Band tape from Commons, public domain, playing the music twice at
  a steady 106 — chosen by ear over a one-pass cut, though the law has a
  band play it once — 137.6 s, no intro. A 🎼 in F minor at 106, the band's
  pace, chosen by ear from 100, 106 and 112: one pass, 120 beats, read by
  eye from the 600 dpi scan, both of the band's passes lining up within 0.22
  s; F minor measured from the recording, a semitone above the score's E
  minor at 0.196 against 0.130. **The words are the four stanzas the law has
  sung**, 1, 2, 4 and 11, from the English Wikipedia article, the one text
  in the law's wording. No 🎤 or 👥: no free sung recording found.
  `fetch-lyrics.py`'s closing repeat sign now takes the space before it —
  "tirani 𝄇!" was coming out "tirani !" — and every other configured
  country's words still come back byte-identical, Egypt excepted as before.
  Romanian joins `NativeLanguage`. The Philippines was looked at and left:
  Republic Act 8491 forbids the anthem "for mere recreation, amusement or
  entertainment"
- **Colour speaks Spanish** — a seventh spoken language, the fifteen names
  in Elvira's voice (es-ES), Number's Spanish voice: Negro, Azul, Verde
  azulado, Verde, Cian, Morado, Violeta, Marrón, Gris, Rojo, Magenta,
  Naranja, Rosa, Amarillo, Blanco — chosen by ear over Azul verde and
  Azul petróleo for teal, Púrpura, Café and Fucsia. Morado for 800080
  for the reason German and Swedish keep Lila: the RAE has púrpura as a
  deep red leaning to violet. **`tools/regen-audio.py`**, as the sister
  apps have, reading the names from the colour files; edge-tts 7.2.8 got
  a 403 from the speech service and 7.3.1 works. Spanish is named in all
  eight interface languages, as the other six are

### Changed
- **Window Seat's new build** — visual-design's latest file, in all nine
  apps and on the landing page. The same characters as before — the
  digits, A–Z, a space and - . / : \ — so nothing in sawt changes but the
  file; the glyphs are what moved. The source was not yet committed in
  visual-design when it was copied

Deployment notes: nothing to configure. After the merge, check that Vercel
started ten production builds — 0.51.0's merge started all ten, as its
statuses on GitHub show, like 0.49.0's and 0.50.0's, where 0.47.0's started
none — then that Anthem shows its four new flags and Colour lists Spanish.
Closed since 0.51.0: baab 0.6.0 is deployed, so the notice no longer says
more than baab does; sawt.info/privacy and /privacy/xx land on /privacy/en,
and /privacy/ar is the Arabic page, checked live on 2026-10-24. Outside this
repository: Fly.io's data processing agreement is pre-signed by Fly and
active only once the customer signs it (fly.io/documents), and until it is,
the notice's "under its own data processing terms" does not yet hold for
Fly. The Install Command pending stands: none of the ten Vercel projects
sets one, so each runs Vercel's default install, where the root README says
to override it with `npm ci --include-workspace-root --workspace=<app>`.
Carried by choice: Face's home tile stays beta-gated, its subdomain
answering, a one-word change in `apps/home/src/apps.ts`. New this version:
👥 stays beta in production with five countries behind it now; Colour's
fifteen Spanish names and its eight `language.es` were drafted here and
want a native reader like the other strings; Romania's words are the
English Wikipedia's text of the law, which differs from the law's own in a
little punctuation and in "Viața-n" for "Viață-n"; Bangladesh's 🎼 rests on
a CC BY-SA 3.0 engraving, the first share-alike source in Anthem's credits;
the Philippines is left out on Republic Act 8491, which forbids the anthem
for "mere recreation, amusement or entertainment". Still open: the strings
want a native reader, Arabic first — the feedback sheet's 21 `feedback.*`
and the sign-in sheet's 40 `baab.*` and `tab.profile`, machine-drafted in
eight languages, 68 dictionaries with Week's Hebrew — and the notice's
Arabic, German and Swedish, which bind as much as its English. Sign-in mail
goes through Resend, a US company sending through Amazon Web Services even
from its Frankfurt region; moving it to a European provider is in baab's
TODO, and the notice's table changes with it. Vercel takes its Node version
from `engines`, whose range moves to a newer major the day Vercel adds one,
where CI's `node-version: 24` moves only by hand. Six apps have no round
length — color, week, face, number, verb and dino; ARCHITECTURE.md §12
wants one drawing for both machines and §12's solo states are still unnamed
in `useGame`; the item lists still lock for the whole of a room. Anthem:
Australia's 🎤 is open, China and Pakistan carry no words, and Pakistan,
Finland and Brazil have no 🎤 or 👥. Window Seat's spacing and placements
are to be shown side by side with the system font before any is chosen.

## [0.51.0] 2026-10-20

Sign-in speaks the player's language. Every code request now carries the
app's interface language, then the browser's, so baab 0.5.0 writes a new
account's mail in it — English, Arabic, German or Swedish — and the sign-in
sheet can change it afterwards. The privacy notice is in the same four
languages, each at an address of its own under /privacy, and it already
tells baab 0.6.0's truth: a welcome letter and a goodbye letter, and the one
address baab holds, encrypted, for the ten minutes a newcomer's code lives.
The landing page signs in by the apps' own icon, every app's page says which
language it is in, and the sign-in sheet's words and spacing are tidied.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.5.0, unchanged from 0.50.0;
production runs saha 0.7.0, sada 0.10.0 and baab 0.5.0 — each said so at
`/health` on 2026-10-20. baab 0.6.0 follows this merge, not the other way
round: see the deployment notes.

### Added
- **Sign-in mail in the player's language** — every code request sends
  `languages` with `POST /v1/login`: the interface language the app shows
  first, then the browser's own list (`navigator.languages`), each once and
  at most ten. baab 0.5.0 makes the first one it supports a new account's
  mail language — English, Arabic, German or Swedish so far — and every
  later mail follows it, the delete code included; an existing account
  keeps its own, until it changes it in the sheet (below). Each app hands
  the sheet its `uiLanguage` as it hands `dir`; the landing page, English
  only, sends the browser's list alone. `preferredLanguages` in the client
  builds the list, `knock` takes the page's language. Tried against a local
  baab 0.5.0 from Color in Arabic, in a browser whose own list put English
  first: the code arrived in Arabic and the account's language read `ar`.
- **An account can change its mail language** — the sign-in sheet's account
  view gains "Mail language" under the nickname: baab's languages, each
  named in itself (English, العربية, Deutsch, Svenska), so the choice reads
  the same whatever the page shows. It saves the moment it changes,
  `PUT /v1/profile` with `{ language }`, says "Saved.", and goes back to the
  old choice if baab refuses. The profile now carries `language`, read as
  English from a baab that says none; a language baab answers that this
  build does not list yet shows by its code. `MAIL_LANGUAGES` mirrors baab's
  own list, which baab does not publish. `useBaab` gains `setLanguage`, the
  client `saveLanguage`; two strings in every dictionary. Tried against a
  local baab 0.5.0: an English account switched to Svenska, the profile read
  `sv`, and the next mail — a delete code — came in Swedish. sawt's TODO
  holds the next step, more languages once baab writes them.
- **The privacy notice in Arabic, German and Swedish** — the languages baab
  mails in, so the mail and the notice agree. Each language has an address
  of its own — `/privacy/en`, `/privacy/ar`, `/privacy/de`, `/privacy/sv` —
  plain HTML, no script choosing, so a link shows the same words to everyone
  who opens it. Each page names its language and direction on `<html>` —
  Arabic reads right to left whole, a text page not keeping an app's layout
  — lists the others as `hreflang` alternates with `/privacy/en` as
  `x-default`, and links them in a switcher at the top; a translation says
  the English text is the one followed where they differ. The sign-in sheet
  links the notice in the app's interface language where there is one,
  English otherwise. The pages are written, not hand-kept:
  `notice/template.html`, a texts file per language and `languages.json`,
  rendered by `tools/privacy.mjs`, whose `--check` runs before home's build
  so a stale page cannot ship. The notice also says, in every language, that
  an account keeps the language its mail is written in and how it is chosen.
  The translations are machine-drafted and want a native reader before
  anything else here — a notice binds as much in Arabic as in English. Lint
  gives `apps/*/tools/*.mjs` Node's globals; the game package reads JSON,
  for the test that holds the sheet's list to home's.

### Changed
- **The privacy notice tells baab 0.6.0's truth** — baab 0.6.0 writes two
  letters, a welcome when an account is made and a goodbye when it is
  deleted, and to welcome a newcomer who signs in by magic link it holds
  that one new address, encrypted, on the pending code for the ten minutes
  the code lives. So, in all four languages: the address is "not kept"
  rather than "not stored", with that one exception spelled out; a sign-in
  or code that runs out is deleted soon after (baab 0.6.0 sweeps them)
  instead of staying until the account goes; Resend carries the letters as
  well as the codes; and deleting the account ends with one last mail
  saying so. Pages rewritten by `tools/privacy.mjs`, `--check` clean. The
  handle is Kennung in German and the nickname لقب in Arabic, as in baab's
  letters (`words.rs`), where the notice had Kennzeichen and الاسم المستعار.
- **The sign-in sheet says Kennung and لقب too** — the words of the notice
  and of baab's letters, in every app. German: "Deine Kennung" for the
  handle, where it said "Dein Kennzeichen", and the delete question with it.
  Arabic: اللقب for the nickname, where it said الاسم المستعار, and the
  sheet's opening line and the delete question with it. Five strings, the
  same in all nine apps.
- **The address note promises no more than the notice** — under the email
  box, the sign-in sheet said only a keyed hash of the address is kept,
  "never the address itself", which baab 0.6.0's sealed address makes
  untrue for a newcomer's ten minutes. It now says "not the address itself",
  as the notice says "not kept" and spells the exception out: English,
  German, Swedish, Greek, Thai, Chinese and Week's Hebrew in every app that
  has them, and the landing page's own English; Arabic and Turkish already
  said "not".
- **The landing page signs in by icon** — its control, top right, was the
  words "Sign in" and then the name; it is now the round button ⚙️'s 👤
  draws in the apps: an arrow into a box while nobody is in, a person in a
  circle once someone is, with "Sign in" or "Signed in as …" as its tooltip
  and its name for a screen reader. The three line icons — Tabler's login,
  user-circle and logout — leave AccountSetting for a file of their own,
  `AccountIcons.tsx`, exported from @sawt/game, so the two places draw the
  same marks. Chosen by eye from four mockups. Checked in the landing page
  against a local baab, signed out and signed in.
- **Every address under /privacy lands on a page** — `/privacy` itself and
  `/privacy/xx`, or anything under it that is not one of the notice's
  pages, redirect to `/privacy/en`, instead of the English at `/privacy` and
  nothing (Vercel) or the landing page (Vite) for an unknown code. English
  has its own address now, like every language. On Vercel two redirects in
  home's `vercel.json`, which leave the languages' pages alone — Vercel
  weighs redirects before its files; in Vite's dev and preview servers the
  same rule, both made from `notice/languages.json` by
  `notice/fallback.mjs`. The generator writes the redirects and its
  `--check` holds them to the languages. Temporary (307), so no browser
  keeps them. The sheet and the landing page's foot link `/privacy/en`
  straight, with no redirect between. Checked in dev and in a built preview:
  `/privacy` and `/privacy/xx` land on `/privacy/en`, and `/privacy/ar` and
  the landing page are served as they were.

### Fixed
- **The page says which language it is in** — every app's `<html lang>`
  follows its interface language, set by `usePageLanguage` in @sawt/game
  whenever the language changes; every `index.html` was served as
  `lang="en"` whatever the app showed, so a screen reader read Arabic or
  Hebrew in an English voice and a browser offered to translate from the
  wrong language. The language only, not the direction: the apps keep their
  layout in every language and give `dir` to what reads in it — the sheets,
  Week's and Anthem's board — so a page-wide `dir` would turn far more than
  it means to. The landing page is English and keeps `lang="en"`. Checked in
  Color: Arabic, German, and a live switch from Arabic to Thai in ⚙️,
  `<html lang>` following each, no `dir` set.
- **The delete box opens and closes on a clean slate** — a note in the
  sign-in sheet stayed until the next action, so a nickname's "Saved." or a
  refused code's message could still stand above the delete box, or under
  the account after "Keep it", as 0.50.0's deployment notes said. The sheet
  clears its note when the box opens and when "Keep it" closes it, as
  "Another email" already did for the code step; what the box itself says —
  a code a minute old, a wrong one — still shows while it is open.
- **The Privacy line keeps its distance** — under every view of the sign-in
  sheet it sat flush under the last row of buttons, its top border touching
  "Enter" or "Send me a code", the sheet not being a flex box to space it.
  It now has 12px above it, a little more than the 10px between the form's
  own rows, in all ten stylesheets.

Deployment notes: **this first, then baab 0.6.0** — this release's notice
already describes baab 0.6.0: the two letters, the sealed address, the
sweep. Live first, it says for a short while what baab is about to do; the
other way round, for however long sat between the two, it would say less
than baab holds. baab.sawt.info/health reads 0.5.0 until baab's merge
deploys. Nothing to configure otherwise: home's two redirects are in its
`vercel.json`, read at deploy. After the merge, check that Vercel started
ten production builds — 0.47.0's merge started none, 0.48.0's push took both
live, and 0.49.0's and 0.50.0's started all ten; the merge commit's statuses
on GitHub and the Vercel CLI both show them — then that sawt.info/privacy
and /privacy/xx land on /privacy/en, and /privacy/ar is the Arabic page.
Outside this repository: Fly.io's data processing agreement is pre-signed
by Fly and active only once the customer signs it (fly.io/documents), and
until it is, the notice's "under its own data processing terms" does not yet
hold for Fly. The Install Command pending is answered and not settled: none
of the ten Vercel projects sets one, so each runs Vercel's default install,
where the root README says to override it with `npm ci
--include-workspace-root --workspace=<app>`. Carried by choice: Face's home
tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`. Still open: the strings want a native reader,
Arabic first — the feedback sheet's 21 `feedback.*` and the sign-in sheet's
40 `baab.*` and `tab.profile`, machine-drafted in eight languages, 68
dictionaries with Week's Hebrew, where thirty sign-in strings were proofread
once, and the eight for deleting the account and the privacy link and the
two for the mail language not yet; and the notice's Arabic, German and
Swedish, which bind as much as its English. Sign-in mail goes through
Resend, a US company sending through Amazon Web Services even from its
Frankfurt region; moving it to a European provider — Lettermint and
Scaleway's Transactional Email the closest fits — is in baab's TODO, and the
notice's table changes with it. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. Six apps have no round length —
color, week, face, number, verb and dino — so their 🕹️ tab is the animals
alone, and at ten cards Dino's board is the round every time;
ARCHITECTURE.md §12 is two machines side by side and should be one drawing
covering both with a table of what every control does in every state; §12's
four solo states are still unnamed in `useGame`; the item lists still lock
for the whole of a room, which saha's `retune` could open.

## [0.50.0] 2026-10-17

Deleting an account now takes a code from the inbox. baab 0.5.0 asks for
proof that the mailbox is at hand, not only a signed-in browser, before it
deletes an account — on a shared computer, the browser may not be in its
owner's hands — and the sign-in sheet walks it, on the landing page and in
all nine apps: the account's email, the code baab mails there, then the red
yes. And Window Seat, the family's code font, has its capitals: a handle is
Window Seat whole, and the landing page takes the font too.

Needs saha ≥ 0.6.0 and sada ≥ 0.10.0, unchanged, and **baab ≥ 0.5.0**, up
from 0.4.0, for its sudo; production runs saha 0.7.0 and sada 0.10.0, and
baab 0.5.0 must be live before this merges — against 0.4.1 no code is ever
mailed, and the sheet would say baab is not answering.

### Changed
- **Deleting the account takes a code from the inbox** — baab 0.5.0's sudo.
  The sheet's box says what goes and what stays and asks for the account's
  email; `POST /v1/sudo` mails a code there if it is this account's, the
  answer the same either way so a borrowed browser cannot learn the
  address; the six digits typed back unlock the red yes, which trades them
  at `/v1/sudo/verify` for a one-use token and deletes with it in
  `Sudo-Token`. "Send again" asks for another; a code that went out a
  minute ago is used as it is. The three-second lock and the ten-second
  taking back are gone: the mailed code is the guard, and a box that closed
  while its owner fetched the mail would be in the way. `useBaab` gains
  `prove` and `erase(code)`, the client `requestErase` and
  `deleteAccount(code)`; two strings in every dictionary, machine-drafted
  like the rest, the others reused from signing in. ARCHITECTURE.md §14
  and the privacy notice say a code confirms the delete. Tried end to end
  against a local baab 0.5.0: a wrong code is refused and nothing deleted;
  the right one deletes the account and signs the page out.
- **Window Seat has its capitals** — visual-design's rebuilds (7382bc8,
  00c81c6) add A–Z and - . / : \ to the digits and the space, and the new
  file ships to all nine apps in place of the digits-only one, so a handle
  is Window Seat whole, its hyphen included. The landing page takes the
  font too, which it had not: its own `public/window-seat.woff2`, declared
  in its `index.css` and used on the sign-in code and the handle's plate,
  as in the apps. The comments that said the font held digits alone say
  what it holds now.
- **sawt's TODO is the repository's** — its Flag and Map items under their
  own heading, and a Sign-in section with the next step for sign-in mail:
  the sheet sending the interface language with every code request, so
  baab can write the mail in it.

Deployment notes: **baab 0.5.0 first** — baab.sawt.info/health says which;
until it reads 0.5.0, this merge waits. Nothing to configure otherwise:
the new font is a file under each app's `public/`, served like the rest,
and no cache is raised. After the merge, check that Vercel started ten
production builds — 0.47.0's merge started none; the merge commit's
statuses on GitHub and the Vercel CLI both show them. Outside this
repository: Fly.io's data processing agreement is pre-signed by Fly and
active only once the customer signs it (fly.io/documents), and until it is,
the privacy notice's "under its own data processing terms" does not yet hold
for Fly. The Install Command pending is answered and not settled: none of
the ten Vercel projects sets one, so each runs Vercel's default install,
where the root README says to override it with `npm ci
--include-workspace-root --workspace=<app>`. Carried by choice: Face's home
tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`. Still open: the feedback sheet's 21 `feedback.*`
strings and the sign-in sheet's 38 `baab.*` and `tab.profile` were
machine-drafted in eight languages — 68 dictionaries, Week's Hebrew included
— and want a native reader, Arabic first; thirty of the sign-in strings were
proofread once, the eight for deleting the account and the privacy link not
yet. Sign-in mail is English whatever the app shows, until the sheet sends
its language and baab writes in it — both in the TODOs. It goes through
Resend, a US company sending through Amazon Web Services even from its
Frankfurt region; moving it to a European provider — Lettermint and
Scaleway's Transactional Email the closest fits — is in baab's TODO, and the
notice's table changes with it. Vercel takes its Node version from
`engines`, whose range moves to a newer major the day Vercel adds one, where
CI's `node-version: 24` moves only by hand. A note shown in the sign-in
sheet stays until the next action, so a refused code's or a saved
nickname's message can still be standing above the delete box. Six apps
have no round length — color, week, face, number, verb and dino — so their
🕹️ tab is the animals alone, and at ten cards Dino's board is the round every
time; ARCHITECTURE.md §12 is two machines side by side and should be one
drawing covering both with a table of what every control does in every
state; §12's four solo states are still unnamed in `useGame`; the item lists
still lock for the whole of a room, which saha's `retune` could open.
Australia's 🎤 is unsettled, Peter Dawson's 1927 being public domain but
three times the length of any vocal here; China and Pakistan carry no words,
Tian Han's free in China and not until 2039 where the term is life plus
seventy, Jalandhari's free in 2033 at home and 2053 abroad; Pakistan, Finland
and Brazil have no 🎤 or 👥, the free sung recordings being acoustic-era 78s
and the clean ones not free; and the Ghibli prompts were never recorded, so
the eleventh animal is made in the same voice only if they are found. The
landing page's sign-in control is still the words "Sign in", where the apps'
👤 has the box-and-arrow icon it could take; Window Seat's spacing in the
join field is still the system font's 0.25em, and where else it could go —
Number's cards, the scoreboard's points, the score chip, the cache count —
is undecided; and one ask of baab is left, `/v1/verify` returning the
profile, which would save every sign-in a round trip.

## [0.49.0] 2026-10-12

Sign-in opens to everyone. baab's sign-in has been on the landing page and
in all nine apps since 0.47.0, held behind the beta gate; it now shows in
production — an email, then a six-digit code or a magic link, one session
across sawt.info, each app's settings following a signed-in player, and the
account deletable from any of them. What it waited for is here: a privacy
notice at sawt.info/privacy, linked under every view of the sign-in sheet
and from the landing page's foot, saying what each service keeps, for how
long, who handles it and where — every fact read from the services' own
code and the companies' own pages. And one fix by ear: Verb's German
"Iss!" is said as one word.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.4.0, unchanged from 0.48.0;
production runs saha 0.7.0, sada 0.10.0 and baab 0.4.1 — each said so at
`/health` on 2026-10-12. baab 0.5.0, unreleased, is one this build cannot
take yet: see the deployment notes.

### Added
- **A privacy notice** — `apps/home/privacy.html`, served at
  sawt.info/privacy, in plain words: who runs sawt; what stays on the
  device; what sada counts — opens, rounds, languages — with no identifier,
  and how it has a country without keeping the address (DB-IP's country
  database, the address dropped); the courtyard holding nothing; Vercel's
  cookieless visit counts; feedback, keeping an email only if one is typed;
  what baab keeps when signed in — the email as a keyed hash only, the
  handle, the nickname, each app's settings, sessions of 180 days in one
  cookie, codes of 10 minutes and 5 tries stored hashed — and that an
  expired session's record stays until the account is deleted; what
  deleting the account removes; and the rights. The four services are a
  table with where each runs — Vercel's worldwide network, Fly.io in
  Stockholm, Neon and Resend in Frankfurt — and a line saying all four are
  US companies, each in the EU–U.S. Data Privacy Framework, read from its
  own pages. The apps are played at any age, so a child under 13 is asked
  to sign in through a parent or guardian. sawt is run from Sweden, so the
  place to complain is the Swedish Authority for Privacy Protection (IMY);
  the way to ask is the 💬 feedback sheet, and no address is printed. Plain
  HTML, a second Vite input beside `index.html`, on the landing page's
  tokens and foot; it loads no script, analytics included, and
  `cleanUrls` in home's `vercel.json` serves it without `.html`.
- **The notice is linked** — under every view of the sign-in sheet (the
  email, the code and the account), on the landing page and in all nine
  apps, a "Privacy" link to sawt.info/privacy, in a tab of its own so a
  round in play is not lost; and in the landing page's foot beside the
  version. One `baab.privacy` string in every dictionary, machine-drafted
  like the rest; the notice itself is in English, like the landing page.

### Changed
- **Sign-in is open to everyone** — the beta gate is dropped on the landing
  page and in all nine apps: `SHOW_BETA &&` is gone from the ten `App.tsx`
  gates, and `VITE_BAAB_ENABLED`, on in every committed `.env`, is the one
  switch left. The gate's comment no longer says it waits for a mailer;
  ARCHITECTURE.md §14 and home's README say what gates it now. Checked in
  production builds served locally — the beta flag off, Face's tile hidden
  — against a local baab: the landing page draws "Sign in", its sheet
  links the notice, `/privacy` serves it, and Color's ⚙️ → 👤 shows the
  account's sign-in.

### Fixed
- **Verb's German "Iss!" is said as one word** 🏃 — the do! for eat said
  I-S-S, letter by letter, the voice reading `iss!` as an abbreviation.
  Re-recorded in the same voice and pipeline from the pre-1996 spelling
  `iß!`, which it cannot spell out, chosen by ear from six takes; the app
  still shows "Iss!", and `tools/regen-audio.py` speaks `iß!` from now on,
  so a German regeneration cannot bring the letters back. Only
  `de/do/eat.aac` is replaced, the other German files untouched.

Deployment notes: nothing to configure — `VITE_BAAB_ENABLED` and
`VITE_BAAB_URL` are in each app's committed `.env`. With the gate open, every
page now asks baab.sawt.info who is signed in, on load and when the tab is
looked at again. Verb's cacheVersion goes from 2 to 3, so each device fetches
Verb's files once more for the one recording replaced in place. After the
merge, check that Vercel started ten production builds — 0.47.0's merge
started none; the merge commit's statuses on GitHub and the Vercel CLI both
show them. Two things outside this repository: Fly.io's data processing
agreement is pre-signed by Fly and active only once the customer signs it
(fly.io/documents), and until it is, the notice's "under its own data
processing terms" does not yet hold for Fly; and baab 0.5.0, when it comes,
puts deleting the account behind a code mailed to the account's address —
`DELETE /v1/profile` answering the cookie alone with 403, which the sheet
would read as baab not answering — so the sheet learns that step before baab
0.5.0 deploys. The Install Command pending is answered and not settled: none
of the ten Vercel projects sets one, so each runs Vercel's default install,
where the root README says to override it with `npm ci
--include-workspace-root --workspace=<app>`. Carried by choice: Face's home
tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`. Still open: the feedback sheet's 21 `feedback.*`
strings and the sign-in sheet's 36 `baab.*` and `tab.profile` were
machine-drafted in eight languages — 68 dictionaries, Week's Hebrew included
— and want a native reader, Arabic first, since it is in front of children;
thirty of the sign-in strings were proofread once, the five for deleting the
account and the privacy link not yet. Sign-in mail goes through Resend, a US
company sending through Amazon Web Services even from its Frankfurt region;
moving it to a European provider on its own infrastructure — Lettermint and
Scaleway's Transactional Email the closest fits — is in baab's TODO, and the
notice's table changes with it. Neon runs on AWS too and Vercel's regions
carry AWS's names; Fly.io runs on its own hardware. Vercel takes its Node
version from `engines`, whose range moves to a newer major the day Vercel
adds one, where CI's `node-version: 24` moves only by hand; `"node": "24.x"`
would hold the two together, if that is wanted. Six apps have no round length
— color, week, face, number, verb and dino — so their 🕹️ tab is the animals
alone, and at ten cards Dino's board is the round every time; ARCHITECTURE.md
§12 is two machines side by side and should be one drawing covering both
with a table of what every control does in every state, drafted in 0.41.0
and reverted; §12's four solo states are still unnamed in `useGame`; the item
lists still lock for the whole of a room, which saha's `retune` could open.
Australia's 🎤 is unsettled, Peter Dawson's 1927 being public domain but
three times the length of any vocal here and opening on an orchestral
introduction none of the others has; China and Pakistan carry no words, Tian
Han's free in China and not until 2039 where the term is life plus seventy,
Jalandhari's free in 2033 at home and 2053 abroad; Pakistan, Finland and
Brazil have no 🎤 or 👥, the free sung recordings being acoustic-era 78s and
the clean ones not free; and the Ghibli prompts were never recorded, so the
eleventh animal is made in the same voice only if they are found. The landing
page's sign-in control is still the words "Sign in", where the apps' 👤 has
the box-and-arrow icon it could take; Window Seat's spacing in the join field
is still the system font's 0.25em, and where else its digits should go —
Number's card faces, the scoreboard's points — is undecided; and one ask of
baab is left, `/v1/verify` returning the profile where it answers
`{status:"ok"}`, which would save every sign-in a round trip.

## [0.48.0] 2026-10-11

A small release, and the one that takes 0.47.0 to production. The merge of
0.47.0 started no deployment: Vercel has no record of that push in any of
the ten projects — not built, not failed, not skipped — while every push to
the branch before it was built, so sawt.info and the nine apps still serve
0.46.0, and this merge is the first push to `main` since. Each project
was checked through the Vercel CLI and is set up as it should be: production
branch `main`, git deployments on, no ignored-build-step command. Of its
own, this version raises the Node floor to 24 and fixes Anthem's one lint
finding outside the accepted debt, which brings the cap down to 26.

Needs saha ≥ 0.6.0, sada ≥ 0.10.0 and baab ≥ 0.4.0, unchanged from 0.47.0;
production runs saha 0.7.0, sada 0.10.0 and baab 0.4.1 — each said so at
`/health` on 2026-10-11.

### Changed
- **Node 24 is the floor** — `engines` goes from ≥ 20.19 to ≥ 24 in the
  root package.json and all ten apps', the lockfile with them, and the ten
  READMEs' setup lines say so. CI has run on 24 already, and so, it turns
  out, has Vercel: `engines` overrides each project's own Node setting, and
  a range takes the newest major Vercel offers, which is 24 — Number's
  project still says 20.x and its builds log that it does not apply. Being
  a range, it also moves on by itself the day Vercel adds a newer major,
  where CI's `node-version: 24` moves only by hand.

### Fixed
- **Anthem's `play` names `stopSound` among its dependencies** — it has
  called it since the app's first commit, and the hooks lint said so on
  every CI run. Nothing changes in what plays, `stopSound` never changing.
  The warning had been filling the cap's last place, which ARCHITECTURE.md
  counted as set-state-in-effect debt; with it gone the cap goes from 27 to
  26, in ci.yml, whose comment still said 24, and in §17, which now names
  the three warnings each app has — the cache count on mount, the `?s=` one
  inside the settings effect, and the language fallback — and says Anthem
  has two, having no sound language to fall back from.

Deployment notes: the merge should start ten production builds. If it starts
none again, they can be started from each project's dashboard (Create
Deployment, from `main`) or from the Vercel CLI, which can now see the
projects. Once live, this is 0.47.0's release too, so 0.47.0's notes apply:
nothing to configure, sign-in drawn nowhere until its beta gate opens, and
Anthem's cacheVersion going from 5 to 7, every device fetching Anthem's
recordings once more. The Install Command pending is answered, though not
settled: none of the ten projects sets one, so each runs Vercel's default
install, which has built every release, where the root README's setup still
says to override it with `npm ci --include-workspace-root --workspace=<app>`
— one of the two is to change. Carried by choice: Face's home tile stays
beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`; and sign-in stays beta-gated until there is a
privacy notice for the sheet to link — who runs sawt.info, what is held (a
keyed hash of the email, the nickname, the settings, anonymous round
statistics with a country), for how long, by which processors (Fly.io in
Stockholm, Neon, Resend, Vercel) and how to leave, a page in apps/home
linked from the sheet and the foot. Still open, as 0.47.0 left them: the
feedback sheet's 21 `feedback.*` strings and the sign-in sheet's 35 `baab.*`
and `tab.profile` were machine-drafted in eight languages — 68 dictionaries,
Week's Hebrew included — and want a native reader, Arabic first, since it is
in front of children; thirty of the sign-in strings were proofread once, the
five for deleting the account not yet. Six apps have no round length —
color, week, face, number, verb and dino — so their 🕹️ tab is the animals
alone, and at ten cards Dino's board is the round every time;
ARCHITECTURE.md §12 is two machines side by side and should be one drawing
covering both with a table of what every control does in every state,
drafted in 0.41.0 and reverted; §12's four solo states are still unnamed in
`useGame`; the item lists still lock for the whole of a room, which saha's
`retune` could open. Australia's 🎤 is unsettled, Peter Dawson's 1927 being
public domain but three times the length of any vocal here and opening on an
orchestral introduction none of the others has; China and Pakistan carry no
words, Tian Han's free in China and not until 2039 where the term is life
plus seventy, Jalandhari's free in 2033 at home and 2053 abroad; Pakistan,
Finland and Brazil have no 🎤 or 👥, the free sung recordings being
acoustic-era 78s and the clean ones not free; and the Ghibli prompts were
never recorded, so the eleventh animal is made in the same voice only if
they are found. The landing page's sign-in control is still the words "Sign
in", where the apps' 👤 has the box-and-arrow icon it could take; Window
Seat's spacing in the join field is still the system font's 0.25em, and
where else its digits should go — Number's card faces, the scoreboard's
points — is undecided; and one ask of baab is left, `/v1/verify` returning
the profile where it answers `{status:"ok"}`, which would save every sign-in
a round trip.

## [0.47.0] 2026-10-11

Sign-in comes to sawt. [baab](https://github.com/amerharb/baab), the
family's passwordless sign-in, is on the landing page and in all nine apps:
an email, then a six-digit code or a magic link, and one session for every
app under sawt.info, with each app's settings following a signed-in player
to the next device and a way to delete the account from any of them. It
stays behind the beta gate by choice until there is a privacy notice to
link, so production draws none of it yet. What production does get is
mostly Anthem's: Mexico and Argentina join, for forty-eight countries; eight
more have a written melody, for forty-six of the forty-eight, Iraq and
Palestine still without; Egypt's and Sweden's are read again from better
sources, and Palestine's recording is replaced; and every Anthem file is now
versioned by its hash, so a corrected file never again needs the cache
raised. The courtyard's digits are Window Seat, a font drawn for them; Dino
opens on its Ghibli-style pictures; Verb's tile is on the landing page; and
every app tells sada, anonymously, that it was opened.

Needs saha ≥ 0.6.0, unchanged; sada ≥ 0.10.0, up from 0.7.0, for the open
event; and baab ≥ 0.4.0, for settings kept per app and an account deleted
from another origin. Production runs saha 0.7.0, sada 0.10.0 and baab 0.4.1
— each said so at `/health` on 2026-10-11.

### Added
- **Mexico** 🇲🇽 — Himno Nacional Mexicano. Bocanegra died 1861, Nunó 1908;
  Mexico's law reserves the state a say over use, not a copyright. The Navy
  Band tape from its original MP3, 100.6 s; no intro, the tape opening on the
  chorus's pickup at 1.2 s. A 🎼 at the printed 120 in E♭ — the sheet's whole
  form, chorus, stanza and chorus again da capo, 166 beats from a flute lead
  sheet on flutetunes.com, transposed up a minor third to the band's key,
  which chroma could not pick from B♭ (the scales share six notes) and the
  tape's final chord, E♭–G–B♭, settled. The band plays it at about 103, so
  the score runs 83 s against the tape's 99. **The official words**, the
  chorus and four stanzas the 1984 law fixes, ten quatrains from the Spanish
  Wikisource. No 🎤 or 👥: Commons has no sung recording of the anthem. The
  MIDI is the site's own and stays local.
- **Argentina** 🇦🇷 — Himno Nacional Argentino. López y Planes died 1856,
  Parera 1840 and Esnaola, whose 1860 arrangement is the official music,
  1878. The Navy Band recorded three forms and the **abridged** one ships,
  107.5 s: the whole introduction — eleven slow bars, a breath, twelve fast —
  and then the chorus; the short form is the introduction alone, the full one
  all 78 bars. A 64.5 s intro, the gap where the chorus begins, chosen by ear
  against the breath between the introduction's halves at 37.5. A 🎼 in B♭ at
  the printed 132 — the chorus, bars 58–78, from Julián Tavela's two-violin
  MusicXML on IMSLP, checked against Héctor Monacci's typeset of the official
  version on Commons; bars 67–69 doubled, since the sheet marks ♩ = 76 and 60
  there and the app's score has one tempo, and the accompaniment's trills
  under the singer's rests made rests. No transposition: the final chord is
  B♭–D–F. **The official words** since 1900 — the first quatrain, the last
  and the chorus — from the Spanish Wikipedia with the repeats written out.
  No 🎤 or 👥: Commons' one sung file, the 2019 Casa Rosada recording, is
  tagged as published seventy years ago and is six years old.
- **Iran's 🎼** 🇮🇷 — the melody read from Sid Dabir's sheet music on
  nationalanthems.info (CC BY 4.0, credited), the top staff of two, F major,
  17 bars of 4/4. Bars 1–2 are a fanfare on one note and are the recording's
  introduction — from bar 4 the band's bars are 3.0 s each, which puts the
  pickup at 6.95 s, just after the 6.8 s intro cut — so the score is the
  pickup and bars 3–17, 61 beats, at the measured 80, transposed up a minor
  third to the band's A♭ (a time-warping fit costs 0.305 there against over
  0.40 in any other key). Iran was the one country held back from 🎼 on the
  composition's term; Riyahi's setting is now carried on article 16 of Iran's
  1970 act, the ground the words and recording already stand on.
- **Italy's 🎼** 🇮🇹 — the voice line of Maurizio Benedetti's revision of
  Novaro's score, from the two-page sheet on nationalanthems.info (CC BY 4.0,
  credited): the verse in B♭, a rest over the bridge, then the Allegro mosso
  in E♭ with "Stringiamci a coorte" twice, 133.5 beats at 124 — the band
  takes page one at 120 and page two at 126. Both keys as written, and the
  voice enters at 24.1 s, just after the intro cut. Page two agrees note for
  note with en.wikipedia's LilyPond; page one, read from a sheet 500 px wide,
  agrees in pitch with it.wikipedia's for its first four bars. The unpitched
  final "sì!" is left out, as the Quirinale has done since December 2025. The
  earlier attempt, a spliced brass MIDI, had failed the ear test.
- **Albania's 🎼** 🇦🇱 — read from the melody sheet on nationalanthems.info
  (CC BY 4.0, credited): the verse and the chorus twice, as the band plays
  it, a semitone up in A♭ like the band. The sheet prints no tempo; 90,
  chosen by ear, just under the band's 91.
- **Andorra's 🎼 and 🥁** 🇦🇩 — read from the piano score on
  nationalanthems.info (CC BY 4.0, credited), the source it lacked: the only
  earlier one, a Commons MIDI, fitted too weakly to use. In G as the band
  plays it, tempo 115, the band's pace before it broadens to close. The sheet
  also places the tune 5.4 s into the recording, so Andorra gains a 🥁
  intro: a held chord on the dominant and a run of repeated notes.
- **Norway's 🎼** 🇳🇴 — the soprano of the four-part setting on
  nationalanthems.info (CC BY 4.0, credited), every note checked against
  Nordraak's own 1864 manuscript on IMSLP because the scan is small. In E♭ as
  the band plays it, tempo 83, the pace of the band's first eight bars.
- **Portugal's 🎼** 🇵🇹 — read from the engraved sheet on nationalanthems.info
  (CC BY 4.0, credited); every sheet found before was handwritten and too
  small to read. In E♭ as the band plays it, at the printed 120, with G♭ for G
  in two bars as the band has them, and the sheet's four-bar instrumental
  opening as its intro.
- **A melody file carries its intro** — the notes before its first empty
  line are the intro and the notes after it the tune; 🎼 plays the tune, as
  🎺 starts after a recording's intro, and a file with no empty line is all
  tune. `score.introType` names it, and the synth can play either part or
  both, ready for a rendering that wants them. Ten files have one: China's
  11.5-beat opening from the same Wikipedia LilyPond its tune comes from;
  Iran's two fanfare bars from the same sheet; Lebanon's 31 beats and Peru's
  six-beat fanfare from the MIDIs their tunes came from; Argentina's whole
  introduction, bars 1–24 of the same violin I, its slow and fast halves
  stretched so the one tempo plays them at the printed 76 and 116; Turkey's
  seven-beat fanfare from its MIDI, stretched by 4/3 to the band's pace;
  Indonesia's, which is the tune's own closing phrase, "Hiduplah Indonesia
  Raya", every note within 21 ms of the band's; Hungary's four bars of
  Andante religioso from Erkel's piano score (PWM, via nationalanthems.info);
  Oman's 32-beat fanfare, already in its file and now split off; and
  Portugal's four bars. A drum intro is never written, so Egypt's timpani
  roll gives its melody none.
- **Sign-in, through baab** — a "Sign in" control top right of sawt.info
  opens a sheet that asks for an email; baab mails a six-digit code and a
  magic link, and behind the code is the account — the handle baab minted on
  its plate, a nickname to set, and Sign out. The session is baab's httpOnly
  cookie for `.sawt.info`, so signing in anywhere signs in every app under
  it and signing out anywhere signs out everywhere; nothing about it is kept
  in localStorage — each page asks baab on load and again when the tab is
  looked at, silence from baab reading as "signed out, for now". The magic
  link lands as `?login=<token>`, is taken out of the address bar before it
  is spent, and opens the sheet to say how it went. `@sawt/game` carries the
  client (`baab.ts`: `VITE_BAAB_ENABLED` + `VITE_BAAB_URL`, no health gate —
  the first question already is one), the session hook (`useBaab`) and the
  sheet (`BaabSheet`), styled per app under `baab-*` like the feedback
  sheet's. ARCHITECTURE.md gained §14, sign-in, and its repos table a fourth
  row.
- **Every app signs in** — ⚙️ gains a fourth tab in all nine, 👤 Profile:
  who is signed in, an arrow into a box to open the sign-in sheet, a person
  in a circle to open the profile in it, and an arrow out of the box to sign
  out in one tap — Tabler's outline login, user-circle and logout, MIT — each
  named in its tooltip. 🔗 and 💬 move into the tab from the panel's foot,
  which keeps the version. The code's six digits and the handle's plates are
  Window Seat, like a room code; the handle's letters stay in the system
  face, the font having digits alone. The sheet runs right to left in Arabic
  and in Week's Hebrew. The account block is shared, `AccountSetting` in
  @sawt/game.
- **Settings follow a signed-in player** — kept by baab per app
  (`/v1/settings/{app}`) as well as in localStorage, so the colours hidden on
  the tablet are hidden on the laptop. At sign-in the account's copy wins,
  or this device's seeds an account that never saved; each change after that
  is sent a moment later; a tab looked at again takes another device's
  change. Each app sends its own preferences — Color its hidden colours, Week
  its first day, Flag, Map and Anthem their round length, Map its dealing and
  zoom, Anthem its display mode, Dino its board art — and checks what comes
  back against what its build knows; the courtyard animal travels too, and an
  index a build does not have is passed over. Flight mode stays with the
  device, and Anthem's 🎺/🎤/🎼 choice, not stored even on one device, does
  not travel. Settings that arrive during a round wait for it to end, and a
  shared link's choices stand for that visit. The sync is shared,
  `useBaabSettings` in @sawt/game.
- **An account can be deleted from the sign-in sheet** — signed in, beside
  Sign out, on the landing page and in every app. It asks first, in a box of
  its own: what goes (the handle, the nickname and every app's settings, for
  good) and what stays (this device's own copy). The way back is a full
  button and holds the focus; the yes is locked for three seconds so a
  double tap cannot reach it, and the question takes itself back after ten.
  Yes calls baab's `DELETE /v1/profile`, which clears the cookie too, so the
  page is signed out the moment baab says the account is gone — and not
  before: silence from baab keeps the player in and says so.
- **Every app tells sada it was opened** 📈 — one anonymous event per page
  load, the same "open" amerharb.com and palestinethanksyou.com send, each
  app a site of its own by its domain: `{ site: "color.sawt.info", kind:
  "open" }`. No cookie, no identifier, no URL. Sent from each app's entry
  file at module scope, so React's double mount in development cannot count
  a visit twice, and behind the same health gate as rounds and feedback.
  sada 0.10.0 is the first to know the apps as sites; an older one refuses
  the event, and nothing waits on the answer.
- **The room's digits are Window Seat** — the ten digits drawn on one grid in
  visual-design, every stroke the same width and the ends cut at one angle,
  built there into `window-seat.woff2` (monochrome TrueType, 1.1 KB, tabular
  by construction) and shipped to all nine courtyard apps the way
  `flags.woff2` and `avatars.woff2` are. Scoped to three places: the six
  digits a child types to join, the keypad that types them, and the room's
  own code once a room is open. Only 0–9 and a space are in the font;
  everything else — the field's six dots, the ⌫ — falls through to the body
  font. It blocks rather than swaps, because a digit that changes shape under
  a finger is worse than one that arrives a frame late and the file is a
  kilobyte. The field keeps its 0.25em letter-spacing for now, which was
  tuned for the system font.

### Changed
- **Anthem's recordings share one shape** — `instrument`, `vocal` and
  `choral` are each an object on `anthem` with `hash`, `intro` and, where
  there is an intro, `introType` (`drum`, `fanfare` or `prelude`); a country
  carries the ones it has, so `hasVocal`, `hasChoral` and `noInstrument` are
  gone and the anthem-level `intro` moved into `instrument`. 🎤 and 👥 carry
  `intro: 0` for now and play from it. `public/sound/anthem/` is
  `public/sound/instrument/`. The melodies left the country files for
  `public/melody/<code>.txt`, fetched and cached like a recording, and
  `score` holds `tempo`, `key` (`Eb major`, Japan's `D dorian`) and `hash`.
  **Every file is versioned by its hash**: the first twelve hex digits of its
  SHA-256, on the url as `?v=`, so a re-cut recording or a corrected melody
  is a new url to every cache and `cacheVersion` no longer moves for one.
  `tools/hash-sounds.py` writes the hashes, a hundred files now, and its
  `--check` fails while one is stale.
- **Palestine's recording is replaced** 🇵🇸 — Keith Terrett's arrangement of
  2023, rendered from Sibelius, from nationalanthems.info, which is CC BY 4.0
  throughout and whose FAQ grants every anthem file on it to anyone for any
  use, St Barthélemy's alone excepted. The second recording in the app that
  is freely licensed rather than public domain, after the United Kingdom's
  👥, so its credit joins that one in apps/anthem/README.md. 49.5 s where the
  old one ran 90.9, with the 3.2 s of silence at its head and its tail cut,
  mixed down to mono at −18.8 LUFS; still no intro, the dip every 1.72 s
  being the march's rest at the end of each bar.
- **Egypt's 🎼 is read again** 🇪🇬 — from the piano arrangement of Sayed
  Darwish's "Bilady" on nationalanthems.info (CC BY 4.0, credited) in place
  of a World Atlas trumpet line that played the dotted rhythm even: a pickup
  and twenty bars, the opening returning an octave up to close. Tempo 96 as
  printed, though the band plays it nearer 74: 🎼 is not held to the band's
  pace.
- **Sweden's 🎼 is read from a sheet** 🇸🇪 — "Sång till Norden" on
  nationalanthems.info (CC BY 4.0, credited), in place of the World Atlas
  trumpet line. The same tune note for note; the sheet breathes where the old
  line held on, an eighth rest before "Vi" and each "Din", and ends on a
  quarter. It has no instrumental intro, so neither does the melody.
- **`fetch-lyrics.py` reads two more shapes of page** — verse kept inside a
  template parameter, Mexico's page holding the whole text as `Texto=` of a
  {{Himno}} template, which the bare-lines rule would have dropped with the
  template; and a quote template's body, Argentina's, with "(bis)" and
  "(tris)" dropped. Every other configured file still comes back
  byte-identical.
- **Dino opens on the Ghibli-style pictures** 🦕 — 🎨 is now the default for
  the cards in place of the painted restorations. A choice already saved in
  ⚙️ is kept; 🖼️ and ✏️ are still one tap away.
- **Verb is on the landing page** 🏃 — its tile, beta-gated since the app
  went up, now shows in production; verb.sawt.info has answered all along.
  Face's stays gated by choice.
- **🧪 is gone from the app bar** — the dev-only button that showed the
  page's round results as JSON, drawn in development and VITE_SHOW_BETA
  builds only, in all nine apps. Its component, `ResultsPeek`, is removed
  from @sawt/game; the rounds still gather in useGame's `results`.

### Fixed
- **Oman's 🎼 played at twice the band's pace** — the World Atlas MIDI ran
  intro and tune alike at double time; its tempo goes from 116 to 66.
- **Austria's intro is a drum intro** — what was marked a sustained tone is a
  roll, so it is marked `drum` like Egypt's, and by the rule its melody has
  no intro written.
- **Week's Hebrew showed ⚙️'s three tab names in English**; they are in
  Hebrew now.
- **The landing page names the apex** — its canonical link and `og:url`, the
  root README's apps table and home's README said www.sawt.info; they say
  sawt.info, canonical since 0.36.1, which www.sawt.info redirects to as
  `vercel.json` already had it.

Deployment notes: nothing to configure — `VITE_BAAB_ENABLED` and
`VITE_BAAB_URL` are in each app's committed `.env`, and sign-in's beta gate
(`SHOW_BETA` in each app's App.tsx and in apps/home/src/App.tsx) keeps a
production build from drawing it or asking baab anything; baab 0.4.1
already knows all ten sites for its magic link. Anthem's cacheVersion goes
from 5 to 7 — once for Palestine's recording, replaced under a URL already
cached, and a last time to drop the copies cached under the old urls — so
every device fetches Anthem's recordings once more; from here a changed file
is a new url by its hash. Whether each Vercel project's Install Command
carries `npm ci --include-workspace-root --workspace=<app>` is visible only
in the dashboard, Dino's (sawt-dino) included. Carried by choice: Face's
home tile stays beta-gated, its subdomain answering, a one-word change in
`apps/home/src/apps.ts`; and sign-in stays beta-gated until there is a
privacy notice for the sheet to link — who runs sawt.info, what is held (a
keyed hash of the email, the nickname, the settings, anonymous round
statistics with a country), for how long, by which processors (Fly.io in
Stockholm, Neon, Resend, Vercel) and how to leave, a page in apps/home linked
from the sheet and the foot. Still open: the feedback sheet's 21
`feedback.*` strings and the sign-in sheet's 35 `baab.*` and `tab.profile`
were machine-drafted in eight languages — 68 dictionaries, Week's Hebrew
included — and want a native reader, Arabic first, since it is in front of
children; thirty of the sign-in strings were proofread once, the five for
deleting the account not yet. Six apps have no round length — color, week,
face, number, verb and dino — so their 🕹️ tab is the animals alone, and at
ten cards Dino's board is the round every time; ARCHITECTURE.md §12 is two
machines side by side and should be one drawing covering both with a table
of what every control does in every state, drafted in 0.41.0 and reverted;
§12's four solo states are still unnamed in `useGame`; the item lists still
lock for the whole of a room, which saha's `retune` could open. Australia's
🎤 is unsettled, Peter Dawson's 1927 being public domain but three times the
length of any vocal here and opening on an orchestral introduction none of
the others has; China and Pakistan carry no words, Tian Han's free in China
and not until 2039 where the term is life plus seventy, Jalandhari's free in
2033 at home and 2053 abroad; Pakistan, Finland and Brazil have no 🎤 or 👥,
the free sung recordings being acoustic-era 78s and the clean ones not free;
and the Ghibli prompts were never recorded, so the eleventh animal is made in
the same voice only if they are found. The landing page's sign-in control is
still the words "Sign in", where the apps' 👤 has the box-and-arrow icon it
could take; Window Seat's spacing in the join field is still the system
font's 0.25em, and where else its digits should go — Number's card faces,
the scoreboard's points — is undecided; and one ask of baab is left,
`/v1/verify` returning the profile where it answers `{status:"ok"}`, which
would save every sign-in a round trip.

## [0.46.0] 2026-10-05

Three countries join Anthem — Pakistan, Finland and Brazil — the first added
one at a time since the 0.43.0 batch, each taken through the seven steps and
listened to before it was kept, each with a live 🎼 and a recording, two of
them with their words. Forty-six countries now, thirty-eight with a written
melody. Nothing else moves: no server need changes and no cache is raised,
every new file being under a new path.

Needs saha ≥ 0.6.0 and sada ≥ 0.7.0, both unchanged from 0.44.0; production
runs 0.7.0 of each.

### Added
- **Pakistan** 🇵🇰 — Qaumī Tarānah. The United States Navy Band tape from
  Commons, the one public-domain recording there is, trimmed of the silence
  after its last chord; a 3.1 s intro, the tape opening on a snare roll,
  chosen by ear from three cuts; and a 🎼 in B♭ at 75 — 96 beats from the
  Commons MIDI's trumpet line with the strings' top voice filling the nine
  beats the trumpet rests, checked bar by bar against the 1949 piano sheet.
  The key was measured from the recording — five of nine held notes at the
  MIDI's pitch, no transposition — and the tempo chosen by ear from three. No
  🎤 or 👥: the only sung files are the ministry's 2022 re-recording and a
  recent performance, whose Commons pages license Chagla's composition and
  not the recordings. No words: Hafeez Jalandhari died in 1982, so they are
  in copyright until 2033 in Pakistan and 2053 at life plus seventy, the same
  position as China. The MIDI is CC BY 2.5 and stays local like Denmark's,
  only the notes shipping. Urdu joins `NativeLanguage`.
- **Finland** 🇫🇮 — Maamme, the first country where everything was free at
  the outset: Pacius died 1891, Runeberg 1877, Cajander 1913. The Navy Band
  tape, encoded from the band's original MP3 on the Wayback Machine rather
  than Commons' re-encoded ogg, so one lossy generation fewer; no intro, the
  pickup sounding at 0.1 s. A 🎼 in B♭ at the printed 84 from the LilyPond
  block on the Swedish and English Wikipedia articles — the printed stanza
  once, then, as the band plays it, the last note held, a breath, and lines
  3–6 again, 61.5 beats that fit the tape note for note; the key measured
  from the recording, a semitone above the print. **The words in two
  languages**, stanzas 1 and 11 in Cajander's Finnish and Runeberg's Swedish,
  joining Canada, New Zealand and the Vatican in carrying two. No 👥: Commons'
  two 1929 recordings are 78 rpm transfers, listened to and judged too poor.
  Finnish joins `NativeLanguage`.
- **Brazil** 🇧🇷 — Hino Nacional Brasileiro. Da Silva died 1865, Duque-Estrada
  1927 and the state bought his rights in 1922, so everything is free. The
  Navy Band tape from its original MP3, 111.9 s; a 29 s intro — Brazil's
  introduction is the first quatrain's own melody played with trills, so the
  tape's first half-minute matches the stanza's first sixteen bars chunk for
  chunk, and the cut was chosen by ear two seconds ahead of where the chroma
  match had put the next downbeat, in the silence between the last chord's
  decay and the first soft beat; and a 🎼 in B♭ at the printed 120, the
  stanza once from "Ouviram do Ipiranga" to the coda, 223.5 beats from a
  flute lead sheet on flutetunes.com — the one rendering where a child hears
  the tune begin plain, since the band has the first quatrain only
  ornamented. **Both parts of the words**, fourteen stanzas from the
  Portuguese Wikisource. Brazil's own recordings on Commons are tagged as
  government works, but that tag's own text gives such works seventy years
  from disclosure, so they were set aside; the one clearly free sung
  recording is a 1917 acoustic 78, not offered. The MIDI is the site's own
  and stays local, gitignored like the BitMidi ones.

### Changed
- **`fetch-lyrics.py` carries three more entries** — `fi:fi`, `fi:sv` and
  `br` — and learned HTML entities, Brazil's page writing its one dash as
  `&mdash;`. The Finnish page is colon-indented bare lines under numbered
  labels that `take` steps over. After the change every configured country
  was re-fetched and came back byte-identical, Egypt excepted as before, its
  file having been reshaped by hand.
- **Anthem's README names every country.** Its list had stopped at 0.41.0's
  thirty-six; it is rebuilt from the country files and names all forty-six.
  The renderings comment in `App.tsx` counts forty-six and thirty-eight where
  it said forty-two and thirty-five.

### Fixed
- The MIDI ledger's sentence on which sources are not redistributable named
  Denmark alone; Pakistan's CC BY 2.5 file joins it, and Brazil's flute MIDI
  and Finland's Wikipedia block are recorded where they belong.

Deployment notes: nothing to configure — three recordings and three lyric
files under new paths, served like the rest, and no server need moves.
Production runs sada 0.7.0 and saha 0.7.0, which is what Dino's rounds, its
🏟️ and every app's feedback sheet need; each reports its version at
`/health`. Dino's Vercel project and its domain exist now — dino.sawt.info
answered 200 when this version was opened — closing the pending carried since
0.43.0; whether each project's Install Command carries `npm ci
--include-workspace-root --workspace=<app>` is visible only in the dashboard,
Dino's included. Carried from earlier versions: Face's and Verb's home tiles
stay beta-gated by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table
and `apps/home/README.md`'s Deploying section still say www.sawt.info. Still
open: the feedback sheet's strings were machine-drafted in eight languages —
the 21 `feedback.*` keys in all 68 dictionaries, Week's Hebrew included — and
want a native reader, Arabic first, since it is in front of children; six
apps have no round length — color, week, face, number, verb and dino — so
their 🕹️ tab is the animals alone, and at ten cards Dino's board is the round
every time; ARCHITECTURE.md §12 is two machines side by side and should be
one drawing covering both with a table of what every control does in every
state, drafted in 0.41.0 and reverted, and with one exception fewer to
explain since the courtyard doors came to belong to *ready*; §12's four solo
states are still unnamed in `useGame`; the item lists still lock for the
whole of a room, which saha's `retune` could now open; Australia's 🎤 is
unsettled, Peter Dawson's 1927 being public domain but three times the length
of any vocal here and opening on an orchestral introduction none of the
others has; China carries no words, Tian Han having died in 1968 — free in
China, where the term is life plus fifty, and not until 2039 where it is life
plus seventy — and Pakistan now sits beside it, Jalandhari's words free in
2033 at home and 2053 abroad; Andorra has neither 🎼 nor 🥁, its one MIDI
fitting at r = 0.38 with the bass outscoring the melody; and the Ghibli
prompts were never recorded, so the eleventh animal is made in the same voice
only if they are found.

## [0.45.0] 2026-10-04

Number counts to twenty. Sixteen to twenty join the board in all twelve
languages, recorded one language at a time and listened to before each was
kept — the first numbers added since the thirteen-to-fifteen run. Nothing
else moves: no server need changes and no cache is raised.

Needs saha ≥ 0.6.0 and sada ≥ 0.7.0, both unchanged from 0.44.0; production
runs 0.7.0 of each.

### Added
- **Number counts to twenty.** Sixteen to twenty join as digit files named
  and recorded in all twelve languages, with the same Edge voices as thirteen
  to fifteen, so the speaker does not change part-way a second time. Each
  language was heard on a review page beside fifteen — the voice a learner
  already knows — before it was kept, English first and one language at a
  time. Arabic sixteen to nineteen are vowelled in the tool's `SPEAK` table
  the way fifteen is (سِتَّةَ عَشَر …), so the ة of ستة, سبعة, ثمانية and تسعة
  is voiced mid-phrase; the plain and the vowelled reading were both recorded
  and compared by ear, and the vowelled kept. Twenty has no ة and reads as
  written. The screen shows the plain spelling throughout. The five digits
  sat behind `beta` until the last language was in, so no card could be
  silent in a language that could not yet say it; the flag came off with the
  twelfth. The home tile, both READMEs and ARCHITECTURE say 0–20, and the
  twenty-two files a new language needs are twenty-one numbers and its name.
  New paths, so no cache raise.

### Changed
- **`regen-audio.py` records only what is asked.** `--only 16-20` (or
  `16,18`) writes those digits and leaves the rest as they are — rewriting a
  whole language re-rolls recordings that were fine, since Edge never gives
  the same bytes twice — and the tool now records whatever digit files it
  finds rather than a fixed sixteen. `--dry` still prints the plan, marking
  where what is said differs from what is shown.

### Fixed
- Number's credits named Amany as the Arabic voice above ten. The tool has
  always used Hamed — the voice the whole 0–15 run was regenerated with — and
  the credits now say so.

Deployment notes: nothing to configure — fifty sound files under new paths,
served like the rest, and no server need moves. **Dino's Vercel project and
the dino.sawt.info domain, if not yet created**: Root Directory `apps/dino`,
Install Command `npm ci --include-workspace-root --workspace=dino`; the home
tile has been live since 0.43.0, so www.sawt.info links to a 404 until that
answers. Production runs sada 0.7.0 and saha 0.7.0, which is what Dino's
rounds, its 🏟️ and every app's feedback sheet need; each reports its version
at `/health`. Carried from earlier versions: whether each renamed Vercel
project's Install Command carries `npm ci --include-workspace-root
--workspace=<app>` is visible only in the dashboard; Face's and Verb's home
tiles stay beta-gated by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table
and `apps/home/README.md`'s Deploying section still say www.sawt.info. Still
open: the feedback sheet's strings were machine-drafted in eight languages —
the 21 `feedback.*` keys in all 68 dictionaries, Week's Hebrew included — and
want a native reader, Arabic first, since it is in front of children; six
apps have no round length — color, week, face, number, verb and dino — so
their 🕹️ tab is the animals alone, and at ten cards Dino's board is the round
every time; ARCHITECTURE.md §12 is two machines side by side and should be
one drawing covering both with a table of what every control does in every
state, drafted in 0.41.0 and reverted, and with one exception fewer to
explain since the courtyard doors came to belong to *ready*; §12's four solo
states are still unnamed in `useGame`; the item lists still lock for the
whole of a room, which saha's `retune` could now open; Australia's 🎤 is
unsettled, Peter Dawson's 1927 being public domain but three times the length
of any vocal here and opening on an orchestral introduction none of the
others has; China carries no words, Tian Han having died in 1968 — free in
China, where the term is life plus fifty, and not until 2039 where it is life
plus seventy; Andorra has neither 🎼 nor 🥁, its one MIDI fitting at r = 0.38
with the bass outscoring the melody; and the Ghibli prompts were never
recorded, so the eleventh animal is made in the same voice only if they are
found.

## [0.44.0] 2026-09-28

Every app can now say something back. 💬 in ⚙️ opens a sheet for telling the
developer about a bug, asking for something, or anything else — the first
thing in sawt that a person writes rather than taps, and the end of a client
call that has sat unused since 0.43.0. It is one component shared by all
nine, the way the courtyard's sheet is, and it reads right-to-left when the
interface does. The rest of the release is one Dino card.

Needs saha ≥ 0.6.0, unchanged; production runs 0.7.0. The feedback sheet
needs sada ≥ 0.7.0, which production runs; an older collector would answer
404 to a request nothing waits on, and the app would never know.

### Added
- **A feedback sheet, in every app.** 💬 beside the share link in ⚙️ opens
  its own view — not a tab, since a form is a different kind of thing from a
  setting and should not sit under a panel that closes on any click outside;
  this closes that way too, and on ✕ and Escape, like the courtyard's sheet,
  and the panel gets out of its way as it opens. A dropdown at the top says
  what it is about and the fields follow: a bug or a request wants a title and
  can carry a description, the interface language and the sound it concerns
  (or all, or none in particular), the items it concerns, and — for an
  addition — a link to a file; something else is a message. An email is
  optional throughout. The app fills in its version and the languages it is
  set to, so nobody has to type those. Only what was given travels, through
  `postFeedback`, and the sheet appears only when sada is configured — the way
  🏟️ appears only with saha.

  It is **one component in `@sawt/game`**, the way the courtyard's sheet is:
  the app hands it a translator, its language lists, and the one thing that
  differs between apps — how an item is drawn, as a node per item. Colour
  draws a swatch, Flag, Map and Anthem a flag through their own flag font,
  Face and Verb an emoji, Number a digit, Week a day's name, Dino its
  silhouette chip; and Anthem's "sound" is its rendering (🎺, 🎼 …) rather
  than a language. The items box is capped at 160px and scrolls, the way the
  settings panel's own checklists do — two hundred flags would otherwise push
  the email and Send off the bottom. The styles live per app in `index.css`,
  like the 🏟️ ones. It was built in Colour first and looked at, then moved,
  and the tests it gained on the way are the first in the repository that
  render a component.

  **The sheet reads in the interface language's direction.** Every app's
  `UI_LANGUAGES` now carries the `rtl` flag Week's already had, with
  `uiDirection()` beside it, and the sheet takes `dir` — its CSS written in
  start/end rather than left/right so nothing in it assumes a side. Arabic
  everywhere, Hebrew in Week.

  "Sent" means handed to the browser: every post to sada is fire-and-forget
  and the app never hears back, so the thanks says exactly that rather than
  more. Twenty-one keys in every dictionary — 68 in all, Week's Hebrew
  included, all machine-drafted and worth a native eye — with each app's own
  word for its items.

### Changed
- **Dino's Ghibli Velociraptor is feathered now.** The source was replaced
  and the card rebuilt — checked to face right, nothing mirrored. It is the
  first Dino card to change under a path a release had already shipped, so
  **`cacheVersion` 5 → 6**: a returning child fetches that one picture again,
  and the raise was verified in a running app rather than assumed.

Deployment notes: nothing to configure for the sheet — it needs only the
sada production already runs. **Dino's Vercel project and the
dino.sawt.info domain, if not yet created**: Root Directory `apps/dino`,
Install Command `npm ci --include-workspace-root --workspace=dino`; the home
tile has been live since 0.43.0, so www.sawt.info links to a 404 until that
answers. Production runs sada 0.7.0 and saha 0.7.0, which is what Dino's
rounds, its 🏟️ and every app's feedback all need; each reports its version at
`/health`. Dino's `cacheVersion` is 6: one Ghibli card changed under a path
0.43.0 had cached. Carried from earlier versions: whether each renamed Vercel
project's Install Command carries `npm ci --include-workspace-root
--workspace=<app>` is visible only in the dashboard; Face's and Verb's home
tiles stay beta-gated by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table
and `apps/home/README.md`'s Deploying section still say www.sawt.info. Still
open: six apps have no round length — color, week, face, number, verb and
dino — so their 🕹️ tab is the animals alone, and at ten cards Dino's board is
the round every time; ARCHITECTURE.md §12 is two machines side by side and
should be one drawing covering both with a table of what every control does
in every state, drafted in 0.41.0 and reverted, and with one exception fewer
to explain since the courtyard doors came to belong to *ready*; §12's four
solo states are still unnamed in `useGame`; the item lists still lock for the
whole of a room, which saha's `retune` could now open; Australia's 🎤 is
unsettled, Peter Dawson's 1927 being public domain but three times the length
of any vocal here; China carries no words, Tian Han having died in 1968 —
free in China, where the term is life plus fifty, and not until 2039 where it
is life plus seventy; Andorra has neither 🎼 nor 🥁, its one MIDI fitting at
r = 0.38 with the bass outscoring the melody; and the Ghibli prompts were
never recorded, so the eleventh animal is made in the same voice only if they
are found.

## [0.43.0] 2026-09-26

Dino gets its third set of pictures and a tidy place to keep all three, the
home page finally shows it, and two of its animals stop looking the wrong
way. It is also the release that carries the two changes 0.42.0 was merged
without, and says so rather than pretending they were there.

Needs saha ≥ 0.6.0, unchanged; production runs 0.7.0. The new sada client
call wants sada ≥ 0.7.0, which production runs — and nothing sends it yet, so
an older collector would only ever answer 404 to a request nothing waits on.

### Added
- **A Ghibli-style set for Dino, all ten animals.** Scenes generated with
  ChatGPT — the animal in a painted landscape, sky and all — as a third
  choice in 👁️ beside the Commons restorations and the silhouettes. Scenes
  rather than cut-outs: the tool cannot key a painted sky and does not try,
  so the card is the whole picture, all ten square, 85–150 KB each against
  14–30 for the transparent restorations. 🎨 was a beta option while the set
  had gaps, because a gap would put a blank card in front of a child, and left
  beta the moment the tenth arrived — verified in a production build, where
  the dev server would have shown the option regardless. It goes back behind
  the gate if a new animal ever arrives without a picture in it. Every scene
  was checked to face right; none needed mirroring. The prompts were not
  recorded, and `art/ghibli/README.md` leaves a column for them.
- **Dino's pictures are sorted into folders by style.** `public/dino/` was
  ten SVGs and ten WebPs side by side, and a third set was coming. It is
  `public/picture/` now, one folder per source — `silhouette/`, `totaldino/`,
  `ghibli/` — with `art/` mirroring it, one source folder per style with its
  own README, and `make-art.py` building every style it finds. The folders
  are named by source and the 👁️ setting by kind: the saved value for the
  restorations stays `painting`, because it shipped that way and a saved
  setting is not something to rename under people. The board fetches the
  chips and the *current* style's cards, and picks up another style when it
  is chosen; ✈️ does the same. New paths, so no `cacheVersion` raise.
- **`postFeedback` in the sada client.** sada 0.7.0 accepts
  `POST /v1/feedback` — `{ app, kind, info }`, where `kind` is `bug`, `add`
  or `other` and `info` is a JSON object of the app's own choosing, stored
  verbatim up to 8 KB. The client gains the call beside `postRound` and
  `postSettings`, behind the same health gate, fire-and-forget like them,
  with `kind` typed to the three words so an app cannot invent a fourth.
  **Nothing sends it yet.** Where a child or a parent would press to say
  something, and what the app would put in `info` for them, is the panel
  still to be designed.

### Changed
- **Dino's tile is live on www.sawt.info.** Seven apps listed; Face and Verb
  stay gated by choice. The tile links to dino.sawt.info, which needs its
  Vercel project — see the deployment notes.
- **Every Dino faces right, on every picture.** Two silhouettes had been
  turned the wrong way — the Brachiosaurus and the Gallimimus stand-in — by
  mirroring every PhyloPic chip on the rule that PhyloPic draws facing left,
  which is mostly true and was not true of those two. Regenerated unmirrored
  from the same sources, each file's comment saying which it is, and the
  README no longer claims the rule. The Pteranodon painting, flipped the
  wrong way in 0.42.0 on a reading of its crest as its head, is flipped back
  — a crest sweeps backward, so judge by the beak, and the tool's comment
  now says so. **`cacheVersion` 4 → 5** for that one: same path, different
  bytes, and this time there were cached copies out there to retire. The
  silhouette paths are new in this version, so theirs needed none.

### Fixed
- **Two changes 0.42.0 was merged without.** Its pull request was merged
  from a push four commits short of the branch, so the Pteranodon shipped
  facing the wrong way and the Dino tile shipped gated — both carried into
  this release unchanged, above. The 0.42.0 changelog section had gone out
  as the working notes under an "(unreleased)" header, the prose being in
  the commits that missed; it is written as a release now, corrected to say
  what actually shipped rather than what had been prepared.

Deployment notes: **Dino's Vercel project does not exist yet** — one more
Project on this repository, Root Directory `apps/dino`, Install Command
`npm ci --include-workspace-root --workspace=dino`, and the dino.sawt.info
domain — and **its home tile ships live in this release**, so www.sawt.info
links to a 404 until that project answers; create it before merging, or
accept the gap. sada 0.7.0 and saha 0.7.0 are merged and running, which is
what Dino's rounds, its 🏟️ and the feedback call all need; each reports its
version at `/health`. Dino's `cacheVersion` is 5: the Pteranodon card changed
under a path 0.42.0 had cached, and a returning child fetches it again.
Carried from earlier versions: whether each renamed Vercel project's Install
Command carries `npm ci --include-workspace-root --workspace=<app>` is
visible only in the dashboard; Face's and Verb's home tiles stay beta-gated
by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table
and `apps/home/README.md`'s Deploying section still say www.sawt.info. Still
open: six apps have no round length — color, week, face, number, verb and
dino — so their 🕹️ tab is the animals alone, and at ten cards Dino's board is
the round every time; ARCHITECTURE.md §12 is two machines side by side and
should be one drawing covering both with a table of what every control does
in every state, drafted in 0.41.0 and reverted, and with one fewer exception
to explain now that the courtyard doors belong to *ready*; §12's four solo
states are still unnamed in `useGame`; the item lists still lock for the
whole of a room, which saha's `retune` could now open; Australia's 🎤 is
unsettled, Peter Dawson's 1927 being public domain but three times the
length of any vocal here; China carries no words, Tian Han having died in
1968 — free in China, where the term is life plus fifty, and not until 2039
where it is life plus seventy; Andorra has neither 🎼 nor 🥁, its one MIDI
fitting at r = 0.38 with the bass outscoring the melody; and the sada
feedback panel — where it lives in nine apps' ⚙️, and what a child taps
against what a parent types — is designed before anything sends.

## [0.42.0] 2026-09-24

A ninth app. **Dino** teaches ten dinosaurs in English and German, and is
the first app here whose cards are pictures rather than characters — and the
first to ship art it did not draw, which brought the repository its first
share-alike files and a Credits section listing twenty. It is also the release
where the courtyard stopped making buttons disappear: a control a child may
not use right now is drawn disabled, never removed, and that one rule closed
the seam ARCHITECTURE.md §12 had been carrying since the courtyard opened.

Needs saha ≥ 0.6.0, unchanged. Production runs 0.6.0 — but see the
deployment notes: **both servers need a redeploy** before Dino can report or
race, and those changes are not yet committed in their own repositories.

### Added
- **Dino.** Tyrannosaurus, Stegosaurus, Triceratops, Velociraptor,
  Brontosaurus, Gallimimus, Parasaurolophus, Brachiosaurus, Pterodactyl and
  Spinosaurus, spoken in English and German, read in English, Arabic or
  German. Nearly every name is spelled alike in both languages — they are
  Latin either way — so this is the one app where switching the language
  changes **only the sound**: the picture and the written name hold still
  while the mouth moves, which is most of what a second language is.
  *Pterodactyl* is the exception, being an everyday word and not a genus:
  *Pterodaktylus* in German, and the animal it means is a Pteranodon, which
  is what the card shows.

  **Every dinosaur is drawn twice, and the two are not the same picture.** The
  board card is a painted restoration as WebP, 280px — twice the size of the
  sister apps' cards, because a painting rewards the room in a way a colour
  swatch does not. The 40px chip in the ⚙️ checklist is a flat silhouette:
  shape survives being made small and detail does not, and at forty pixels a
  painting is mud while an outline is still unmistakably a Stegosaurus. 👁️
  can put the silhouette on the board instead, for a child who finds shapes
  easier than colours — the one setting only this app can offer, having two
  pictures of everything. Every animal faces right, card and chip alike,
  tail to the left, so a child never sees one turn round between the two.

  The paintings are **TotalDino**'s, from Wikimedia Commons — chosen for the
  library behind them rather than these ten: ~320 species, all PNG with real
  transparency, one artist, modern anatomy (the Tyrannosaurus holds its
  spine level rather than standing up like a kangaroo), about a hundred more
  a year. Commons has bigger palaeoart sets, but almost all are opaque white
  JPEG whose soft cast shadows survive keying as a dirty blob on a dark card.
  The one TotalDino has not drawn, Gallimimus, is PaleoNeolitic's — opaque
  white in the source, and keyed cleanly because it had no shadow to keep.
  The silhouettes are PhyloPic's, by eight artists; two are stand-ins the
  README declares, an *Apatosaurus* for the Brontosaurus and a
  *Struthiomimus* for the Gallimimus, because the only silhouettes under
  those names are NonCommercial or do not exist, and the outlines are the
  same.

  **The licences are twenty files' worth and not uniform, so the README's
  Credits lists every one separately.** Most are attribution-only or CC0.
  **Two cards are CC BY-SA 4.0** — the Tyrannosaurus and the Brachiosaurus —
  and resizing a painting into a card is an adaptation, so those two shipped
  files are themselves offered under CC BY-SA 4.0. It binds those images and
  nothing else: the repository stays MIT. Taken knowingly, because keeping
  the animals by one artist is what makes them read as one set. Every
  picture was modified and the licences require saying so: trimmed, resized,
  centred in a square, the silhouettes recoloured from black and mirrored,
  two paintings mirrored, one keyed. Whole animals, never cropped
  square to fill more of the frame — the ends of a dinosaur are the
  thagomizer and the frill, which is the answer to the question the board is
  asking.

  **No emoji anywhere in it, on purpose.** Unicode has 🦖 for a theropod and
  🦕 for a sauropod and nothing at all for a triceratops, so the compact
  glyph Face and Verb use in the checklist would have had to name an animal
  wrongly.

  `tools/make-art.py` builds the cards from `art/`, which holds the source
  paintings the way Anthem keeps its MIDI and is gitignored — 2–4 MB each
  against the 14–30 KB they become — with `art/README.md` recording where to
  fetch each one. The tool keys off the sources *and* the chips and exits
  non-zero naming whichever side is missing, since a card with no source is a
  blank square and a chip with no source is a blank entry in ⚙️. The home
  tile is beta-gated until dino.sawt.info answers.
- **sada and saha each learned a ninth app.** Both carry an allowlist of app
  names and reject anything outside it — live sada answered Dino's very first
  settings post with 422 — so Dino's rounds would be dropped as `unknown app`
  and its 🏟️ refused with `BadApp` until they ship. Both lists, both READMEs
  and both web consoles now say nine.

### Changed
- **Nothing leaves the action bar when a room opens.** ▶️ and ⏹️ are two
  buttons instead of one that swapped its emoji, label and title on
  `roundActive`, and 🧹 no longer vanishes: a control the child may not use
  right now is drawn **disabled**, never removed. In a room ▶️ belongs to the
  host and ⏹️ to nobody — stopping would stop everyone's round — and both sit
  there greyed to say so. `toggleRound` is gone from `useGame`; `startRound`
  and `stopRound` were always underneath it. One control that changed its
  face was also what made the state machine awkward to write: *ready* and
  *round* differed by what a single button meant, and each state now simply
  lists which buttons are live. Two apps keep an absence, and it is the right
  one: **week and map have no 🧹 in any state**, because a week's board order
  *is* the content and a map is not a grid.
- **🧹 works in a room.** It sweeps this child's view of the shared board, the
  same stable partition as the solo one, held beside saha's array rather than
  replacing it and used only while it is still a permutation of it — so a
  fresh deal or a rejoin drops it without an effect having to notice. saha
  already enforces the board order, and this checked rather than assumed it:
  `board` is dealt once server-side, the pool sorted then shuffled, and that
  one array goes to every client verbatim.
- **The courtyard doors are shut during a round.** 🏟️ and 🔢 are disabled
  while `game.roundOn`, so a room can only be opened or entered from *ready* —
  which closes the seam §12 has been carrying: the doors used to show in
  *round*, and 🏟️ did not stop the round it was pressed in, so the solo clock
  kept running under the lobby. The keypad follows by derivation rather than
  an effect — `mode` is `'joining'` only when no round is on — so a round
  starting while the digits are half typed closes the sheet, and ending it
  brings them back.
- **Anthem's cards keep their places in a round.** The board was dealt
  shuffled, so a child who had just learned where Sweden sits found it
  somewhere else when the game started — a test of memory of the screen, not
  recognition of the anthem. The round length still deals a random *hand* and
  the prompts are still asked in a random order; only the layout holds still.
  Anthem alone: Week's order is its content, and the courtyard deals its own.
- **Verb's cards are twice the size**, with Dino's — 280px against the sister
  apps' 140px. At 112px the scissors and the spoon were a few pixels each.
- **The lint ratchet went 24 → 27.** Three more of the accepted
  `react-hooks/set-state-in-effect` warnings, and the same three every
  learning app has — the settings effect, the `?s=` assignment inside it, the
  language fallback. Fixing them only in the new app would have left it
  diverging from its eight siblings for no gain; ARCHITECTURE.md now says the
  number is three per app.

### Fixed
- **🔢 stayed pressed after its sheet was closed.** In a room 🏟️ is lit by
  `open`, so the ✕ un-presses it; outside a room 🔢 was lit by `joining`,
  which the ✕ does not clear, and pressing it again ran `reset()` rather than
  reopening — two presses to get back, and the typed digits thrown away on the
  way. Both halves now read `open`. The two branches were simply written at
  different times.

### Refused, and why
- **Two other Tyrannosaurus were weighed and rejected for the one that ships.**
  A share-alike-free painting by a different hand avoided CC BY-SA entirely,
  and next to the other cards read as coming from a different app; the
  silhouette alone would have made one card an outline among paintings. The
  BY-SA file was taken knowingly instead, and the README says so.
- **A hand-drawn set was made and not shipped.** Three SVGs at a fidelity
  between the first cartoons and the paintings — shaded, correctly
  proportioned, static. They were what was asked for and still not what was
  wanted, and nothing from them is kept.

Deployment notes: **Dino has no Vercel project yet** — one more Project on
this repository, Root Directory `apps/dino`, Install Command
`npm ci --include-workspace-root --workspace=dino`, and the dino.sawt.info
domain; its home tile stays beta-gated until that answers. **sada and saha
carry Dino in their allowlists but had not shipped when this did** — both
must, before Dino's rounds are stored or its 🏟️ opens a room; until then the
app degrades the way every sister app does when a server is away. saha's
floor stays at 0.6.0, so no client needs to move. Dino's `cacheVersion` is 4
after three in-place rebuilds during development, but the app has never
shipped, so nobody has anything to refetch. Carried from earlier versions: whether each renamed
Vercel project's Install Command carries `npm ci --include-workspace-root
--workspace=<app>` is visible only in the dashboard; Face's and Verb's home
tiles stay beta-gated by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table and
`apps/home/README.md`'s Deploying section still say www.sawt.info. Still open:
six apps have no round length now that Dino is one of them, so their 🕹️ tab
is the animals alone — and at ten cards Dino's board is the round every time;
ARCHITECTURE.md §12 is two machines side by side and should be one drawing
covering both with a table of what every control does in every state, drafted
in 0.41.0 and reverted; §12's four solo states are still unnamed in `useGame`;
the item lists still lock for the whole of a room, which saha's `retune` could
now open; Australia's 🎤 is unsettled, Peter Dawson's 1927 being public domain
but three times the length of any vocal here; China carries no words, Tian Han
having died in 1968 — free in China, where the term is life plus fifty, and
not until 2039 where it is life plus seventy; and Andorra has neither 🎼 nor
🥁, its one MIDI fitting at r = 0.38 with the bass outscoring the melody.

## [0.41.0] 2026-09-21

Ten countries join Anthem and the last two leave beta, which takes it from
thirty-one playable countries to forty-three — and from four continents to all
six. South America, Oceania and sub-Saharan Africa had nothing in them before
this release; Peru, Australia, New Zealand and Liberia fix that. It is also the
release where the app learned to say **no**: one country ships without a
recording it could have had, and another without a score it had already
extracted, because neither was good enough.

Needs saha ≥ 0.6.0, unchanged. Production runs 0.6.0.

### Added
- **Ten countries.** Japan, Canada, Australia, Indonesia, Peru, Liberia, India,
  China, New Zealand and Andorra. Six new sound languages came with them —
  `ja`, `id`, `bn`, `zh`, `mi`, `ca` — and the copyright question was answered
  from scratch for each, which is most of the work in any of them.

  Three of the ten turned on a single death year, because one person wrote both
  the words and the music: **Japan**'s is older than the question (a waka from
  around 920), **Indonesia**'s is Supratman, who died in 1938, and **India**'s
  is Tagore, who died in 1941. **Peru** and **Liberia** have the earliest pair
  of dates in the project — Torre Ugarte 1831 and Alcedo 1878, Warner 1880 and
  Luca 1869 — and Liberia's anthem is older than most of the European ones
  already here.
- **South America, Oceania and sub-Saharan Africa**, each with its first
  country. **Peru** took a sweep rather than a guess: Wikipedia carries
  machine-readable notation for anthems across **139 language editions**, and
  searching all of them turns up not one South American country; the way in was
  the 1991 World Atlas MIDI set, which has Peru, Venezuela and Uruguay and none
  of Brazil, Argentina, Chile or Mexico. **Liberia** came out of the same set,
  where most of the nine African anthems in it were dead ends — four composers
  who died between 1975 and 2013, and South Africa's and Nigeria's files are
  the *wrong anthem* now, both countries having changed since.
- **A country may ship without a recording.** `anthem.noInstrument` is the
  first negative flag in the country type, beside the positive `hasVocal` and
  `hasChoral`: the three instrumental renderings share one file, so one flag
  rules out 🎺, 🥁 and 🥁🎺 together, and it is negative because every country
  has a recording and an opt-in would mean saying so on all forty-three.
  `hasType` already drove the board, the flight-mode preloading and the greying
  of a card that cannot answer, so nothing else had to change. Nothing sets it
  today — it was written when India looked like it would ship on its score
  alone — and it is kept for the next country whose only recording is too poor.
- **The first score with triplets.** Every other melody here is built from
  halves and quarters of a beat; China's writes three notes in the time of two,
  which meant teaching the LilyPond reader about tuplets.

### Changed
- **Iran and Palestine leave beta, and the beta list is empty.** Every country
  in the app is now in production, for the first time since the bulk import.
- **Three recordings lost the silence after their last chord** — ps, sy and cz,
  about five seconds each, cut by stream copy so every kept sample is the one
  that was there before, with half a second of decay left after the final note.
  0.38.0 went after dead air at the *head*, where it costs a child guessing
  time; this is the other end, where it costs nothing but was five seconds of
  nothing all the same. **`cacheVersion` moves to 5**, and Syria and Czechia
  are the reason: Palestine was beta and nobody held its file.
- **The country's own musicians, where they have a recording.** Canada's is the
  National Band of the Naval Reserve, Indonesia's the Gita Bahana Nusantara
  orchestra from the state's own site, and Andorra's the official band — in
  place of the US Navy Band tape the rest of the app uses. India went the other
  way and is the reason the rule is a preference rather than a principle: its
  Armed Forces Orchestra recording is duller than the Navy's, measurably so,
  its spectrum gone by 2.6 kHz where the Navy tape reaches 3.4.
- **`fetch-lyrics.py` learned four more page shapes**, each from the country
  that needed it: leading colons that indent a line (Indonesia), a `section`
  named at any heading level (Peru), and a template wrapper that opens on one
  line and closes on another (New Zealand) — where a capital `Lang` was
  slipping past the prefix rule and the unclosed-template rule was then cutting
  the whole first line away, losing *E Ihowā Atua,* silently. After every
  change, every configured country was re-fetched and every existing file came
  back byte-identical.

### Fixed
- Anthem's rendering list described itself wrongly: the comment above it said
  🎤 and 🎼 were beta, where the flags say 🎤 and 👥 and 🎼 left beta long ago.
  The counts beside it drifted twice more as countries arrived and are now
  right.
- India's export could not be named for its code. `in` is a reserved word in
  JavaScript, so `src/countries/in.ts` exports `india` — the one country in the
  app where the two differ, and the file says why.

### Refused, and why
Two decisions worth recording as decisions rather than as absences.

- **Andorra ships with no 🎼**, though a public-domain MIDI exists and agrees
  with the recording on the key. The fit is **r = 0.38** where China's is 0.60
  and Liberia's 0.55; only two of nine held notes measure the key from their
  fundamentals; and the MIDI's *bass* tracks score higher against the recording
  than its melody track does, which is what happens when the match is being
  made on harmony rather than on the tune. Every track was tried. Better a
  country with one rendering than a score that is probably wrong.
- **India's two recordings were both weighed and one rejected outright**, and
  the ear overruled the rule about a country's own musicians. `midi/README.md`
  gains a "not yet sourced" entry for Andorra saying what was tried and what
  would settle it.

Deployment notes: nothing to configure, but **`cacheVersion` moves to 5** —
Syria's and Czechia's recordings changed under unchanged urls, so a returning
child must fetch those two again. Everything else new is a new url: ten
countries' recordings, one choral file and twelve lyrics files. Anthem gains
**one** committed MIDI under `midi/` — Australia's, which is public domain and
is source material the app never loads — while the four World Atlas files it
also used (Peru, Liberia, India, New Zealand) stay gitignored as the fifteen
before them do, with only the notes transcribed from them shipping. Carried from earlier versions: whether
each renamed Vercel project's Install Command carries `npm ci
--include-workspace-root --workspace=<app>` is visible only in the dashboard;
Face's and Verb's home tiles stay beta-gated by choice; and the apex became
canonical in 0.36.1, but `apps/home/index.html`'s canonical link and og:url,
README.md's apps table and `apps/home/README.md`'s Deploying section still say
www.sawt.info. Still open: five apps have no round length, so their 🕹️ tab is
the animals alone; the four solo states ARCHITECTURE.md §12 describes are still
unnamed in `useGame`, and §12 says nothing about hosting or joining a room;
the item lists still lock for the whole of a room, which saha's `retune` could
now open; Australia's 🎤 is unsettled, Peter Dawson's 1927 being public domain
but three times the length of any vocal here; and China carries no words, Tian
Han having died in 1968 — free in China, where the term is life plus fifty, and
not until 2039 where it is life plus seventy.

## [0.40.0] 2026-09-15

Four countries leave beta in Anthem, which is more than any release has taken
before, and the app now teaches thirty-one anthems. Two of the four went live
*without* a 🎼 score, which is the first time that was a decision rather than
unfinished work. ⚙️'s third tab also stops calling itself a stadium.

Needs saha ≥ 0.6.0, unchanged. Production runs 0.6.0.

### Added
- **Poland.** Mazurek Dąbrowskiego, and the easiest melody this project has
  ever had: nine Wikipedia editions carry the same LilyPond block, the
  notation is text rather than an engraving, and the tune is an anonymous
  18th-century mazurka — nothing to weigh, nothing to leave behind. F major,
  3/4, 24 bars, the verse once and the refrain twice, which is exactly what
  the recording plays. Tempo 116, the score's own marking, against the band's
  107. Words are Wybicki's first stanza and the refrain; he died in 1822.

  **The recording was replaced rather than trimmed.** The one that arrived in
  bulk opened on 2.75 s of tape noise that 0.38.0's trim pass had spared,
  because that pass measured each file against its own loudest moment and
  Poland's hiss sat only 22 dB below its peak — so the threshold fell below
  the noise. The US Navy Band performance from Commons took its place: into
  the verse at 0.1 s, a floor 7 dB quieter, and the melody in the octave the
  score is written in. The four other files that pass spared were re-checked
  against their own tails, and Iran, Ukraine, Sweden and Portugal all
  genuinely open on quiet music, 3 to 4 dB under what follows rather than 21.
  One missed file, not a bad rule.
- **Ukraine.** Ще не вмерла України, where six of the seven steps answered
  themselves. Commons has a US Navy Band recording and it is the file the app
  already had, matching to three hundredths of a second — so Poland was the
  exception rather than the rule. No intro and no dead air. The melody is a
  **CC0 MIDI** by Peter Gerloff, the same hand as the Vatican's, which makes
  it the second source here that could simply be committed; its trumpet line
  is the tune alone, 130 notes with no overlap anywhere. Written in E minor
  against the band's G minor, so three semitones up — the MIDI comes to rest
  on E and the recording on G. Tempo 104, the band's own pace, so 🎼 and 🎺
  run together for once. Words are the 2003 text: Chubynsky's first stanza
  with one grammatical ending changed by the law that adopted it, and the
  two-line refrain.
- **Portugal**, and **Norway**, both without a 🎼 score — and that is the
  point. For Portugal, none of the seventy-one Wikipedia editions carries
  notation, Commons has only the 1957 official sheet (handwritten, scanned
  450 pixels wide) and Keil's 1890 first edition (also handwritten), and a
  pitch track of a band playing in four parts returns harmony rather than a
  melody. Norway is worse: the one Commons file that looks like a score is
  the coat of arms with a four-part choir setting printed behind it, most of
  it under the shield. Transcribing either would have meant inventing notes.

  Albania, Iraq and Italy have been live on those terms since before anyone
  wrote it down — `score` is optional and 🎼 simply does not offer a country
  it has no notes for — so these two are the fourth and fifth, and the first
  to get there by a decision.

  Portugal's recording is swapped for the US Navy Band performance, which the
  app did not already have. Its 🥁 intro is 8.6 s: Keil's march opens
  instrumentally and the voice waits four bars, and the band does not stop
  cleanly — it falls away at 8.5, returns for an instant near 8.7, falls
  again, and settles only around 9.4. Chosen by ear from five candidates
  across that second. Norway's recording needed no swap, and has **no intro**
  at all: its clean gap at 11 s is the first of six, at 11.0, 22.8, 29.3,
  34.6, 41.9 and 47.0, spread right through the piece. Six gaps is a piece
  with strains, not a fanfare, which is the trap `silencedetect` sets.

  Two countries remain beta, Iran and Palestine, and both are held up by the
  same thing: words still in copyright.

### Changed
- **⚙️'s third tab is 🕹️, not 🏟️.** The arena was wrong from the day the tabs
  were written: 🏟️ is the courtyard — the door on the bar, the room sheet,
  the animal you wear in it — and putting it on a tab that is mostly about
  how long a round is said "multiplayer" where it meant "the game". 🕹️ is
  what the game-mode toggle already wears, so the tab points at the thing it
  configures. All eight panels; the courtyard keeps its arena everywhere else.

### Fixed
- `fetch-lyrics.py` now tells a footnote from a wrapper. A verse line can be
  *wrapped* in a template whose content is the verse, and can carry a *note*
  whose content is not verse at all — Bjørnson's first stanza ends with an
  `{{efn}}` that itself wraps a `{{lang}}`, and unwrapping the inner one
  first left the outer one's braces orphaned and took four words of verse
  with them. Notes and citations are discarded innermost first, wrappers
  unwrapped after, `<ref>` tags handled before either, and a note left open
  still takes the rest of the line, which is what the Vatican's Latin needs.
  Every configured country was re-run against it; only Norway's file is new.
  The tool also learnt that a country may have **two** sets of words keyed
  `code:lang`, which the Vatican needed, and it now reaches four more pages.

Deployment notes: nothing to configure. Poland's and Portugal's recordings
were replaced and Poland's, Ukraine's, Portugal's and Norway's lyrics are new
static files, but **`cacheVersion` does not move**: all four were beta, beta
countries never reach a production build, and so nobody was holding any of
those files. Anthem gains one committed MIDI under `midi/`, which is source
material the app never loads. Carried from earlier versions: whether each
renamed Vercel project's Install Command carries `npm ci
--include-workspace-root --workspace=<app>` is visible only in the dashboard;
Face's and Verb's home tiles stay beta-gated by choice; and the apex became
canonical in 0.36.1, but `apps/home/index.html`'s canonical link and og:url,
README.md's apps table and `apps/home/README.md`'s Deploying section still say
www.sawt.info. Still open: five apps have no round length, so their 🕹️ tab is
the animals alone; the four solo states §12 describes are still unnamed in
`useGame`; and the item lists still lock for the whole of a room, which
saha's `retune` could now open.

## [0.39.0] 2026-09-14

One change, and it is the one §12 was written to make possible: a child may
change their sound language between rounds in a courtyard, the way they
always could alone.

Needs **saha ≥ 0.6.0** — the floor moves for the first time since 0.33.0, so
saha ships first. Against an older server the courtyard is simply absent,
the same as when saha is down.

### Changed
- **The sound language opens between rounds in a room.** Alone, the rule has
  been "not during a round" since 0.37.0; in a room it was still "never", and
  the reason was the wire rather than the design. saha learnt a client's pool
  once, at the door, so a stale pool would have dealt cards that child can no
  longer hear — which is exactly what §12 recorded when it named *lobby* and
  *finished* as where this could open.

  saha 0.6.0 carries it. `retune { codes, sound }` replaces one client's pool
  and declared sound; anyone may send it, since it says what that client can
  hear rather than what the room should do; and the server refuses it once a
  round is on, like `start` and `enforce`, because the pools a round was
  dealt from are the pools it keeps. The client sends it when this child's
  sound moves while a room is open, seeded at `create` and `join` so arriving
  never re-sends what was just declared.

  `useRace` gained `roundOn` — being dealt, or being played — the twin of
  `useGame`'s, and all nine sound controls gate on it instead of on `race.on`.
  So both machines are finally one sentence: shut while a round is being
  dealt or played, open between them. The 🔒 hold was already offered when a
  round ends and is unchanged; a host who retunes while holding the room
  takes the room's sound with them, which every other screen is naming.

  Two consequences worth stating rather than discovering. A child switching
  to a language with fewer recordings narrows what the next round can ask,
  because the board is the intersection of everyone's pools — that is the
  honest arithmetic and not a fault. And under a hold this still matters,
  even though everyone hears the host: the pool is still shaping the deal,
  and the child's own choice takes over the moment the hold lifts.

Deployment notes: **saha 0.6.0 must be deployed before this**, because
`MIN_SAHA_VERSION` moves to 0.6.0 and a client refuses a server below its
floor. Nothing else to configure; no sound file moved, so no `cacheVersion`
changes. Carried from earlier versions: whether each renamed Vercel project's
Install Command carries `npm ci --include-workspace-root --workspace=<app>`
is visible only in the dashboard; Face's and Verb's home tiles stay
beta-gated by choice; and the apex became canonical in 0.36.1, but
`apps/home/index.html`'s canonical link and og:url, README.md's apps table
and `apps/home/README.md`'s Deploying section still say www.sawt.info. Still
open: five apps have no round length, so their 🏟️ tab is the animals alone;
the four solo states §12 describes are still unnamed in `useGame`; and six
countries remain beta in Anthem (ir no pl ps pt ua).

## [0.38.0] 2026-09-14

⚙️ became three tabs in all eight apps that have one, and twelve anthem
recordings stopped making a child wait through silence before they could
guess. One is the biggest change to the panel since it was written; the other
is a second and a half nobody had measured.

Needs saha ≥ 0.4.0, unchanged. Production runs 0.5.0.

### Changed
- **⚙️ is three tabs now, in every app that has one.** One column had grown
  past what anyone reads down, and the question a child or a parent arrives
  with is almost always one of three. 👁️ **what you see**: the theme, the
  interface language, the order things are shown in, and which of them are on
  the board. 👂 **what you hear**: which languages speak, and ✈️ with the cache
  count and 🗑️, since those are sound files. 🏟️ **the game**: how long a round
  is, and which animal you are in a courtyard. The chosen tab is underlined
  rather than filled, so it reads as a place you are rather than a button you
  pressed, and the panel reopens on the tab you left.

  Two settings had to be argued rather than sorted, and both were settled by
  what they *change* rather than what they are about. Map's 🗺️ zoom decides
  what is on screen, so 👁️; its 🎯 scope decides whether a country outside the
  round counts against you when tapped, so 🏟️. Week's first-day dropdown went
  to 👁️ on the same test, and Anthem's 🏳️/🔤 with it.

  The tabs are not evenly full, and that is the honest shape of these apps
  rather than a gap to fill: Anthem's 👂 holds ✈️ alone, because the rendering
  you hear is chosen in the app bar; Colour, Week, Face, Verb and Number have
  no round length, so their 🏟️ is the animals alone. Only Flag and Map have
  both halves of a game tab.

  Two smaller things came with it. The 👁️ that used to sit beside the
  interface-language dropdown is gone, since the tab it lives under is the 👁️
  now. And 🔗 is a footnote rather than a row of its own: a small button at
  the left of the version line.
- **The animal picker shows all twelve at once.** `AvatarSetting` gained a
  `grid` layout — the flag grid's shape, no dropdown to open before a child
  can see what they may be — and every panel uses it, now that a tab has the
  room. The dropdown it replaces was only two versions old, and was the right
  answer for a column that had no room to spare.

### Fixed
- **Twelve anthem recordings lost the dead air at their head.** Germany's
  opened on a second and a half of room tone, quiet enough to read as silence
  and loud enough that a plain silence detector walks straight past it — so a
  child waiting to guess heard nothing at all, and the clock ran anyway. Every
  recording was measured against its own loudest moment: the anthem starts
  where a fiftieth of a second first rises within 30 dB of the peak, and the
  cut stops 0.08 s short of that so no attack is clipped. That test matters as
  much for what it spares as for what it catches — Iran, Poland, Ukraine and
  Sweden all open on something genuinely quiet, and a blunter measure called
  Iran thirteen seconds late. Trimmed: de 1.57, ps 1.42, be 0.77, it 0.77,
  cz 0.72, tr 0.52, nl 0.42, sy 0.42, tn 0.42, pt 0.37, va 0.37, lu 0.27
  seconds, each by stream copy so nothing was re-encoded. The United Kingdom,
  whose 2.37 s sits inside an 11.8 s 🥁 intro, and Egypt at 0.17 s were left
  as they were. Belgium's, Italy's and Turkey's intro points are seconds into
  the file, so each moved by its own cut — 4.4→3.63, 24.5→23.73, 5.33→4.81 —
  checked by correlating the envelope either side of the boundary rather than
  by trusting the arithmetic, since getting it wrong would have put the intro
  inside the tune.
- Verb's ⇵ group called itself "Sort faces" in all eight interface languages,
  copied from Face when the app was and never read since. It says verbs now.

Deployment notes: `cacheVersion` moves to **4** in Anthem alone, because
twelve of its recordings changed under urls that did not. Everyone who has
Anthem's sounds re-downloads them once, online, the next time they open the
app; no other app's sounds moved. Carried from earlier versions: whether each
renamed Vercel project's Install Command carries `npm ci
--include-workspace-root --workspace=<app>` is visible only in the dashboard;
Face's and Verb's home tiles stay beta-gated by choice; and the apex became
canonical in 0.36.1, but `apps/home/index.html`'s canonical link and og:url,
README.md's apps table and `apps/home/README.md`'s Deploying section still say
www.sawt.info. Still waiting on saha: a child cannot change their sound
language inside a room, because the server learns their codes once at the
door, and opening the lobby needs a message the wire does not have.

## [0.37.0] 2026-09-13

Two more countries leave beta in Anthem, ⚙️ learns to say what it is offering,
and the rule for what a child may change mid-game moves from "not in game
mode" to "not during a round" — which is what it always meant.

Needs saha ≥ 0.4.0, unchanged. Production runs 0.5.0.

### Added
- **Tunisia is out of beta in Anthem** — حماة الحمى, Humat al-Hima, the seven
  steps in order. No intro: the US Navy Band is into the chorus at 0.46 s and
  the 52-second recording has no gap anywhere in it. No Wikipedia in 42
  languages carries a score and Commons has none, so the 🎼 melody is
  transcribed from 8notes' voice line — a copyrighted engraving in G that
  stays local like Syria's and Egypt's, only the notes shipping — and moved
  up a semitone to the recording's A♭ major, measured from fundamentals. The
  form is the one the band plays: chorus, Echebbi's stanza, chorus, six
  strains of 2/4 and 80 beats, checked strain by strain against a pitch track
  of the recording. Tempo 100, the MIDI's own marking, where the engraved
  sheet says 104 and the band runs at 99 and slows for the final hold. Words
  are the main section as sung in schools and stadiums — the chorus,
  Echebbi's four lines, the chorus — twelve lines from the English article's
  Arabic block, both poets dead before 1938; the lyrics tool learnt to drop
  the 𝄆 𝄇 repeat signs it met there. The one sung recording on Commons is a
  2019 ministry video under CC BY, so 🎤 and 👥 gain nothing.
- **Vatican City is out of beta in Anthem** — Inno e Marcia Pontificale, the
  seven steps in order. No intro: Gounod's march opens on the tune at 0.44 s,
  and the eight breaks in the recording all fall between strains. The melody
  source is the first here that could simply be **committed**: a CC0 MIDI on
  Commons sequenced by Peter Gerloff, of a march whose composer died in 1893,
  where every other score in this project was read from an engraving that had
  to stay local. It is in D and the US Navy Band plays in F, so the notes are
  three semitones up, measured from fundamentals; the tune moves between two
  of the MIDI's tracks, horn except bars 25–32, and the score merges them.
  All 72 bars, 287 beats, at the MIDI's own marking of 100 — which makes it
  2:52, twice the longest score the app had and three times the median,
  because the march is simply that long. **Both official texts ship**,
  Italian and Latin, the first country here to sing in two languages of its
  own; `fetch-lyrics.py` learnt to key an entry `code:lang` and to unwrap the
  `{{lang}}` and `{{small}}` templates the article sets its verse in.

  Six countries remain beta: ir no pl ps pt ua.
- **Map's settings gained the animal picker** the other seven courtyard apps
  already had. `AvatarSetting` sits in every SettingsPanel but Map's, which
  was built in its own second attempt and never picked it up — so a child
  could race on the map only as whichever animal the palette dealt them,
  with no ⚙️ to change it. The same component now, in the same place, and
  "My animal" in Map's eight UI languages.
- **ARCHITECTURE.md gained §12, "The state machine".** The solo game's states
  and the courtyard's seven phases as two diagrams, with the buttons and
  messages on the edges; a table of how each solo state is read off today,
  because no variable holds it; and what sada does and does not hear — one
  edge only, and never a round dealt and abandoned. Written before the code
  it describes gets its names, and the code changed to match it twice in this
  release already.

### Changed
- **The settings that shape a round are open between rounds.** The languages,
  the items and the round length used to lock for the whole of game mode —
  from 🕹️ until 🕹️ again — while the 🔊 dropdown beside them already followed
  the round. Now they all follow the round: shut while one is being dealt or
  running, open before the first and after each. `useGame` names the fact as
  `roundOn`, and all eight apps read that one line, where before seven read
  `gameOn` and Colour had lost the room from its condition altogether. A room
  still locks everything while it is open, because saha learns a child's
  codes once, at the door; opening the lobby needs a message the wire lacks.
  The interface language, the theme and flight mode were never locked and
  still are not: they shape the screen, not the round.
- **§12's solo machine has four states, not five.** `ended` folded into
  `ready`: every edge out of the two was the same, and what told them apart —
  the score, the frozen clock and the marks still on the board — is a result,
  data about the last round rather than a state. The section now names the
  result and "how the round ended" as facts riding beside the state, and
  reads the rule across to the room: the sound language is open in *ready*
  alone but shut in every room phase, and lobby and finished are where it
  could open once the wire carries the change.
- **Anthem's country list is a checklist of flags and names**, the one Map has
  had since it was written. It was a grid of flags alone, which asked a child
  to know every flag before choosing what to play, and left a reader of names
  nothing to match the board against. Now each row carries its flag, its name
  in the interface language, and a checkbox — and the list is sorted by that
  name in that language, so Österreich sits under Ö for a German reader and
  Austria under A for an English one. The board's order is still the ⇵
  setting's business; this list is for finding a country. The flag grid's
  markup and its five CSS rules went with it.

### Fixed
- **The animal dropdown in ⚙️ is drawn by the page, so its list is in the
  avatars font too.** Giving the `<select>` the font reached only the closed
  control: the open list is the platform's on Safari, on iOS and Android, and
  on Chrome for the Mac, so the twelve animals came out in the OS's emoji set
  exactly where a child picks between them. The control keeps the dropdown's
  look and opens a six-by-two grid under it, the way the region menu hangs
  under its button; a tap elsewhere or Escape closes it, and the arrows walk
  it.
- **The Vatican recording lost the fifteen seconds of silence** that trailed
  the last chord, which 🎺 played through to the end. Found while measuring
  the march, and the reason `cacheVersion` moves to 3.

Deployment notes: `cacheVersion` moves to **3** in Anthem alone — the Vatican
recording was trimmed under a url that did not change, so everyone who had
Anthem's sounds re-downloads them once, online, the next time they open the
app. No other app's sounds moved. Anthem gains two lyrics files and a
committed MIDI under `midi/`, which is source material the app never loads.
Carried from earlier versions: whether each renamed Vercel project's Install
Command carries `npm ci --include-workspace-root --workspace=<app>` is visible
only in the dashboard; Face's and Verb's home tiles stay beta-gated by choice;
and the apex became canonical in 0.36.1, but `apps/home/index.html`'s
canonical link and og:url, README.md's apps table and `apps/home/README.md`'s
Deploying section still say www.sawt.info.

## [0.36.1] 2026-09-09

One fix, shipped the same day it was found: the landing page at sawt.info had
stopped loading.

### Fixed
- **sawt.info was caught in a redirect loop.** The home project's
  `vercel.json` had sent the apex to `www.sawt.info` since the landing page
  was added, and on 2026-09-09 the Vercel dashboard was set to send `www`
  back to the apex — each host 308ing to the other until the browser gave up.
  The apex is canonical from now on: `vercel.json` sends `www` to `sawt.info`,
  which agrees with the dashboard, and the loop is closed.

Deployment notes: the dashboard change is already made; the file change is
what this release deploys. `index.html`'s canonical link and `og:url`, and
the two READMEs, still name `www` and are left for the next version.

## [0.36.0] 2026-09-08

The courtyard's door became two buttons, the Netherlands left beta in Anthem,
and the game's states are drawn for the first time. Small on the wire —
nothing about saha changed — and mostly about what a child is asked: one
fewer screen on the way into a room, and a written answer to what the app
itself is doing between 🕹️ and the trophy.

Needs saha ≥ 0.4.0, unchanged. Production runs 0.5.0.

### Added
- **The Netherlands is out of beta in Anthem** — Het Wilhelmus, the seven
  steps in order. No intro: the US Navy Band recording is into the tune at
  0.5 s, and its three internal gaps are the seams between the stanza's four
  phrases, whose lengths match the notation's beat counts phrase for phrase
  (14 · 14 · 16 · 16). The 🎼 score comes from text notation rather than a
  MIDI — nl.wikipedia's three LilyPond fragments, assembled A A B C into 60
  beats — transposed from the written G down to the recording's F, measured
  from fundamentals; tempo 60, the pace of the first three phrases before
  the band's closing ritardando. Words are the first stanza in the 1932
  spelling, public domain since the 1570s whoever wrote them. Three
  public-domain sung recordings were found on Commons (Dons 1920, the 1899
  first recording, a 2009 choir) and none shipped — so 🎤 and 👥 stay one
  country short of leaving beta. Eight countries remain beta: ir no pl ps pt
  tn ua va.
- **ARCHITECTURE.md gained §12, "The state machine".** The solo game's five
  states — learn, ready, preparing, round, ended — and the courtyard's seven
  phases, as two diagrams with the buttons and messages on the edges. Beside
  them, a table of how each solo state is read off today, because no variable
  holds it: `ready` is told from `ended` by "nothing played yet", which is a
  fact about the round rather than a name for the state. And what sada does
  and does not hear — one edge only, into `ended`, and never a round dealt
  and abandoned. It also records the seam the drawing made visible: the
  doors show during a solo round, and 🏟️ does not stop the round it was
  pressed in, so the solo clock keeps running under the lobby. Groundwork
  for the next version, which names the states in the hook and posts the
  edges by name.

### Changed
- **The courtyard's door is two buttons now, not a screen.** 🏟️ used to open
  a sheet that asked "open one, or join one?" before anything happened; the
  question is answered by which button you press. 🏟️ opens a room on the
  spot and 🔢 brings the six-digit keypad. Once in, both give way to 🚪 to
  leave and 🏟️ to bring the room's own sheet back — the digits, 🔗, the QR
  code, the hold switch and who is here. That sheet shows itself when a room
  is opened or joined and again when a round ends, while the ✕ remembers
  which stage was closed, so a room that moves on reopens it. The in-sheet
  🚪 went, since the door is on the bar, and the ↩️ went with the screen it
  stepped back to. The host's ▶️ also sits in the round actions now, where
  the solo ▶️ sits, so starting a round is one gesture alone or together;
  the sheet keeps its own ▶️ beside the digits.
- **The room's cluster takes over the moment a child is in.** The lobby was
  still showing the *solo* actions underneath the room — its 🧹 and its ▶️,
  which would have started a solo round under everybody's feet. The room's
  score, roster and actions now replace them from `connecting` on, not from
  the first deal.

### Fixed
- **Leaving a room no longer brings the join sheet back with the link's
  digits in it.** The solo and the room action clusters had been two
  conditional siblings, which React remounts when one gives way to the other,
  so 🚪 handed the courtyard fresh state — and a child who had arrived by an
  invite link found the keypad open again, pre-filled with the room they had
  just left. One cluster now, whichever round is on, with the courtyard
  inside it keeping its state. Checked with a host and a link-arriving guest:
  🚪 lands on 🏟️ 🔢, no sheet, no digits, game mode still on.

Deployment notes: nothing to configure. No sound file, atlas or font changed,
so no cacheVersion moves; the Netherlands adds `lyrics/nl/nl.txt` to Anthem's
static files, and its score is text in the bundle. The saha floor stays at
0.4.0. Carried from earlier versions: whether each renamed Vercel project's
Install Command carries `npm ci --include-workspace-root --workspace=<app>` is
visible only in the dashboard, and Face's and Verb's home tiles stay
beta-gated by choice, though both subdomains answer.

## [0.35.0] 2026-09-06

Map joined the courtyard on the second attempt, and the courtyard itself
became something a child can read. A won country is filled with the colour of
whoever took it; the scoreboard wears each child's colour over their animal
and writes their wrong taps beside their score; a country nobody found goes
amber rather than green; and the animals are a webfont, so a fox is the same
fox on every phone, tablet and laptop. Underneath, two things a shared room
has to be trusted with: a client that refuses a saha on another major, and a
join screen that knows who is already in the room — and no longer hangs when
the room says no.

Needs saha ≥ 0.4.0, unchanged. Production runs 0.5.0, which asked nothing of a
client.

### Added
- **Map has a courtyard — the second attempt.** The first (0.33.0) was built
  and taken back out with three faults, and this one is built around them.
  The prompt keeps **the name and the flag**, exactly as a solo round does —
  a decision this time rather than a copy. It is the question this app asks
  and the other seven never had to: what is a prompt when the board is a
  world you can already read? Writing the name does hand something over,
  since whoever knows where Uruguay is need not wait to hear the word.
  Against that, this app teaches country *names*: a race that only ever
  speaks them teaches the sound alone, and a flag with nothing beside it
  reads as a display that failed. Tried both ways round; the name is written,
  and in a held room it is written in the language being *heard*, because a
  race heard in Arabic whose display read "Sverige" would hand every answer
  to whoever can read. The near-miss zoom **stays** in a room — taking it
  away read as the map having got worse rather than fairer, and it was never
  one-sided, since both children get the same rule at their own zoom — and it
  decides *before* the tap is sent, which the first attempt never reached:
  saha locks a player for two seconds on a wrong tap, so a miss the app
  forgave but the server heard would be forgiveness in name only. One
  `forgive` function serves both rounds, so they cannot drift apart. And 🏟️
  is the right size, because `.race-toggle` joined the toolbar rule that
  sizes 🕹️ and 🔊 — the line that was missed last time.
- **A room's board is the round, and a won country wears its winner.** The
  rest of the world sits out grey, which is what makes a race over two
  hundred countries an evening's game rather than an atlas; it is the same
  twenty for everybody, and it lets zoom-to-fit frame the hand without giving
  anything away. A country goes to whoever took it — the fox's orange, the
  frog's green — so a finished map reads as a record of who reached which
  corner of the world, and a tiny country's marker dot takes the colour as
  well as its land. One the room gave up on belongs to nobody and goes
  **amber**, as a give-up does alone: it used to come back green, because
  everything settled arrived through one `done` list. Whether anybody found
  it is the difference, and `wonByIndex` knows. The panda is cyan now rather
  than slate — slate was L\* 34, the exact lightness of a country sitting
  out, so a panda's country read as disabled; cyan is the lightest fill on
  the map, 41 ΔE from its nearest neighbour, the rabbit's teal. The lion's
  yellow was checked against the amber and left alone: 44 ΔE apart in the
  dark theme.
- **The scoreboard says whose colour is whose, and shows its own tiebreak.**
  In Map each child's colour sits as a small dot over their animal's head —
  optional in `RaceScore`, on in Map alone, because Map is the app where that
  colour is on the board. Everywhere, the wrong taps are written beside the
  score, small and raised and only when there are any — 10 10 10 10⁻¹ 10⁻² —
  because five children on ten cards each and three trophies is a puzzle
  from the outside: the trophy goes to the best `(score, mistakes)` pair,
  ties on cards are settled by wrong taps, and everybody still level shares
  it. Nought is written as nothing, so the ordinary chip stays a face and a
  number.
- **The avatars are a webfont**, `avatars.woff2` from the visual-design repo
  — the arrangement flags.woff2 has had since 0.26.0, for the same reason.
  Sixteen glyphs, one codepoint each and no ligature, scoped to the avatar
  spots alone (`.avatar-glyph`) so nothing else changes typeface: the score
  chip, the room's roster, the join keypad's picker, the open and go-in
  buttons, and the winner's animal on a settled card. All eight apps with a
  courtyard carry it. The one place it cannot reach is the animal in ⚙️'s
  dropdown, where `<option>` text is drawn by the platform, not the page.

### Changed
- **The courtyard refuses a saha whose major differs, however far ahead it
  is.** `atLeast` became `compatible`, and the rule is two: at least
  `MIN_SAHA_VERSION`, *and* the same major. A major is the number that
  changes when the wire does, so 1.0.0 is not "newer than 0.4.0" from a
  client's point of view — it is a server this build has never spoken to,
  and the failure of guessing otherwise is the ugly one: a join that connects
  and then goes wrong halfway through a round, rather than a 🏟️ that never
  appears. It costs a deploy order — bump the floor here, then release saha
  — and buys the guarantee that every socket the courtyard opens is one both
  ends understand. The floor itself stays at 0.4.0: saha 0.5.0 only removed
  `GET /v1/palettes`, and dropping a call this build no longer makes is not
  a requirement. The release list beside the constant records 0.5.0 as the
  one that moved nothing, so the next reader need not work out why the
  number sits behind the server.

### Fixed
- **Two children who both want the frog no longer leave one of them knocking
  for ever.** Two faults, one scene: a host arrives as the panda, two more
  children arrive as the panda too and are both shown the picker, the first
  picks the frog — and the second's picker still offers it, because the list
  of worn animals was fetched once, when the six digits went in. They tap it,
  saha refuses (`avatarTaken`) and keeps the socket open as nobody's, and the
  app sat on "Knocking…" with nothing to press, because nothing ever moved
  the phase on from `connecting`. Now a refusal at the door closes the socket
  and steps back to the join screen with the reason under it and the picker
  in front, digits kept; and the join screen re-asks the room every four
  seconds for as long as it is up, and at once after a refusal, so the frog
  greys out on the second child's screen within a breath of the first taking
  it. Four seconds because the probe is rate-limited per address at 60 a
  minute and a household shares one address: three children at 4 s are 45, at
  3 s they would be 60 and the fourth would be told the room does not exist.
  Reproduced with three tabs before the fix and after it — the third child
  tapped the frog while their screen still offered it, and landed back on the
  picker with the frog greyed rather than on "Knocking…".
- **A round nobody scored in crowns nobody** — which saha has always done,
  `winners()` returning none for a zero, and which this release checked end
  to end rather than read: three targets given up, chip 0, no 🏆, the panel
  saying "Round over" rather than "You won!". The client had two spellings
  of nobody though — `null` from a snapshot, `[]` from `roundEnded` — and
  now has one.
- TODO.md lost a roadmap item that was finished: Map's eight beta islands went
  live across 0.28–0.30, and the multi-dot `MARKERS` support the entry asked
  for was answered by additive dots instead.

Deployment notes: nothing to configure. No sound file or atlas changed, so no
cacheVersion moves; `avatars.woff2` is a new static file in eight apps, served
like flags.woff2, and the saha floor stays where 0.33.0 put it. Two of the
carried pendings closed during this version: number.sawt.info answers now —
it was the last of the three renamed apps without a certificate, so its old
plural redirected into a dead end — and Verb's Vercel project exists, since
verb.sawt.info answers too. Whether each renamed project's Install Command
carries the workspace override is visible only in the Vercel dashboard. Face's
and Verb's home tiles stay beta-gated by choice, though both subdomains
answer.

## [0.34.0] 2026-09-06

Four doors, and a map of the building. Every way into and out of the courtyard
had something wrong with it: a `?room=` link left the child outside game mode
with 🏟️ borrowed into the toolbar, the sheet could only be closed by the button
that opened it, ⌫ did nothing while the six digits were being typed, and 🚪
Leave dropped you back on "open one or join one" the moment you said you were
done. None of it changed what a race *is*; all of it decided whether a child
could get into one.

Beside them, the repo learned to explain itself: `ARCHITECTURE.md` is the
general documentation the family never had — what an app is made of, what the
shared packages do, and how to add an item, a language or a whole app — with
Colour as the worked example throughout.

Needs saha ≥ 0.4.0 — unchanged, because nothing here asks the server for
anything new.

### Fixed
- **An invite link opens the app in game mode.** A `?room=` link used to leave
  the child outside it, with 🏟️ borrowed into the toolbar as a door of its own
  — which put the courtyard somewhere it never is for anybody else. The link
  now presses 🕹️ for them, so 🏟️ sits at the head of the round buttons exactly
  as it does for the child who opened the room. `useGame` gained
  `enterOnMount` for it, and it waits for `canPlay` rather than firing on the
  first render: the settings that decide what is visible arrive from
  localStorage an effect later, and entering before them would deal a board
  from the defaults. One edge goes with it — a link opened with everything
  hidden in ⚙️ now shows no 🏟️ at all, where before it showed one that could
  not have joined anything (an empty pool is refused).
- **The 🏟️ sheet has a way out that is not the button you came in by.** ✕
  closes it, Esc closes it, and the six-digit screen also carries ↩️ back to
  the two choices. Two buttons rather than one because they are two
  intentions: a child who typed a wrong digit wants the step back, and one who
  opened the sheet by accident wants it gone — and neither should have to work
  out that 🏟️ is a toggle.
- **⌫ works while the six digits are being typed.** The cause was focus, not
  the field: tapping a keypad button moves focus *to that button*, so the ⌫
  key on a real keyboard went to a digit and did nothing at all. Focus now
  returns to the field after every tap, and the sheet answers ⌫ itself for the
  moments focus is somewhere else. The caret is also put after the last digit
  whenever the value arrives from outside the field — a keypad tap, or a link
  that filled it in — which is belt-and-braces on Chrome, where a bare focus
  already lands there, and the fix on browsers where it does not.
- **🚪 Leave returns to the game that was already there.** It used to fall
  back to "open one or join one", which reads as being asked to start again
  the moment you said you were done. The sheet closes instead, game mode stays
  on, and 🏟️ is still in its place for a change of mind.

### Added
- **`ARCHITECTURE.md` — how a sawt app is built.** The README says what the
  apps are and how they deploy; nothing said what one is made of. Fifteen
  sections, Colour throughout: the three modes and the four app-bar segments,
  an app file by file (and why `useAudio`, `settingsStore` and `SettingsPanel`
  stay per-app while the round does not), the item shape and why a code is
  lowercase-digits-hyphens, the sound paths and what `cacheVersion` is for,
  the seven shared packages, settings and the deep-link parameters, the two
  independent languages, beta gating, the `useGame` and `useRace` contracts,
  the courtyard's rules (a room is held to the host's *own* sound; ids are
  read back through the app's own list; a wrong tap locks the player, not the
  card), sada, the three repos, four checklists for adding things, and the
  gates CI runs. The README gained the link and a corrected package table —
  `@sawt/world` was missing from it, and `@sawt/game` was still described as
  just `useGame`.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. Nothing
new to configure for this release: no sound file changed, so no cacheVersion
raise, and the saha floor is where 0.33.0 left it.

## [0.33.0] 2026-09-06

**Your animal stopped being a question asked at the door and became a setting**
— which is what let saha drop the last endpoint a client had to fetch before it
could draw anything. Beside it: a QR code for the invite link, and a sound for
the moment somebody else takes the card you were still hunting for.

Every avatar also carries a colour now. Nothing uses them yet; they are here
for Map, whose courtyard is still an open question (see below).

Needs saha ≥ 0.4.0 — unchanged, because nothing here asks the server for
anything new.

### Added
- **A card somebody else wins has its own sound.** Until now a child still
  hunting heard nothing when the card went, which reads as the app having
  stopped working. The winner keeps the 👍 and the sound the solo game already
  uses; everybody else gets a short wooden plonk and **nothing on screen**,
  because they are still looking for something and a picture about somebody
  else's win would be in the way.
- **A colour per avatar** (`AVATAR_COLORS` in `@sawt/game`), for a future Map
  courtyard where a country would be filled in by whoever took it. Distinct
  first, natural where it was free: the fox is orange, the frog green, the pig
  pink, the bear brown. The koala is indigo rather than a second grey beside
  the panda, and the panda is slate rather than black so it would stay visible
  on a dark map. All twelve are mid-tone — nothing near-black, which vanishes
  on a dark map, and nothing near-white, which would be indistinguishable from
  a country nobody has taken. One value each, not a light/dark pair: a fill has
  to mean the same child in both themes. **saha knows nothing about any of it**
  — it deals in avatar indices, and the colour is the app's own reading of
  index 3.

### Changed
- **Your animal is a setting, not a question at the door.** ⚙️ has a dropdown
  for it, sitting just above ✈️ flight mode, and whatever is chosen there is
  what you arrive as: opening a courtyard asks nothing at all, and joining one
  is six digits and a *Go in*. The first visit picks one at random rather than
  defaulting everybody to the fox, so a child who never opens the settings
  still arrives as somebody and the first two into a room are not both foxes.
  The picker survives for the one case a setting cannot answer in advance —
  that animal is already worn in *this* room — and then opens with the taken
  ones shown and disabled, so a child sees their own is spoken for rather than
  wondering where it went.
- The preference and its picker are **one shared component**, not seven copies.
  `<AvatarSetting/>` keeps its own `localStorage`, departing from every other
  setting in these apps (those belong to one app and travel through its own
  `Settings` blob) — and that is the point: this one belongs to the courtyard.
- **The avatar list moved into the client** (`@sawt/game/avatar.ts`), because a
  settings panel has to open with no room, no socket and possibly no network.
  saha still owns the copy that matters: it validates the index, and sends its
  own list on `welcome` so other children are drawn as the animal they actually
  chose. `GET /v1/palettes` is gone from saha 0.5.0; `MIN_SAHA_VERSION` stays
  0.4.0, since dropping a call is not a new requirement and this build talks to
  either server.
- 🔗 gained a neighbour: **a QR button** that draws the invite link as a code a
  phone camera can read. Two children in one room read the number out; two in
  different houses send the link; this is the third case and the one the other
  two are worst at — the friend is standing right there with their own tablet.
  It is dark-on-white whatever the theme is, quiet zone included, because an
  inverted QR is not a QR to most scanners: the one thing on these screens that
  ignores dark mode on purpose. Encoded by `qrcode-generator` (MIT, no
  dependencies of its own, ~15 kB) and drawn as a single SVG path, so nothing
  is fetched and it works in flight mode.

### Not shipped
- **Map's courtyard was built and taken back out**, and what it ran into is
  worth writing down. Map's prompt is the country's **name and its flag**, on
  screen for the whole target — which is right for a solo round, where the
  challenge is *where* a country is and the display keeps it playable while
  muted, and wrong for a race, where it stops being a game. Racing also lost
  the near-miss zoom, on the reasoning that forgiveness is an advantage over
  the child racing you; playing it, the absence reads as the map having got
  worse rather than fairer. And 🏟️ came out oversized, because Map's toolbar
  sizes its own buttons by class and the courtyard's was not in that list.
  Two of those are Map asking a design question the other seven never had to:
  what is a *prompt* when the board is a world you can already read. The
  colours are in place for whenever it is answered.

## [0.32.0] 2026-09-03

A courtyard is **six digits** now. Four animals tapped from a keypad was a
lovely way to name a room, and it cost more than it looked: a client could not
draw a code without first fetching the same list the server was minting from,
reordering that list quietly renamed every room in the building, and every new
avatar had to be checked against it so that an animal on screen meant either a
room or a player and never both. A digit needs no list. It is the same
character on every keyboard in the world, a phone raises a number pad for it
without being asked, and a child who knows their numbers can read six of them
out to a friend who has never seen the app.

Six rather than four is the part worth keeping in mind, because the code is the
only thing between a stranger and a lobby full of children. Five hundred rooms
in a million codes is one blind guess in two thousand, and saha allows sixty
guesses a minute per address — half an hour of solid trying to stumble into a
real room, where four digits would have been one guess in twenty. The animal
palette this replaces was one in six hundred and sixty-four, so digits are an
improvement on that front rather than a compromise.

All seven apps that have a courtyard, since the panel is shared: Color, Flag,
Week, Number, Face, Anthem and Verb. **Needs saha ≥ 0.4.0** — and this is the
first version that *enforces* what it needs instead of only writing it down.

### Changed
- **A room is six digits, and 🏟️'s join screen is a number view.** Three ways
  in, because the three devices this runs on do not agree on what is easy: a
  telephone keypad (1–9 with 0 under the 8, the layout every child has watched
  an adult use), a keyboard, or the number pad a phone raises by itself — the
  field is `inputMode="numeric"` and focused when the screen opens, so all
  three work without anyone having to choose between them. The Arabic-Indic and
  Persian digits count as the same code (`٠٠٤٢٧١` is `004271`), so it can be
  typed on the keyboard a child actually has, and codes are read the way people
  write six digits down — spaces and dashes dropped. Every screen still shows
  the ASCII form, because two children comparing codes should be comparing the
  same characters.
- **The leading zeros are part of the code.** `?room=4271` is not the same room
  as `004271`; it is not a room at all. A code is six *characters*, never a
  number that happens to be small, so nothing on either side of the wire
  touches `parseInt` — and the tests on both sides pin that case by name,
  because it is the one that would fail silently and send a child to a room
  nobody is in.
- **The join screen holds still.** Field, keypad, one line of status, in that
  order and never otherwise. The keypad used to vanish with the sixth digit
  and the message used to move from above the field to below it, so the screen
  jumped under a child's finger at the exact moment they were being told they
  had the number wrong. Now the pad stays where it is — greyed while the code
  is full, so a tap that would change nothing looks like it, while ⌫ stays lit
  — and the bottom line keeps its height in all three of its states: the
  prompt while the digits go in, why not when six of them are not a room, and
  empty once the room is found, because the animals below are what to look at
  next.
- `?room=` links, the invite 🔗 copies, and every app's README and dictionaries
  follow the new shape. Nine languages in Week's case, eight in the others.

### Added
- **The health gate reads saha's version.** `sahaHealthy()` refuses a server
  older than the one this build depends on, so a deploy that goes out in the
  wrong order leaves 🏟️ simply *absent* — the same thing the app already does
  when saha is down — instead of a join screen drawn from a palette that no
  longer comes and a code every room refuses. It catches the other direction
  too, an old page against a new server, which is why the check lives in one
  number here rather than in a `/v2` in the URL; saha's paths stay a namespace
  rather than a promise, and its README now says why. The comparison is
  numeric field by field, because as text `0.10.0` sorts below `0.4.0` and a
  lexical compare would refuse a server six releases too new.

## [0.31.0] 2026-08-31

The apps learned to play with each other. A **courtyard** — 🏟️, inside game
mode — is a room on saha, the third repo in the family: a small Rust service
that holds a board in memory for a few minutes and then forgets it. Two
children (or twelve) get one board, one target at a time, and the first
correct tap wins the card. The wire carries only item codes, so each child
hears that target in their *own* selected language, from sounds their own
device cached before the round began — which is the whole reason a child
learning Arabic and a child learning Swedish can race the same round. A host
who would rather everyone hunted in one language can hold the room to theirs,
and then the game is not "find the red one" in the language you know but in
the one you are being taught. A room is four animals tapped from a keypad:
no keyboard, no letters, and nothing one child can type at another.

Seven of the eight game apps have it — Color first, then Flag, then Week,
Number, Face, Anthem and Verb. Only Map stays out, where "the same board"
would mean the same world and a race is a different design question. Needs
saha ≥ 0.3.0.

### Added
- **The courtyard (🏟️), inside game mode.** 🕹️ first, then 🏟️ at the head of
  the round buttons — a courtyard is a way of playing rather than a setting.
  One child opens a room and gets **four animals** (🐘🦆🦋🦌); the others tap
  those four on a keypad, or follow a `?room=` link that lands on the keypad
  already filled. Everyone picks an animal to be, chosen by *index* from a
  palette the server owns, so no name and no free text ever crosses between
  children. The host presses ▶️; the first correct tap takes the card; a wrong
  tap greys it for that child for two seconds; 🤷‍♂️ is a **vote**, and a target
  is revealed only when most of the room agrees. Most cards takes 🏆, a tie is
  shared, and a tablet that falls asleep keeps its place and its score for a
  minute and walks straight back in. The shared pieces live in `@sawt/game`
  (`saha.ts`, `useRace.ts`, `RaceHud.tsx`) and are health-gated on
  `VITE_SAHA_ENABLED` + `VITE_SAHA_URL`: with no courtyard configured, or one
  that does not answer, 🏟️ is simply not there and every app is exactly the
  single-player app it has always been.
- **A won card wears its winner.** 👍 in one top corner and the winner's animal
  in the other, so a finished board reads as a record of the race — who took
  which colour, flag, day or face — rather than a row of ticks. saha's
  snapshot carries `{code, by}` per settled card, so a child who reloads
  mid-race rebuilds the marks too (verified by reloading one of two live tabs
  and diffing the board card for card). A card the room gave up on wears 🤷‍♂️
  and nobody's animal.
- **A host can hold the room to one sound.** Each child hearing their own stays
  the default and stays the point — but it also means the language is the one
  thing the race is never about, and sometimes that is the whole game. 🏟️'s
  panel says which it is (🔓 everyone hears their own / 🔒 everyone hears:
  Arabic) and so does the join screen, from the room probe, so a child taps
  four animals and is told what they are walking into while backing out is
  still free. While a room is held, the sound *and* the word on the display
  follow it — a race heard in Arabic whose display read "Blå" would hand every
  answer to whoever can read. Nobody's own settings are touched: leave the
  room and the app is the one they chose again.
- **Seven apps, one courtyard — and three of them taught the hook something.**
  Flag brought the **round length**: `useRace` gained `roundSize`, read once
  when a room opens, so a rematch keeps the number and the ⚙️ buttons for it
  rest while you are in one (Anthem's rooms take it too). Anthem brought a
  prompt that is **not a url**: `urlsOf`, the same escape hatch `useGame`
  already had, so a rendering that is a *window* into a recording shared with
  other renderings — or 🎼 a written melody with no audio file at all — can be
  dealt like anything else; a room held to 🎼 Notes downloads nothing and
  synthesizes on every screen. Verb brought a sound that is a **pair**: a
  language and a moment, travelling as `en-did`, where a held room moves the
  pictures as well as the words, because ⌛ done is a different game from ❗
  do! and a child hearing "has eaten" over an anticipation animation would be
  somewhere else entirely. saha's ids are lowercase letters, digits and
  hyphens, so Anthem's `introInstrument` travels as `intro-instrument`; every
  id is read back through the app's own list, and one no build recognises
  names nothing rather than putting a stranger's word on a child's screen.
- **Each board keeps its own sense in a room.** Week stays in week order and
  Number in counting order — those two boards mean something in their own
  order — while the shuffled apps draw the board as the server dealt it. Every
  room's board is dealt from the intersection of what each child can actually
  hear, so nobody is ever asked for a sound they do not have. Checked against
  the live courtyard app by app, two tabs each: rooms opened by keypad and by
  `?room=` link, the first correct tap winning the card on both screens with
  the winner's animal on it, 🤷‍♂️ votes revealing one nobody could find, and a
  guest set to one language reading and hearing the room's other — Arabic →
  English in Flag, Week and Face, Persian → Swedish in Number, Arabic ❗ →
  English ⏪ in Verb (which fetched the English `did` files, not its own), and
  🎺 → 🥁🎺 and 🎼 in Anthem.

### Changed
- **Every README caught up** with what 0.30 shipped and what this version
  adds: 🏁 the round length in Flag, Anthem and Map, the ➕/➖ continent and
  region menus, and 🏟️ with its `?room=` parameter in all seven apps that have
  one. Map's page also gained 🔍 zoom to fit and the 🎴 dealt round, and lost a
  paragraph that still described near-miss forgiveness as two tries per prompt
  — it has been a zoom ceiling since 0.30.0.

### Fixed
- **A solo give-up no longer follows a child into a courtyard.** Nothing
  clears a round's 🤷‍♂️ until the next one starts, so giving up on Iraq alone
  and then opening a room left Iraq greyed out — and unwinnable when the room
  asked for it. Colour had it too; every app is guarded now, and a courtyard's
  given-up cards arrive with the board instead.
- **A test now says which environment it needs.** `saha.test.ts` reaches for
  `sessionStorage` and carried no `@vitest-environment` docblock, so it ran in
  Vitest's node environment and passed only because Node 26 ships Web Storage
  as a global. CI pins Node 24, which does not, and the suite went red there
  while staying green on every machine. It declares `jsdom` now, like the two
  React test files beside it. `NODE_OPTIONS=--no-experimental-webstorage`
  reproduces the CI runtime locally.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. New this
time: the seven apps with 🏟️ carry `VITE_SAHA_ENABLED` and `VITE_SAHA_URL` in
their committed `.env`, so nothing has to be set in Vercel — but the
courtyard only appears while saha.sawt.info answers, and the held-sound line
needs saha ≥ 0.3.0. Nothing in world.json changed, so the map's cacheVersion
stays at 6.

## [0.30.2] 2026-08-30

One browser, one shape. Zoom to fit can build a frame taller than it is wide
— Algeria and Angola make one — and Safari sized the map from that frame's
ratio instead of from the box it sits in, growing it past its clipped
container until only the north of Algeria was left on screen. Every frame is
now stretched to the shape of the map area before it is shown, so the two
ratios can never disagree.

### Fixed
- **Safari showed only the north of Algeria.** Select two countries far apart
  north to south — Algeria and Angola — and zoom to fit builds a tall frame
  (119 × 209 map units). `.map-area` is a flex item, and Safari resolves a
  percentage height against such a parent as `auto`; an `<svg>` with a
  viewBox and an auto height then takes its size from its *intrinsic* ratio,
  which is the viewBox's. So the map became 1280 × 2233 inside a 727-tall
  box with `overflow: hidden` — clipped to its top strip, which held nothing
  but northern Algeria. Reproduced exactly by forcing that sizing in
  Chrome. Two changes remove it: the map now fills its container by inset
  rather than by percentage, and — the part that actually makes it
  impossible — every frame is stretched to the map area's own shape before
  it is shown, so the viewBox's ratio always equals the box it is drawn in
  and the intrinsic ratio has nothing left to disagree about. The browser
  was already showing that stretched area (preserveAspectRatio letterboxes
  a frame that does not match), so nothing moves on screen; it is now
  explicit rather than left to the renderer. The whole-world view goes
  through the same stretch, which closes the same trap on a window wider
  than the map.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. Nothing
in world.json changed this time, so the map's cacheVersion stays at 6.

## [0.30.1] 2026-08-30

Zoom to fit, shipped a day earlier, framed a shade too tightly: it built the
view from each country's main landmass alone, so Alaska and Hawaii fell
outside a frame around the United States and Svalbard and the Canaries
outside one around Europe. The frame now reaches for outlying land that sits
near it. While the map's placement code was open, its last country-specific
table went with it — Gibraltar into the atlas where it belongs, Macao and
Hong Kong needing nothing at all.

### Changed
- **Gibraltar moved from the code into the atlas.** It was the one country
  the map positioned by hand — absent from Natural Earth, so a table in
  WorldMap.tsx held its coordinates. It is now a point in world.json at
  485.9,137, the same degenerate form the atlas already uses for Malta,
  Singapore, San Marino and the Vatican, and the position comes from the
  projection rather than from eyeballing the map: fitting geoNaturalEarth1
  to those point-states (scale 185.249, translate 500.005/255.171, residuals
  under 0.15 units across six of them) puts Gibraltar at 485.88,137.02 —
  about 27 km west of where the hand-placed guess had it, on the Spanish
  shore instead of out in the Strait.

  Macao and Hong Kong left the table too, and this time nothing replaced
  them: their entries only nudged two dots 0.7 apart, and the marker work
  earlier in 0.30.0 had already made that unnecessary — a dot is drawn on
  top of its country's land now rather than instead of it, so both are
  clickable on their own geometry whether or not their markers crowd each
  other. **The map's code now knows no country by name**: every dot sits
  where its geometry says, with no exceptions and no table. world.json
  changed in place, so the map's cacheVersion rose to 6.

### Fixed
- **Zoom to fit cut the corners off what it framed.** It built the frame from
  each country's *largest part only* — the rule that keeps an antimeridian
  fragment from stretching the view across the whole map — which also meant
  Alaska and Hawaii fell outside a frame around the United States (Hawaii
  just under the bottom edge, the "cut from the south"), and Svalbard and
  the Canaries outside one around Europe. The frame now starts from those
  main masses and then absorbs any outlying part within 60 map units of
  itself, repeatedly, so reaching Alaska brings the frame close enough to
  reach Hawaii. That distinguishes a territory from an outlier without a
  list of special cases: the United States frames at ×3.2 with all of it in
  view, Europe keeps Svalbard and the Canaries — while French Guiana,
  Réunion and the Dutch Caribbean stay out, an ocean away, instead of
  shrinking Europe into a corner of its own map. The safeguards hold:
  Kiribati still frames locally at ×13 though its islands span 982 units,
  Russia ignores its wrapped Chukotka fragment, and everything-selected is
  still the plain whole world.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. This
release does change world.json (Gibraltar), so the map's cacheVersion rose to
6 and every returning browser refetches the atlas once.

## [0.30.0] 2026-08-30

Rounds got shorter and the world got groups. A round now asks 10, 20 or 50
targets instead of all two hundred — Flag and Anthem deal that many cards,
Map stops after that many countries — and the ⚙️ country list gained ➕/➖
menus that add or remove a whole continent or region in one tap, from a new
shared `@sawt/world`. The Map frames whatever is in play by default, so
picking Europe opens on Europe. sada learned its second endpoint and now
hears every language switch as well as every round. And the map's small
countries stopped being a lottery: a dot is drawn on top of its country
rather than instead of it, dots survive to 12px, and the near-miss
forgiveness stops forgiving once it can no longer zoom in to help.

### Fixed
- **The near-miss forgiveness stops forgiving once it cannot help.** It used
  to count tries — two per prompt, each doubling the zoom — which meant a
  map already zoomed past ×4 (zoom to fit frames a continent at ×5, a pair
  of countries at ×17) forgave two clicks for free: no closer look, and no
  👎 either. Forgiveness is now measured in zoom rather than in tries: each
  near miss multiplies the current zoom by ×2 up to a ceiling of ×3.9, and
  when there is no step left the miss counts as the mistake it is. From the
  whole world that reads ×1 → ×2 → ×3.9 → counts; from a view already
  closer than the ceiling it counts straight away. The two knobs are the
  step and the ceiling, and nothing else.
- **A tiny country stays clickable however far you zoom.** Liechtenstein,
  Andorra and Monaco used to become unclickable *because* the map zoomed
  in: past a certain point their dot gave way to a hairline polygon nobody
  could hit. A country now stays a dot until its own shape is 12px rather
  than 3px, so Andorra keeps its dot — and its generous hit circle — until
  ×20.7 zoom and Liechtenstein until ×25.4, well past the sizes where they
  used to vanish. At world scale that makes 111 of 236 countries dots
  instead of 64: Belgium, Switzerland and Lesotho now read as dots on the
  world view, and dissolve into their real shapes as soon as you zoom.
- **A marker dot is drawn on top of its country, not instead of it** — what
  made raising that threshold safe. The dot used to replace the land, which
  is harmless while the land is sub-pixel, but a country carved out of a
  neighbour is a *hole* in that neighbour's own path, so skipping it let
  the sea show through: Lesotho became a 6.6-unit gap in South Africa with
  a 1.9-unit dot rattling inside it, and San Marino and the Vatican had the
  same waiting inside Italy. Both layers now keep drawing a marker
  country's land and the dot simply sits above it. A second bug went with
  it: a marker country's land was missing from the event layer too, so a
  tap on Lesotho outside its dot used to select South Africa.

### Added
- **The world got continents.** A new shared package, `@sawt/world`,
  classifies every country into one of six continents — Africa, Asia,
  Europe, North America, South America and Oceania (Australia the country
  lives inside Oceania with New Zealand and the Pacific islands; Antarctica
  was never on the map). Transcontinental calls are made once, in one file:
  every transcontinental country goes to Asia — Russia, Turkey,
  Kazakhstan, the Caucasus, and Cyprus with xc (the island stays whole) —
  while Egypt stays Africa and the Caribbean counts as North America.
  Anthem, Flag and Map keep their ⚙️ country list as one plain list and
  gain ➕/➖ beside select-all: each opens a small menu of continents, and
  picking one adds or removes that whole continent from the selection — so
  "no Asia" is two taps, and it composes with the round length below. The
  menu grew a second section the same day: **19 regions** — Caribbean,
  Central America, The Andes, the four African belts, Middle East,
  Central/South/Southeast/East Asia, the four
  European quarters plus the Balkans, and the Pacific Islands. Regions are
  deliberately not a partition: the Balkans overlap Southern and Eastern
  Europe, Egypt is in both the Middle East and North Africa, and a country in no group of six or more (the United States,
  Brazil, Australia, the Caucasus) simply has none — the continents above
  still reach everyone. Every region carries at least six countries, and a
  test asserts each one names only codes the atlas actually has, so a typo
  cannot quietly drop a country from its group.
- **Map: zoom to fit**, and it is the default. A 🔍 switch in ⚙️ — 🌍 whole
  world, or frame just what is in play. Framing costs nothing while
  everything is selected (that frame *is* the whole world), so it only
  shows itself once the choice narrows. Learning, that is the countries still selected: choose
  Africa in the checklist and the map opens on Africa. In a game it is the
  round's own board, so a dealt round of ten reframes on those ten, freshly
  each round. The frame is built from each country's *largest part only* —
  otherwise one antimeridian fragment (Fiji, Russia's Chukotka) or a distant
  territory would stretch it back across the whole map, which is the very
  thing the setting exists to avoid — and it rides the existing glide, so
  the map eases into place instead of jumping. Zooming in also dissolves
  dots back into real shapes for free: the marker threshold reads the target
  view, so Africa alone is drawn in far more detail than Africa-in-the-world.
  The near-miss forgiveness learned about it too: its ×2/×4 ladder is
  measured against the whole world, so from a frame already closer than a
  rung it would have pulled *back* — the opposite of help. A miss now takes
  a rung only when that rung is genuinely closer than what is on screen
  (from Africa's ×3.85, the first miss holds the frame and the second
  tightens to ×4), and the forgiveness radius shrinks with the zoom in
  effect, since finger error is constant on screen rather than on the map.
- **Round length: shorter games in Flag, Map and Anthem.** Two hundred
  targets make an honest round and a boring one. A new ⚙️ setting —
  10 · 20 · 50 · ∞, default 20 — cuts it: Flag and Anthem *deal* that many
  cards, a fresh shuffled hand every round on a grid small enough to scan;
  Map keeps the whole world visible and clickable and simply stops the
  round after that many targets (the score reads 0/20). The buttons say
  what they mean ("Play only 10" / "Whole board", in all eight interface
  languages), and unlike the rest of the panel the row locks only while a
  round is actually running — between rounds the next round's size can
  change without leaving the game, and the ready state's 0/N follows the
  change live. The country checklist keeps working and composes with it —
  selected set ∩ round length. Under the hood one `roundSize` option on
  `useGame`, frozen when the round starts; `RoundResult.total` now records
  the intended length. Map alone gets a second choice, because it shows
  every country whether or not it plays: 🌍 the whole map stays live and a
  click outside the round counts wrong (the default, today's behavior), or
  🃏 the round is *dealt* — only a drawn hand of countries plays and the
  rest sit out grey, code-less and unclickable like untaught land, exactly
  as if they were deselected.
- **The language pings.** sada's second endpoint is wired: every app tells
  `POST /v1/settings` when its interface or hearing language is switched
  (`{ app, ui_language, sound_language }` — anthem's hearing choice is its
  music type). A shared `useSadaSettings` hook fires on change only — the
  first render carries defaults and is skipped, so the stored settings
  loading registers once per visit and every real switch after that — and
  rides the same health gate and off switch as the rounds, so it can sit
  unconditionally in all eight apps. Server side, the ping's language-code
  limit grew from 8 to 12 bytes to fit anthem's 10-byte "instrument"
  (a one-line change in the sada repo).

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. Map's
world.json is untouched this version, so no cacheVersion raise is needed;
sada needs nothing from Vercel, its switch and URL riding the committed
`.env` files.

## [0.29.0] 2026-08-29

The echo answers. sada (صدى) — the game-data collector planned since rounds
learned to record themselves — is live on Fly.io, and every game app now
offers each finished round to it, health-gated and fire-and-forget, so
analytics can never break a game. On the way there, game mode learned to
wait: 🕹️ opens a ready board at 0s and ▶️ fires the actual start, making
room for the pre-game options to come.

### Changed
- **🕹️ no longer fires the starting gun.** Entering game mode now shows the
  board ready to play — score at zero, clock at 0s — and the first round
  waits for ▶️, in every game app. One click used to do both; the pause
  exists because pre-game options are coming, and they need somewhere to
  live before the first prompt is spoken.

### Added
- **The apps now speak to sada.** The game-data collector (sada — صدى, the
  echo) got its client side in `@sawt/game`. Configuration first:
  `SADA.enabled` and `SADA.baseUrl`, read once per build from
  `VITE_SADA_ENABLED` and `VITE_SADA_URL` — both must be set (the switch
  the literal `true`, the URL well-formed) or sada stays off and round data
  keeps living in the browser, exactly as today; dev builds get no special
  treatment. Then the sender: every finished round in all eight game apps
  is offered to `POST /v1/rounds` as `{ app, round }`, fire-and-forget with
  keepalive, and health-gated — a round only leaves when a recent
  `GET /health` said the collector is up. Health is asked at most once per
  10 minutes, never once-per-send, and the verdict (either way) is cached
  that long, so a dead collector costs one aborted probe every 10 minutes.
  And it is ON: each game app carries a committed `.env` with
  `VITE_SADA_ENABLED=true` and `VITE_SADA_URL=https://sada.sawt.info` (not
  secrets — the values are baked into the public bundle either way), so dev
  and production both send. Turning it off is deleting the file or flipping
  the switch.
  Every failure is swallowed: analytics must never break the game. The
  server itself does not exist yet — until it answers, the health gate
  keeps everything exactly as quiet as before.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. sada
itself needs nothing from Vercel: the committed `.env` files carry its
switch and URL into every build.

## [0.28.0] 2026-08-29

The Map grew up. Its 24 hand-kept marker dots became a live computation that
fits any screen, its tooltip stopped sliding off the right edge, and the sea
learned who it belongs to: 121 countries now carry a generated clickable-water
shape — each island cluster's hull clipped by the equidistance line real EEZ
boundaries use — so Hudson Bay answers as Canada, the Sea of Okhotsk as
Russia, and the Aegean splits island by island between Greece and Turkey.
That made honest targets of the eight beta island nations, and all of them
went live. Two game bugs died on the way: the near-miss zoom no longer
strands the player on the wrong side of a round earth, and a finished
round's zoom no longer haunts the next one.

### Changed
- **All eight beta island nations leave beta on the Map** — Kiribati,
  Micronesia, Tonga, São Tomé and Príncipe, Cape Verde, Comoros, Samoa and
  Mauritius. They were hidden because their islands are sub-pixel slivers at
  world scale; the dynamic markers now give each a dot at any width and the
  generated water shapes make the sea between their islands clickable, so
  there is finally something to click. The Map's beta list is empty.
- **Map's markers went dynamic.** The hand-kept MARKERS table — 24 dots with
  hand-tuned radii and two hard-won hit-circle surgeries — is now a live
  computation: a country draws as a dot when its largest single part would
  render under ~3 CSS pixels at the current map size and zoom. A phone shows
  more dots than a desktop (67 vs 35 at today's threshold), growing the
  window dissolves borderline dots back into their real shapes, and the
  near-miss zoom does the same mid-game. The two old hazards became rules:
  a dot's hit circle stays inside half the distance to its nearest fellow
  dot, and off the boundary of any nearby country still drawn as a shape
  (the Bahrain-eats-Qatar class). Hand knowledge kept: Gibraltar's position
  (absent from the atlas) and the Pearl River Delta nudge. Full click-audit
  passed at 375, 1280 and 1600 px. Side effect worth deciding on: the eight
  beta islands now get honest dots automatically in dev builds — their beta
  flags may no longer be needed.

### Fixed
- **The earth is round, the near-miss zoom forgot.** A country straddling
  the antimeridian (Kiribati) has geometry on both edges of the map, so in a
  game a click at the far right measured "near" even though the country's
  clickable dot sits at the far left — and the near-miss forgiveness then
  zoomed the view onto the empty side, where the target could never be
  clicked. The forgiveness now also demands the click be on the target's
  side of the world (within half a world of its main part), so wrong-edge
  clicks count as ordinary misses and the view stays winnable. And the
  forgiveness state now dies with the round: it used to linger keyed by
  country code, so once a later round asked the same code — near-certain
  with only two countries selected — the stale zoomed view snapped back
  before the player had clicked at all.
- **Map's tooltip stays on screen.** It always sat 12px right of the cursor,
  so hovering the far east — Japan, Fiji, New Zealand — pushed it off the
  edge. It now flips to the cursor's left when it would cross the right
  margin (and drops below the cursor near the top), measuring its width once
  per show so the per-move handler still never forces a layout read.
- **A country's water can now be clickable, by hand — and interaction split
  from visuals with one uniform rule.** The map renders two layers: an event
  layer holding every country's clickable geometry — `h` from world.json
  when hand-authored, its own land otherwise — and a visual layer above it
  that draws the states but never receives a pointer. No special cases:
  hovering any event shape lights up its visual twin, keyboard focus lives
  on the event layer, hand shapes paint first so real geometry beats a hull
  that reaches too far, and untaught land sits code-less in the event layer,
  still inert by construction. 121 countries carry a generated hand
  shape: the convex hull of each of their island clusters, clipped by
  **equidistance** — water stays a country's only while closer to its
  coast than to any neighbour's, the median-line principle real maritime
  EEZ boundaries use (the user pointed at OpenStreetMap's economy line;
  this reproduces it on our projection). Hudson Bay clicks as Canada with
  the border mid Nares Strait, not on Greenland's coast; the Sea of
  Okhotsk clicks as Russia; the Aegean splits island by island between
  Greece and Turkey; the Baltic, the Caribbean and the Gulf of Thailand
  tile the same way. Clustering keeps hulls local — Hawaii, the Azores,
  Galápagos and France's overseas parts get their own, and antimeridian
  fragments (Fiji, Chukotka) never drag a hull across the map — while
  enclosed seas ringed by many (mid Black Sea) stay nobody's because each
  hull only reaches its own coastal wedge. Enclaves stay real holes: hit
  shapes render with fill-rule evenodd, so Brunei's notch is carved out of
  Malaysia's shape. Countries gaining under 3 units² of water stay
  land-only; the generated lines never dip more than half a pixel into
  foreign land. `tools/gen_hit_shape.py --all --write` regenerates the lot.
  The hand shapes rendered translucent during review and are fully
  transparent now that they are approved — the water simply answers.
  world.json edited in place, so the map's cacheVersion rose to 5. Two hit-testing traps found by
  the audit on the way: the marker dots carry the .country class, so the
  visuals-take-no-pointer rule had to be path-scoped or the dots died; and
  `pointer-events: all` hits the *unpainted stroke geometry*, whose default
  one-unit band let Malaysia's border blanket Brunei and Senegal's the
  Gambia — the event layer hits `fill` only; and the hover highlight had
  been keyed on tooltip data, which game mode strips so hovering cannot leak
  the answer — it now keys on the hovered shape itself, so the highlight
  survives game mode and reaches untaught land and the dots again; and the
  focus-outline suppression moved from `.country` to `.hit-shape` with the
  layers, which orphaned the marker dots — clicking one drew the browser's
  default bounding-box ring around it until the dots got their own rule
  (keyboard focus still rings the dot itself). An
  earlier automatic approach
  (stroke pads around every coastline) was built, verified and replaced —
  pads could not say "all of Hudson Bay is Canada" without claiming every
  strait.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers. The Map
deploys itself: world.json changed in place, and cacheVersion 5 makes every
returning browser refetch it once.

## [0.27.0] 2026-08-23

The verbs learned time, and the family learned discipline. Verb speaks at
four moments (❗ ⏳ ⏪ ⌛ — Arabic deliberately shows three) and grew from two
verbs to seven with die Lehrerin as its second character. Flag and Map went
from mostly-English to answering everything in four languages. Every grid
game gained a 🧹 sweep, the round clock learned hours and days, rounds now
record how every target went, and the repo got its first tests and CI.
Anthem brought Luxembourg out of beta and gave Italy its words.

### Added
- **Verb: the moments** — every verb now speaks at four points in time,
  switched globally from the app bar (❗ ⏳ ⏪ ⌛): do! (the command), doing
  (now), did (simple past) and done (the perfect). Moments, not tenses:
  each language fills a moment with its own natural form, and the animation
  behavior carries the grammar — do! loops anticipation and never starts,
  doing loops the action, did plays the event once before your eyes and
  rests (tap to run it again), done never shows the action, only the result
  it left. Every verb gained three hand-drawn scenes (8 animations total);
  30 recordings replace the old 8 (the citation forms — eat/essen/äta — fit
  no moment and retired). Arabic shows three moments: its ماضي speaks over
  the done aftermath scene and the play-once past is hidden (قد أكل adds
  nothing a child would hear). German's did is Präteritum, its done the
  spoken Perfekt — ist geschwommen, with sein. New `?m=` URL parameter;
  sounds moved to `lang/<l>/<scene>/<code>.aac`, animations to
  `anim/<code>.<scene>.svg`, cacheVersion raised to 2.
- **🧹 Sweep, in every grid game** — a new round action between 🤷‍♂️ and ⏹️:
  one tap resorts the board so everything already played (guessed or given
  up) moves to the end, in stable order — late in a long round the remaining
  targets stop hiding between the solved cards. Implemented once in
  `@sawt/game` (`sweepSolved` + an opt-in `onSweep` on GameActions) and
  enabled in flag, color, number, anthem, face and verb. Deliberately absent
  from week (the day order is the content) and map (its layout is
  geography). Disabled until something is solved.
- **The round clock grows with the round** — ⏱️ used to stop making sense
  past an hour; it now reads `4 s` · `1:01` · `59:34` · `1:09:03` ·
  `3 days 09:20:03` — seconds alone under a minute, then m:ss, then h:mm:ss,
  and past midnight whole days, spelled out and localized (`time.day` /
  `time.days` in every dictionary of all eight game apps, Week's Hebrew
  included). One formatter in `@sawt/game` serves everyone.
- **Five classroom verbs — and die Lehrerin.** Verb grows from two to seven:
  cut, listen, paint, raise-the-hand (sich melden) and share join eat and
  swim, each with four hand-drawn moment scenes (20 new animations, 2–4 kB
  apiece) and recordings in all four languages (75 new files). The teacher —
  bun, glasses, teal dress — debuts as the app's second recurring character:
  she talks in listen, asks in raise-the-hand, receives in share. German
  notes: sich melden's Perfekt is „hat sich gemeldet", and the source
  worksheet's „gemeltet" was corrected.
- **German everywhere in Flag and Map.** The 162 entries that spoke only
  English (158 in Map) gained German recordings — spoken from each entry's
  own `name.de`, the house voice (de-DE-KatjaNeural), matching the library's
  22 kHz mono format. Flag now answers in German for all 207 entries and Map
  for all 202; picking Deutsch no longer greys most of the world out. The
  same batch then ran for Swedish (sv-SE-SofieNeural, from `name.sv`) and
  Arabic (ar-SA-HamedNeural, from `name.ar`) — Flag and Map now answer in
  English, German, Swedish and Arabic for everything. The remaining gap is
  six languages (see TODO.md). New files only, so no cacheVersion raise.
- **Anthem: Luxembourg is live, Italy has its words.** Ons Heemecht left
  beta complete: a score from the World Atlas MIDI's dedicated Melody track
  (73 notes, polyphony 1 — no extraction needed), moved down a fourth to the
  recording's B♭ where all 73 land diatonic, tempo 99 confirmed by both of
  the recording's strains independently, plus the 1993 law's two stanzas as
  lyrics. Italy gained its intro point and Mameli's words (first stanza +
  the Stringiamci refrain, carved from Wikisource); its melody attempt — a
  spliced brass arrangement — didn't survive the ear test and waits for a
  cleaner source. `tools/fetch-lyrics.py` learned three tricks on the way:
  a `take` option that carves stanzas out of unbroken poem blocks, comment
  and template cleanup, and inline wiki-link unwrapping.
- **Rounds now remember how each target went.** A finished round used to
  keep only totals; every `RoundResult` now carries `targets` — for each
  thing asked, in order: its code, every wrong tap made while it was up
  (in click order), and whether it ended in 🤷‍♂️. "Asked for the US flag,
  tapped UK and FR first" is now `{ code: 'us', wrong: ['uk', 'fr'],
  gaveUp: false }`, and "tenth of fifty" is its index against `total`.
  Each round also carries a random UUID (`id`), the board as shown
  (`board`: every code in order), and each target records how long it was
  up (`ms`, counted from being asked — its prompt sounds ~650ms later).
  One change in `@sawt/game`, inherited by every game app; the data stays
  in memory for now — it is the schema future analytics will read.
- **🧪 a dev-only round inspector, and rounds that stick around.** Round
  results now accumulate for the whole page visit instead of being wiped on
  leaving game mode, and a new toolbar button — visible only in dev builds
  and with VITE_SHOW_BETA=true, rendered nothing in production — opens every
  recorded round as formatted JSON, per-target detail included. One shared
  component in `@sawt/game`, wired into all eight game apps.
- **The repo's first tests, and its first CI.** `@sawt/game` gained a vitest
  suite over the whole game state machine — rounds, wrong-guess bookkeeping,
  give-ups, the 🧹 sweep partition, the per-target records with ids, boards
  and timings, and results surviving game-mode exits (9 tests, checked to
  actually fail when the logic is broken). A GitHub Actions workflow now
  runs the lockfile-strict install, typecheck, ESLint, the tests and all
  nine app builds on every PR and push to main — `npm test` at the root
  fans out to any workspace that defines one. To keep CI green over known
  debt, the shared `react-hooks/set-state-in-effect` findings (the
  settings-load pattern every app shares) became warnings, and CI caps
  warnings at today's 24 — one new finding of any kind fails the build.
  The config also moved off the deprecated `tseslint.config()` helper onto
  ESLint core's `defineConfig()` — byte-identical findings before and after.

### Changed
- **Home got the `engines` block its eight siblings had** (`node >=20.19.0`,
  `npm >=9`, `packageManager npm@11.18.0`). On Vercel, `engines.node`
  overrides the project's dashboard Node setting and a `>=` range resolves
  to the newest available major — so every sawt project now builds on the
  latest Node (24.x today) no matter how old its dashboard configuration is.
  Home was the only app still following its dashboard.

Deployment notes, carried and still pending: the flag / color / number Vercel
projects need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers.

## [0.26.0] 2026-08-16

A new app. Verb joins as the ninth: action words a child performs in short
hand-drawn animations — the repo's first pictures that move — starting with
eat and swim in four languages.

### Added
- **`apps/verb`** — Verb joined as the ninth app: learn action words from a
  child performing them. Each verb is a hand-drawn, CSS-animated SVG of the
  same kid (`public/anim/<code>.svg`, a few kB each, no GIFs, no player
  library) that loops in a plain `<img>`, carries its own
  prefers-reduced-motion stop, and rides the sound cache the way Map's
  world.json does — so ✈️ flight mode covers pictures and sounds alike.
  Starts with two verbs (eat, swim) spoken in four languages (en ar de sv),
  with the usual game mode, settings, URL parameters and eight interface
  languages. Home gains a beta-gated Verb tile. `tools/regen-audio.py`
  regenerates the recordings; Arabic speaks the present tense (يَسْبَح، يَأْكُل),
  the form children's books use.

### Security
- `npm audit fix` — nanoid bumped 3.3.17 → 3.3.18 (transitive, via the Vite
  toolchain); no runtime dependency changed

Deployment notes, carried and new: the flag / color / number Vercel projects
still need Root Directory, install command and domains updated by hand.
Face's home tile stays beta until flipped — face.sawt.info answers. Verb needs
its Vercel project created: sawt-verb, Root Directory `apps/verb`, install
command `npm ci --include-workspace-root --workspace=verb`, domain
verb.sawt.info — its home tile stays beta-gated until that answers.

## [0.25.0] 2026-08-16

A map release. The world map learned to behave on a phone held sideways, its
tooltips and display now lead with the flag, and its settings list countries by
name instead of a wall of bare flags. Flag and Map gained the UK's remaining
countries, China's two special regions, Northern Cyprus and the European
Union — 207 entries in Flag, 202 in Map.

### Added

- **The UK's four countries, in Flag** — Wales 🏴󠁧󠁢󠁷󠁬󠁳󠁿, England 🏴󠁧󠁢󠁥󠁮󠁧󠁿 and
  Northern Ireland 🏴󠁧󠁢󠁮󠁩󠁲󠁿 join Scotland. They are Flag exclusives: the map's
  United Kingdom is a single shape with nothing of their own to click.
  Northern Ireland has no RGI emoji anywhere — no official flag exists — so
  its glyph is this project's own, drawn by the owner into flags.woff2 along
  with the missing `i` and `r` tag letters
- **Northern Cyprus 🇽🇨, Hong Kong 🇭🇰, Macau 🇲🇴 and the European Union 🇪🇺.**
  Northern Cyprus has no ISO code and, unlike Kosovo's `xk`, no de-facto one
  either, so `xc` and its glyph are both this project's own; its code-less
  world.json shape now carries that code. The EU is Flag-only — a union of 27
  with no borders of its own, and `eu` is exceptionally reserved rather than
  assigned. Hong Kong and Macau sit 1.7 units apart on the map, close enough
  that visible dots would merge, so the pair is nudged a little either way
  along its own axis
- **The round actions moved next to the toolbar, in every app with a game**
  — in a round the bar now reads toolbar, actions, display, score from the right, so
  the two things pressed during a round are next to each other rather than at
  opposite edges. Visual `order` only: the display and score hold nothing
  focusable, so keyboard order still runs toolbar → actions. Below each app's
  stacking breakpoint (900px in Week, 760px elsewhere) it reverts to
  top-to-bottom order
- **Flag and name together** — Map's display and its hover tooltips lead with
  the country's flag, the glyph a touch larger than the name with a soft
  shadow under it, and the tooltip reshaped into a pill. Land the app does not
  teach keeps its atlas name with no flag and no gap
- **`tools/sync-flags-font.py`** in visual-design copies a rebuilt flags.woff2
  into every sawt app that ships it, discovering them rather than listing
  them, and refusing to copy a font that would drop a flag any app renders

### Changed

- **Map scrolls on a short screen.** The stacking breakpoint is width-only, so
  a phone in landscape got the tall column bar with barely any height left,
  and `height: 100dvh` plus `overflow: hidden` meant no way out — Map was the
  only app in the family pinned to the viewport instead of letting the
  document scroll. Those are min-heights now, with a floor of `100vw / 2.284`
  on the map area: the atlas aspect, i.e. the height that draws the whole
  world at full width. When the bar leaves less than that the page scrolls and
  the bar scrolls away with it. Roomier viewports are untouched
- **Map's settings list countries by flag and name**, sorted by the interface
  language's own collation and re-sorted when it changes — the same shape as
  the language checklist above it. A grid of bare flags stopped being readable
  somewhere past 200 of them
- **The Morocco / Western Sahara boundary is the straight 27°40′N parallel**,
  the old Spanish Sahara line. Natural Earth ships the Moroccan Wall, which
  left Western Sahara as only the Free Zone east of the berm; both rings now
  meet on the parallel and share its endpoints exactly, so no sliver of sea
  opens between them
- **Eight island countries are beta in Map, still live in Flag** — Kiribati,
  Micronesia, Tonga, São Tomé and Príncipe, Cape Verde, Comoros, Samoa and
  Mauritius. Each one's largest single part is smaller than Luxembourg, the
  smallest shape that still reads as a country, and three have a largest part
  of zero area. They are spread too far across open ocean for one dot to be
  honest. 194 countries on the map in production, 202 in a beta build
- **The Map tile is live on the home page** now that map.sawt.info serves —
  six tiles in production
- Afghanistan's flag redrawn (16 colour layers to 9); Anthem's copy of
  flags.woff2 had drifted two rebuilds behind and is back in step
- Both in-place atlas edits ride a single audio-cache raise, **cacheVersion 3**
  — one raise discards the old world.json for everyone

### Fixed

- Map's hover tooltip never went away, it only changed text on the next hover.
  Making it a flex pill gave `.map-tooltip` a `display` that beat the
  browser's own `[hidden] { display: none }`, so the attribute the pointer
  handlers had been setting all along did nothing. It also clears now whenever
  the tooltip's rules change — entering or leaving a game, switching interface
  language — which pointer events alone miss when a game starts from the
  keyboard

Deployment notes, carried from 0.23.0 and still pending: the flag / color /
number Vercel projects need Root Directory, install command and domains
updated by hand. Face's home tile stays beta until its subdomain is linked —
face.sawt.info now answers, so it is likely ready to go live.

## [0.24.0] 2026-08-12

The whole world release. Flag and Map grew from 45/44 countries to
**200/199**.

### Added

- **155 countries in Flag and Map**, added biggest-by-area first in batches
  of ten, recorded in English only for now (Ava, the library's en voice).
  The `Country` type gained `sounds?: SoundLanguage[]` for partial coverage:
  a country outside the selected hearing language shows disabled (Flag) or
  grey (Map) instead of clicking silently — 155 of the 200 are English-only
  today, and every recording beyond English is content still to make
- **Near-miss forgiveness in the Map game** — a finger aiming at a small
  country easily lands on a neighbour or in the sea. A wrong click within
  `MISS_FORGIVENESS` (30 map units at ×1, scaled with the zoom) of the
  target is not counted: the map zooms `MISS_ZOOM` (×2) around the click and
  the player tries again, at most `MISS_ZOOM_LIMIT` (2) times per prompt, so
  ×4 in total. Zooming centres on the click, never the target, so it cannot
  leak the answer; ocean clicks near the target count as near misses too.
  The view glides both ways (400 ms ease-out tween on the viewBox, geometric
  on scale) and snaps instantly under prefers-reduced-motion and in hidden
  tabs, where rAF is starved
- **Eighteen more marker dots** — every micro-state too small to draw joins
  Vatican City, Andorra and Gibraltar as a clickable dot at its own
  location, 22 dots in all. Markers gained optional per-dot radii: in the
  Lesser Antilles chain (seven dots 2.4–4.8 units apart) the dots and hit
  circles shrink so none swallows a neighbour's centre
- **TODO.md** — the country campaign's checklist while it ran; now the
  content roadmap (the other nine sound languages, and the interface-only
  three), linked from the root README

### Changed

- **The map frame is the full world** — world.json's crop (0..1000) cut the
  projection's edges off; it now carries `x0: -7, width: 1014`, the
  projection's true extent, and the viewBox honors the origin. Tuvalu, which
  the old crop dropped entirely, is hand-placed at Funafuti's true projected
  position (Natural Earth 50m omits it); Kosovo's code-less shape now
  carries `xk`. Both in-place atlas changes ride one audio-cache bump,
  cacheVersion 2
- **Map's languages are defined once** — `src/languages.ts` holds
  `SoundLanguage` (ten recorded), `UiLanguage` (eight interface) and their
  union `AllLanguage`; `Country.name` is a `Record<AllLanguage, string>`
  with all thirteen names, replacing the separate `label` record
- **Iran and Ukraine leave beta** — fully recorded in all ten languages,
  now visible in production in Flag and Map

### Fixed

- Clicking a map country no longer draws the browser's focus rectangle
  around it; keyboard focus keeps its shape-following ring
- Qatar and Switzerland were unclickable in both modes: the Bahrain and
  Liechtenstein marker dots paint on top of the map, and their default
  8-unit hit circles swallowed both countries whole. Their circles shrank
  to 2 (Monaco, Malta and Singapore trimmed too), verified by real
  hit-testing across every affected country's vertices

Deployment notes, carried from 0.23.0 and still pending: the flag / color /
number Vercel projects need Root Directory, install command and domains
updated by hand (the old plural domains attached so the 308s fire), and the
face and map home tiles stay beta until face.sawt.info and map.sawt.info
exist.

## [0.23.0] 2026-08-11

A naming release and a new app. Every app and domain moved from plural to
singular — flags -> flag, colors -> color, numbers -> number — and **Map**
joined as the eighth app: flag's countries on a world map, taught by *where*
instead of by flag. Face grew from six faces to nine.

### Added

- **`apps/map`** — the whole area below the app bar is an interactive world
  map. Hovering a country shows its name in the interface language; clicking
  plays it in the sound language; the game says and shows a name and you find
  the country. No sort and no shuffle anywhere — geography is the layout.

  Flag's 44 countries and all ten recordings per country, except Scotland: the
  map's United Kingdom is a single shape, so `gb-sct` stays a Flag exclusive.
  Vatican City, Andorra and Gibraltar are too small to draw at world scale and
  appear as clickable dots at their true locations. Countries the app does not
  teach are drawn grey and inert; in the game a wrong click marks that country
  red until the round's target is found, a give-up turns it amber.

  Hover names follow the interface language, which needed names in the three
  interface languages that are not sound languages — each country carries an
  `el`/`th`/`zh` label record alongside its spoken names. The map itself is
  `world.json` from palestinethanksyou.com (Natural Earth 50m, public domain,
  projected with d3-geo's Natural Earth projection), loaded through the sound
  cache — so ✈️ flight mode makes the whole app work offline, map included

- **Face: kiss 😚, cry 😭 and sleep 😴** — three doings join the six feelings,
  nine faces on the board. The words follow what a child actually hears rather
  than the dictionary: Swedish *puss* (not kyss), Arabic *بوسة* (not قبلة), the
  verbs in their everyday forms. Sad keeps its tearful 😢 beside 😭 by choice

- `tools/regen-audio.py` in Face carries all nine words per language, so every
  recording stays re-derivable

### Changed

- **flags -> flag, colors -> color, numbers -> number** — app names, packages,
  subdomains, storage keys and cache databases all moved to the singular, and
  every sister link follows. Each rename is a new subdomain, i.e. a new origin:
  settings and cached sounds do not carry over, and the Vercel projects need
  their Root Directory, install command and domains updated by hand (see the
  README's deploy notes)
- **The old plural URLs redirect.** flags/colors/numbers.sawt.info 308 to
  their singular successors with path and query intact — a host-conditional
  redirect in each renamed app's `vercel.json`, the same pattern home uses for
  the apex. Live once the old domain is attached to the renamed project
- The home tile for Numbers said 0–12; the app has reached 0–15

## [0.22.0] 2026-08-10

One new app: **Face** — the seventh — teaching six feelings as emoji faces
(angry 😠, confused 😕, happy 😀, sad 😢, scared 😨, surprised 😮), spoken in
Arabic, English, German and Swedish with the same voices the sister apps use.

### Added

- **`apps/face`**, the full family shell: game mode, settings with language and
  face checklists, flight mode, share links, the four URL parameters, all eight
  interface languages. The faces are emoji characters for now — they differ by
  platform until a custom face font is drawn, the flags.woff2 approach — and
  the first app born with the 0.21.1 Safari audio pattern (one shared, unlocked
  element) instead of retrofitting it. Home gains a beta-gated Face tile, so
  production never links to a subdomain that does not exist yet
- `tools/regen-audio.py` in Face records every voice and word, so the 24
  recordings stay re-derivable

### Fixed

- **A 200 is not proof of audio.** Vite's dev server answers a missing sound
  file with index.html and a 200 — and a captive portal or CDN error page does
  the same to a deployed app — so the shared cache stored an HTML page as a
  recording, permanently, and playback failed forever after. `@sawt/audio-cache`
  now refuses to return or store anything that admits to being HTML, and Face's
  cache version starts at 2 to discard entries poisoned during development

## [0.21.1] 2026-08-09

Anthem was silent in Safari, and starting a game there left it on ⏳ for good.
Both worked in Chrome, which is what made them easy to miss.

### Fixed

- **Nothing played in Safari.** Safari gives permission to play sound to the call
  stack of a click, not to the page, and only to the element that asks. Anthem
  fetched the recording first and built a fresh `Audio` afterwards — by then the
  click was over and the new element had no permission, so `play()` was refused.
  The refusal was discarded, so it failed in silence. Now one element is kept and
  unlocked on the first click, and a refusal is reported rather than swallowed.

  Chrome takes any earlier interaction on the page as consent, which is why it
  never showed there.

- **The synthesized 🎼 melody was silent for the same reason.** Safari starts an
  AudioContext suspended and only honours `resume()` from inside a click, and a
  suspended context's clock does not advance — so notes scheduled against it are
  written into a timeline that never arrives. The context is now built and resumed
  from the click itself.

- **Starting a game in Safari hung on ⏳.** The flag that shows it was cleared
  after preloading the round's sounds, on the assumption that preloading always
  finishes. Safari's IndexedDB can leave an `open` request pending forever — no
  success, no error, not even `blocked` — and everything waiting on the cache
  waited with it. Two fixes: opening the database now gives up after three
  seconds and falls back to the network, and the ⏳ comes down in a `finally`, so
  a preload that fails or never returns can no longer stop the game starting.

## [0.21.0] 2026-08-08

An Anthem release. Seven countries left beta — Germany, Denmark, Egypt, Spain,
France, the United Kingdom and Hungary — which takes the app from 15 playable
countries to 22 and leaves 11 in beta. Each was taken through the same ordered
pass, now written down in Anthem's README so it is a procedure rather than a
habit.

One thing outside Anthem: replacing two recordings exposed a bug in the shared
audio cache, which is fixed below.

### Added

- **Seven anthems out of beta**, each with a 🎼 written melody, and with the
  words where they are old enough to carry:

  | | 🎼 tempo | 🥁 intro | words | |
  | --- | --- | --- | --- | --- |
  | 🇩🇪 Germany | 71 | — | German | |
  | 🇩🇰 Denmark | 79 | — | Danish | |
  | 🇪🇬 Egypt | 96 | 3.5 s | Arabic | |
  | 🇪🇸 Spain | 76 | — | — | has none — words were written twice but never adopted |
  | 🇫🇷 France | 116 | — | French | |
  | 🇬🇧 United Kingdom | 88 | 11.8 s | English | 👥 choir recording |
  | 🇭🇺 Hungary | 59 | 17.25 s | Hungarian | |

- Words for Denmark, Egypt, France, the United Kingdom and Hungary, at
  `public/lyrics/<code>/<language>.txt`. Only anthems whose words are public
  domain are carried, and where a country sings one stanza of a longer poem only
  that stanza is kept — Hungary's Kölcsey runs to eight

- A 👥 choir recording for the United Kingdom. It is the project's **first asset
  that is not public domain**: CC BY 2.0, so the attribution in Anthem's README is
  a licence condition rather than a courtesy, and has to travel with the app

- `midi/README.md` gains a section for **scores not derived from MIDI**. Hungary's
  came from a LilyPond setting on Wikipedia instead, which is the better source
  where it exists — no melody line to guess at and no arranger's octave doublings
  to see through

- Anthem's README documents **how a country leaves beta**: the seven steps, in
  order, from finding a reference recording to fetching the words

### Changed

- France's and the United Kingdom's recordings are now **US Navy Band**
  performances, replacing weaker ones
- `tools/fetch-lyrics.py` refuses to overwrite an existing lyrics file without
  `--force`, since several had been corrected by hand and a re-run would have
  silently undone that work. It also strips stray markup, which had previously
  reached the Danish file as literal `<br>` on every line

### Fixed

- **Replacing a sound file left everyone who had cached it with the old audio.**
  `@sawt/audio-cache` stores blobs in IndexedDB keyed by URL, with no expiry and
  no revalidation, so a file replaced at the same path stayed stale until the
  user cleared the cache by hand. Mostly that meant hearing an old performance —
  but the United Kingdom's new recording also moved its intro point, so the 🎺
  rendering would have started a quarter of the way into the tune. Each app now
  passes a `cacheVersion` that discards the cache when raised; Anthem's is at 2

## [0.20.0] 2026-08-05

Started as a content release and grew past it. Alongside the new items and
languages there is a shared deep-link package, a rendering type, and two changes
that break old links: the URL parameters were renamed, and Colors' codes moved
onto a five-step ladder. Both are described below; neither leaves an app in a bad
state, since an unusable parameter is ignored rather than applied.

### Added

- `packages/url-state` (`@sawt/url-state`) — one shared, unified set of
  deep-link parameters, replacing five separate implementations:

  | | |
  | --- | --- |
  | `?i=` | items visible — a list of codes, or a range where one fits |
  | `?l=` | interface language |
  | `?s=` | sound: which spoken language, or which anthem rendering |
  | `?t=` | theme |

  "Sound" is the axis deciding which audio an item produces. In Anthem that is
  the rendering rather than a language, and it is a single choice with nothing to
  hide, so `?s=` takes one value there and a list elsewhere. Theme and interface
  language were previously unreachable from a URL

- Anthem can now sort its cards, like Flags and Colors: ⇵ by code (the default),
  by name, or a frozen random order. It is the app where a name sort earns its
  keep most — with 🔤 name display the cards are text, so alphabetical order
  actually helps you find a country, whereas Flags' cards are emoji and an
  alphabetical-by-spoken-name order is one you cannot see

- **Numbers now answers `?i=` too, as a range: `?i=0-9`, `?i=10-12`, or `?i=7`
  for a single number.** It is the one app whose items are a contiguous ordered
  run, so a range is what a link wants to say — `?i=0-9` rather than
  `?i=0,1,2,3,4,5,6,7,8,9`. Both ends are inclusive, reversed ends are accepted,
  and a range that runs off the board is ignored like any other unusable value.

  The ends are resolved by position in the board's own order rather than by
  comparing the codes, because these codes are strings: compared as text, `'10'`
  sorts before `'9'`, and `?i=10-12` would have come out empty.

  The range is a shorthand rather than a replacement — a comma anywhere makes the
  value a plain list, since the settings checklist can produce a hand-picked set
  like `0,1,5` that no range describes, and the copy-link button has to be able to
  write it. Ranges stay opt-in per app because Flags has a code with a hyphen in
  it, `gb-sct`, which must never be read as one.

  Numbers had no hideable items before this, so it also gains a `hiddenDigits`
  setting and a numbers checklist in the settings panel, beside the languages
  one. That checklist is the point rather than a bonus: without it a shared
  `?i=0-9` link would persist to localStorage on the next settings change and
  leave 10, 11 and 12 unreachable — the same trap the 0.20.0 validation fix
  closed for mistyped codes. Flight mode also now caches only the numbers still
  on the board, so narrowing the range no longer downloads all thirteen

- **🔗 in the settings panel copies a share link to what is on screen**, in all
  five apps. Deep links existed but had to be typed by hand, which meant knowing
  the parameter names and every item's code — so in practice nobody made one.

  `writeUrlParams` is the exact inverse of `readUrlParams`: whatever the button
  writes reads back as the same state, verified as a round trip over ranges,
  hand-picked sets, single items and full sets. Two things are left out on
  purpose — `i` when nothing is hidden, because listing all fifty-odd countries
  to say "everything" is worse than saying nothing, and `t` for `system`, which
  means "follow the device" rather than a choice worth pinning on someone else's
  screen. Each app contributes what it actually has: Week emits no `i` (its seven
  days are fixed), Numbers emits a range where one fits, and Anthem's `s` is a
  single rendering.

  The button reports what happened rather than assuming success: ✅ when the text
  is on the clipboard, ⚠️ when it is not. `navigator.clipboard` needs a secure
  context, so it is unavailable over plain HTTP — a phone opening these apps
  across the local network, which is a real way they get used — and it also
  rejects when the page is unfocused or permission is refused. Those fall back to
  the older select-and-copy path, and only a failure of both shows ⚠️

- **Thirteen, fourteen and fifteen in Numbers**, with their thirty-three
  recordings — the board goes 0–15, and `?i=13-15` works like any other range.

  Arabic keeps the masculine forms (ثلاثة عشر) and Hebrew the feminine
  (שלוש עשרה), each matching what eleven and twelve already had, so neither
  sequence changes gender part-way up. In the Arabic compounds the ten-part stays
  masculine while the unit-part carries the ة — عشر with ثلاثة — which is the
  pattern the whole 0–15 run already followed.

  Worth knowing for anyone adding more: the app's audio has never been from one
  source. English came from archive.org, German, French, Swedish and Russian from
  Wiktionary and Wikimedia, and Turkish, Finnish and Spanish from ttsfree, while
  eleven and twelve were added later with Edge voices — so in those languages the
  voice changes part-way up the run. Turkish and Finnish additionally still have
  0–10 at 44.1 kHz stereo against 24 kHz mono above. Arabic is now the one language
  free of this (see below); the rest are unchanged for now

- **Violet (`#8000FF`) in Colors**, with its six recordings. It differs from
  purple `#800080` only in the blue channel, which is exactly the relationship the
  two names describe. It first shipped as the three-digit `70f` (`#7700FF`, the
  closest shorthand could get) and became exact once the palette moved to
  six-digit codes, below

- **Magenta (`#FF00FF`) in Colors**, with its six recordings. It was the only missing
  corner of the RGB cube — the palette had the other seven — and the partner of a
  cyan that was already there, leaving a visible hole between pink `#FF80BF` and
  purple `#800080`.

  Named with the loanword in Arabic, Ukrainian and Hebrew (ماجنتا, Маджента,
  מג'נטה), as Cyan already is in German, Swedish and Hebrew: none of the three has
  an everyday native term for `#FF00FF`. أرجواني looks like the Arabic word for it
  but is not — Arabic separates spectral violet بنفسجي (`#8000FF`) from
  non-spectral purple أرجواني (`#800080`) from ماجنتا, and `#800080` is the purple
  swatch itself. Ukrainian likewise treats Пурпуровий as the whole
  purple sector, with Маджента the narrowed part of it

- **🇨🇿 Czechia leaves beta, and 🎤 finally splits into solo and choir.** Its
  official recording is the National Theatre's 2008 session under Jiří
  Bělohlávek, and Commons carries three public-domain takes from it. Calling the
  chorus a "solo vocal" would have been wrong, so the split noted when the type
  was renamed happened here: 🎤 is one singer, **👥 is a choir**. Czechia has
  both — Adam Plachetka's solo take on 🎤, the chorus on 👥 — and is so far the
  only country with 👥, joining the United States and Switzerland on 🎤.

  A new rendering costs little: the sound path is already `/sound/<type>/<code>`,
  so `choral` brought its own folder, an `anthem.hasChoral` flag beside
  `hasVocal`, and a label in the eight interface languages.

  The 🎼 melody comes from the [public-domain MIDI on Wikimedia
  Commons](https://commons.wikimedia.org/wiki/File:Kde_domov_m%C5%AFj.mid), whose
  melody track holds two interleaved voices — the score is the top note at each
  onset, transposed E → E♭ to match the recording, 65.5 beats over the sixteen
  bars the anthem is written in. No intro: the recording opens on the melody.

  Škroup died 1862 and Tyl 1856, so the words are public domain, and Czechia is
  the third country to carry them. Only the first of the song's two stanzas —
  § 7 of the act adopting the anthem says the anthem *is* that stanza.

  `tools/fetch-lyrics.py` is back, rebuilt around an allowlist instead of the
  blocklist the README had been describing to a script that was no longer in the
  repo. A country it has not been told about is refused, and adding one means
  recording the author's death year, so the reasoning is in the file rather than
  in someone's memory. It also checks the stanza count, which is what catches a
  source page holding a whole poem where the anthem is one verse

- **Greek in Numbers**, 0–15 with its seventeen recordings — sixteen digits plus
  the language-name sound played when you switch to it. Unlike Week, the words
  had to be written: Numbers keys its names by *spoken* language, so nothing was
  there to reuse.

  The neuter forms, which is what Greek counts aloud with — ένα, τρία, τέσσερα
  rather than ένας, τρεις, τέσσερις — and the standard spellings for seven, eight
  and nine (επτά, οκτώ, εννέα) over the colloquial εφτά, οχτώ, εννιά

- **Greek and Turkish are spoken in Week**, taking it from six sound languages
  to eight. Neither needed a translation: Week keys its day names by *interface*
  language, and both have been interface languages all along, so Κυριακή and
  Pazar were already written for every day — only the fourteen recordings were
  missing. Athina and Emel, the voices the sister apps already use.

  That leaves Thai and Simplified Chinese in the same position: names written,
  no audio

- **Hebrew is Week's ninth interface language**, and the week reads
  right-to-left in it. Hebrew was already a *sound* language with a name for
  every day, but could not be selected as the interface, so its `rtl` flag had
  nothing to act on.

  Direction follows the interface language rather than the sound language,
  because the cards are written in the interface language — flipping the board
  for a Hebrew *sound* while the cards still read "Sunday" would lay English
  text out right-to-left. So `?l=he` gives an RTL week with יום ראשון on the
  right, while `?l=en&s=he` stays left-to-right and merely speaks Hebrew.

  This also removes a dead `rtl` field from Week's `LANGUAGE_DEFS`: it was set on
  Arabic and read by nothing, since the only consumer looks at `UI_LANGUAGES`.
  Hebrew missing it there looked like an oversight and was really a symptom

### Changed

- **Colors' codes now name a step on a ladder rather than a CSS shorthand.** A
  code is still three digits, one per channel, but each digit is expanded by
  `cssColor` instead of by the browser:

  | digit | `0` | `4` | `8` | `c` | `f` |
  | --- | --- | --- | --- | --- | --- |
  | channel | `00` | `40` | `80` | `BF` | `FF` |

  CSS's own shorthand repeats each digit, so it can only reach `00`, `44`, `88`,
  `CC`, `FF`. Half intensity came out as `77` (119) rather than `80` (128), which
  is why grey was `#777777` and read faintly warm, and why violet could only
  approximate the `#8000FF` it was asked for. The palette now hits violet and
  purple exactly, and lands teal and grey on the CSS-named `#008080` and
  `#808080`.

  Seven codes change to say the same thing on the new ladder — `077`→`088`,
  `707`→`808`, `70f`→`80f`, `730`→`840`, `777`→`888`, `f70`→`f80`, `f7b`→`f8c` —
  and the other eight are untouched, being made only of `0` and `f`. The colours
  themselves shift by 9 to 13 out of 255 where a `7` or `3` was involved, which is
  not visible side by side.

  Those seven codes are the URL value, the sound file name and the settings key at
  once, so a link naming one of them stops matching. Because an unusable parameter
  is ignored rather than applied, `?i=707` opens the full palette rather than a
  broken one, and saved hidden-colour and random-order entries fall back to
  defaults the same way

- **Apps import the shared packages directly, and import blocks are grouped.**
  Extracting `packages/` in 0.19.0 left a one-line re-export at each old path so
  that existing `from './useGame'` imports kept working. That was scaffolding for
  the move, and it outlived the move: fifteen files — `featureFlags.ts`,
  `useGame.ts` and `useFitText.ts`, byte-identical across all five apps — whose
  only content was a re-export. Both routes to the same code were in use, so
  reading an import no longer told you whether it led to app code or shared code.
  They are gone; imports now name the package.

  `audioCache.ts` stays, because it is not a re-export: it passes a per-app
  database name, so one app's 🗑️ cannot clear another's sounds on localhost.

  Import blocks are now ordered stylesheet, external, `@sawt/*`, local, with a
  blank line between groups — previously the workspace packages sat interleaved
  among the local imports in every app

- **Arabic numbers are one voice again, and ten finally says ʿasharah.** The whole
  0–15 run is regenerated with Edge's Hamed — Saudi, formal MSA, the voice Flags
  already uses for country names — replacing the ttsfree recordings for 0–10 and
  the Syrian voice used for 11–12, so the speaker no longer changes part-way
  through counting.

  Ten needed more than a new voice. A final ة is silent in Arabic pause position,
  so عشرة was read as its bare stem ʿashr — masculine to the ear, in the one place
  the number's gender is the whole point. It is now synthesized from عَشَرَةَ while
  the screen still shows عشرة, the same label-versus-pronunciation split Flags uses
  for جَبَل طَارِق. `tools/regen-audio.py` records the voice and that override, and
  reads the words from `src/digits/` so the audio cannot drift from the labels.

  Do not try to verify these files with a checksum: Edge is not deterministic and
  returns a different recording for the same text on every call

- **Colors' purple swatch was named after violet in three languages, and is not violet.**
  It held بنفسجي, Фіолетовий and סגול — each of which names `#8000FF`, a
  blue-leaning spectral violet the palette did not contain until violet was added.
  This swatch is `#800080`, non-spectral purple, so it now reads أرجواني, Пурпуровий and ארגמן,
  and the violet words moved to the swatch they describe. The five affected
  recordings were redone, since a label that disagrees with its sound would break
  the guessing game in exactly those languages.

  German and Swedish were already right and are unchanged: *Lila* is what anyone
  calls `#800080`, while *Purpur* is redder and more literary, and *Violett* was
  free for violet without moving anything. English "purple" simply spans both, which is
  why the mismatch went unnoticed — it is only visible from the other five
  languages. Found while checking what to call magenta, which is a third colour
  again

- **The browser's languages now decide the interface language only, and nothing
  starts hidden.** Week, Numbers, Flags and Colors used to read
  `navigator.languages` and hide every spoken language not in it. A visitor whose
  browser said `en-US` opened Numbers with ten of its eleven languages hidden —
  the app arriving mostly switched off, with no hint that there was more behind
  the settings panel. That is exactly backwards: a browser language list says
  which languages someone *reads*, which is a fair guess for the interface and a
  poor one for what they came to hear. Someone learning Arabic keeps their
  browser in Swedish.

  So the browser is matched against the interface languages only — its primary
  language, then the rest of its list, then English — and every spoken language is
  visible from the first visit. The selected sound follows the interface language
  when we have sounds for it (Swedish interface, Swedish sound) and falls back to
  English otherwise, so a Thai or Greek interface starts on English rather than
  something arbitrary. `preferredLanguage` is renamed `preferredSound` to say what
  it now picks.

  Anthem needed no change and is why the shape was already known to work: its
  sound is a *rendering* (🎺 instrument, 🎤 vocal, 🎼 notes, 🥁 intro), not a
  language, so it never had a spoken-language list for the browser to filter. It
  also lacked a fourth fallback step the other four carried, in which
  `preferredUiLanguage` consulted the *sound* list before settling on English —
  now removed, since it would otherwise have recursed through the new
  `preferredSound`

- **Renamed the sort modes to `code` / `name` / `random` everywhere.** Flags
  spelled by-code `iso` and Colors `code`, and both called the name sort `lang`.
  That last name was wrong in two ways: it says "language" when it means "the
  name the app displays", and that name comes from a different axis per app —
  Flags and Colors key their item names by *spoken* language, while Anthem keys
  them by *interface* language and has no per-sound names at all, since its sound
  is a rendering rather than a language. `name` is honest in all three, and each
  app binds it to whichever name it shows

- **Renamed and unified the URL parameters.** They were `f` for countries in both
  Flags and Anthem, `c` for colours, and `l` for the *content* language in four
  apps. `l` now means the *interface* language and `s` carries the sound, so an
  older `?l=en,ar` link sets the interface language instead of the spoken one

- Restructure the numbers app to match its siblings. It was transposed: one file
  per *language* (`src/lang/ar.ts` and so on) each holding a `numbers: string[]`,
  while the digits themselves had no files at all — they were a one-line `.map()`
  in `App.tsx`. Every other app has one file per *item* with the names keyed by
  language.

  There are now thirteen `src/digits/0.ts`…`12.ts`, each a `Digit` with
  `name: Record<Language, string>`, and the spoken languages live in a
  `LANGUAGE_DEFS` array in `App.tsx` exactly as they do in Week, Flags and
  Colors. `ALL_LANGUAGES` no longer means "the items on screen" here and "the
  language axis" everywhere else.

  All 143 words were moved by script and diffed against the originals, so none
  was retyped.

### Fixed

- **On a narrow screen the display clipped its own text, top and bottom.** Once
  the app bar stacked, the spelled-out name lost its ascenders and descenders —
  most visibly in Greek, where δεκατρία has both.

  The stacking rule that gives the display its own full-width row was written
  correctly but placed *before* the `.display` rule it overrides. Equal
  specificity, so source order decided and the base `flex: 1 1 0` won. In a
  column flex container that basis of zero left the display whatever height the
  toolbar had not taken — thirteen pixels for thirty-eight pixels of text,
  centred, so it was cut symmetrically at both ends.

  Moving the media query after the rule fixes it in all five apps, with a comment
  saying why it has to stay there. Verified across the breakpoint at 320, 375,
  480, 700, 759, 761, 900 and 1200 px, in both learn and game mode

- **A mistyped share link could permanently blank an app.** `?f=typo` matched no
  country, so every country was hidden — an empty board with no explanation — and
  because the parameter was merged into the settings object, the next settings
  change wrote that state to localStorage. The app then stayed empty even with the
  parameter removed, until the visitor cleared their site data. Parameters are now
  validated, and one with nothing usable left is ignored

- `sortByCodeOrName` still tested `mode === 'lang'` after the rename. Because
  `mode` is a plain string — deliberately, since it comes from a stored setting —
  TypeScript could not catch it, and the name sort would have silently fallen back
  to code order in both apps. It now accepts `name`, and keeps `lang` as the
  pre-0.20.0 spelling so an existing saved preference is not quietly downgraded

- Move each app's selected-sound `useState` above the effect that reads the URL.
  It was declared below and set from inside, which `react-hooks/immutability`
  flags as accessing a variable before it is declared — three of those errors
  pre-dated this change

## [0.19.0] 2026-08-04
### Added
- `packages/audio-cache` (`@sawt/audio-cache`) — the first shared package. The
  IndexedDB sound cache existed as five near-identical copies of the same 107
  lines; it is now one module, and each app holds a 17-line file naming its own
  database. 535 lines of duplication become 207
- `packages/feature-flags` (`@sawt/feature-flags`) — the `beta: true` gate that
  hides unfinished items from production builds. Three copies whose code was
  byte-identical; only the comment differed, naming a colour, a country or a
  language depending on which app it had been pasted into
- `packages/ui` (`@sawt/ui`) — the game HUD (`GameScore`, `GameActions`) and the
  shrink-to-fit `useFitText` hook, both byte-identical across all five apps
- The landing page shows the repository version in its footer
- `packages/game` (`@sawt/game`) — the game-mode state machine (`useGame`, 231
  lines) and the app-bar segments it drives (`GameScore`, `GameActions`, moved
  here from `@sawt/ui`, which now holds only the generic `useFitText`). `useGame`
  is generic over the prompt type: most apps prompt with a sound-file url, while
  Anthem prompts with a clip that may be a url, a start/end window into a longer
  recording, or a score synthesized live with no file at all. An optional
  `urlsOf` says which files a prompt needs cached, defaulting to the prompt
  itself when it is a url and letting Anthem return none for a score
- `packages/order` (`@sawt/order`) — board ordering: `shuffle` (three verbatim
  copies) and `sortByCodeOrName`, which replaces Flags' `sortCountries` and
  Colors' `sortColors`. Those two had identical fourteen-line bodies differing
  only in a type name. It takes the name through an accessor rather than a shared
  item shape, because each app's `name` is `Record<Language, string>` over its
  own language union and cannot satisfy a common constraint — and it treats the
  by-code mode as the default branch, since Flags spells it `iso` and Colors
  `code`

  Each app keeps a two- or three-line re-export at the old path, so every
  existing `from './GameHud'` / `'./featureFlags'` / `'./useFitText'` import is
  untouched. `index.tsx` is deliberately **not** shared: it imports `./App` and
  `./index.css`, and is the entry point named in each `index.html`

### Fixed
- **Anthem was writing its cached sounds to a database called `flags-audio`.**
  Its `audioCache.ts` was copied from Flags and the name never changed, so
  during development — where every app runs on localhost and therefore shares an
  origin — Anthem and Flags shared one cache: the 🔊 count showed the other
  app's files and 🗑️ cleared them. In production the apps sit on separate
  subdomains, so they were separate origins and never actually collided. Anthem
  now uses `anthem-audio`, which means its visitors re-download their cached
  anthems once

### Changed
- Lint and typecheck now cover `packages/` as well as `apps/`, and the root
  `build` script skips workspaces with nothing to build (packages ship
  TypeScript source, which Vite transpiles — there is no build step)

## [0.18.0] 2026-08-03
### Added
- **Bring the five learning apps together in one npm workspace.** Week, Flags,
  Colors, Numbers and Anthem each lived in their own repository; they now sit
  side by side in `apps/`, sharing one install and one toolchain. A single
  `node_modules` at the root serves every app: ~63 MB, against ~325 MB when the
  five were separate checkouts
- A landing page (`apps/home`) for www.sawt.info, with a button per app linking
  to its subdomain. Each button carries that app's own favicon, so the mark on
  the button matches the browser tab after you arrive
- ESLint at the workspace root — one flat config for every app, with
  `npm run lint` and `npm run lint:fix`. It enforces the existing house style
  (tabs, single quotes, no semicolons) rather than imposing a new one, and adds
  `react-hooks` correctness checks on top of `typescript-eslint`

### Changed
- **One version for the whole repository.** The apps previously versioned
  independently, which made sense as five repositories and stopped making sense
  as one. Everything moved to a shared number, including the landing page and
  the workspace root
- Rename Arqaam to Numbers, matching the sister projects' plain English names:
  the folder is `apps/numbers`, the package is `numbers`, and it deploys to
  numbers.sawt.info. The localStorage key (`numbers:settings`) and the IndexedDB
  cache (`numbers-audio`) are renamed with it, so a visitor's saved settings and
  cached sounds start fresh — no migration needed, since the new subdomain is a
  different origin anyway

### Fixed
- `useGame` read a ref and called `Date.now()` during render
  (`elapsedMs: (endedAt ?? Date.now()) - roundStart.current`), which React 19
  flags as unsafe: a render that reads a ref produces a value React does not
  know to re-render for. The second-tick `useState` that already existed as a
  dummy counter now holds the clock value itself, so `elapsedMs` is a pure read
  of state. Fixed in all five apps
- Delete a stale 2.8 MB Create React App build that had been sitting in the
  numbers app since before its move to Vite. It was gitignored where it came
  from, so it never reached a commit — but it accounted for 832 of the 1109
  problems the first ESLint run reported
- Correct the root `.gitignore`: `/build` is anchored to the repository root and
  would not have caught an app-level `build/`
- Convert the last Create React App leftovers to the house style. Every
  `index.tsx`, every `reportWebVitals.ts` and the numbers app's `src/lang/*.ts`
  were still on two-space indentation with semicolons
- Correct each app's README, which had drifted from the code over the previous
  cycle:
  - all five described ✋ stop and 🔄 restart as separate buttons; they were
    merged into one ⏹️/▶️ control in 0.17.0
  - week described two language dropdowns (👁️ display and 🗣️ sound); there is
    one sound dropdown, and the card faces follow the interface language
  - flags listed 30 countries against 45, still documented the removed 🎺 anthem
    option, and credited the Arabic voice as Amany after the set was re-recorded
    with Hamed
  - numbers said "zero to ten" when it goes to twelve, and its version badge
    pointed at the old 0.16.0 branch
  - colors was missing Ukrainian and Hebrew from its language list
  - anthem listed 10 countries against 14 live plus 19 beta, called 🎤 "Vocal"
    rather than "Solo vocal", and named six interface languages instead of eight

### Removed
- The five original repositories are archived and read-only. They keep the
  history up to the move; each carries a notice pointing here
