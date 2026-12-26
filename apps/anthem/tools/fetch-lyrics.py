#!/usr/bin/env python3
"""
Fetch an anthem's words from Wikisource into public/lyrics/<code>/<language>.txt.

    python3 tools/fetch-lyrics.py cz          # write it
    python3 tools/fetch-lyrics.py cz --dry    # fetch and report, write nothing
    python3 tools/fetch-lyrics.py --list      # what is configured, and why it is allowed

Until 0.60.0 only words old enough to be public domain belonged in this repo;
since then words still in their poet's term are carried by choice, as anthem sites
carry them (see the app's README). Either way the term is looked up and written
down. Rather than keep a blocklist — which fails open, since a country nobody
thought about would sail through — SOURCES is an allowlist and every entry must
carry `pd`, a note naming the author and their death year, or saying plainly that
the words are in term and carried by choice. A country that is not listed is
refused, so adding one means looking the term up.

The fetcher also checks the stanza count it gets back. Several of these pages hold
a whole poem when the anthem is only its first stanza, and the Czech act says so
explicitly: "Státní hymnu tvoří první sloka písně" — the anthem is the first
stanza. Getting that wrong would put three verses on screen where the country
sings one.
"""
import argparse
import html
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LYRICS = ROOT / 'public' / 'lyrics'
UA = 'sawt-anthem/0.20 (https://github.com/amerharb/sawt)'

SOURCES = {
	'lu': {
		'lang': 'lb',
		'wiki': 'lb',
		'site': 'wikipedia',
		'page': 'Ons Heemecht',
		'section': 'Gesangstext',
		'bare_lines': True,
		# the law of 27 July 1993 names the first and the fourth stanza as the
		# anthem. The article prints them as sung — the closing two lines of
		# each repeat — among seven stanzas including later additions
		'take': [[1, 10], [27, 36]],
		'stanzas': 2,
		'pd': 'words Michel Lentz, died 1893; music Jean Antoine Zinnen, died 1898',
	},
	'it': {
		'lang': 'it',
		'wiki': 'it',
		# the whole poem as one 55-line <poem> block; protocol sings the first
		# stanza and the Stringiamci refrain, which `take` carves out
		'page': 'Canto nazionale',
		'take': [[1, 8], [9, 11]],
		'stanzas': 2,
		'pd': 'words Goffredo Mameli, died 1849; music Michele Novaro, died 1885',
	},
	'dk': {
		'lang': 'da',
		'wiki': 'da',
		'page': 'Der er et yndigt land',
		# the verse sits as bare lines between two infobox templates, no <poem>
		'bare_lines': True,
		# the page carries the shortened four-stanza form that is sung, not
		# Oehlenschläger's original twelve
		'stanzas': 4,
		'expect_lines': 6,
		'pd': 'words Adam Oehlenschläger, died 1850; music Hans Ernst Krøyer, died 1879',
	},
	'eg': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page in any language; the English article carries the Arabic
		# original as its first <poem>, followed by transliteration and translations
		'site': 'wikipedia',
		'page': 'Biladi, Biladi, Biladi',
		'poem': 0,
		# stanzas are uneven here (5, 5, 1, 5, 1, 5, 1) because the refrain line is
		# set apart, so there is no uniform line count to check against
		'pd': ('words Younis al-Qadi, died 1969; music Sayed Darwish, died 1923. '
		       'Egypt is life + 50 under Law 82/2002 art. 160, not life + 70, so the '
		       'words entered the public domain in 2020'),
	},
	'tn': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page; ar.wikipedia sets the words in a {{أبيات}} template with
		# both hemistichs on one line, which this reader cannot take apart. The
		# English article carries the Arabic as its first <poem>: the chorus, then
		# three numbered stanzas with template debris between them
		'site': 'wikipedia',
		'page': 'Humat al-Hima',
		'poem': 0,
		# the anthem as sung — schools, ceremonies, the national teams — is the
		# chorus, Echebbi's stanza, and the chorus again (ar.wikipedia, "الفقرة
		# الرئيسية"; en.wikipedia's "short version"). `take` carves those out of
		# the flat line list, skipping the chorus label, the stanza numbers and the
		# stray braces
		'take': [[2, 5], [27, 30], [2, 5]],
		'stanzas': 3,
		'expect_lines': 4,
		'pd': ('words Mostafa Saadeq Al-Rafe\'ie, died 1937, and Aboul-Qacem Echebbi, '
		       'died 1934; both out of copyright since 2007'),
	},
	'va:it': {
		'lang': 'it',
		'wiki': 'en',
		# no Wikisource page in any language; the English article carries both official
		# texts, the Italian as its first <poem>
		'site': 'wikipedia',
		'page': 'Pontifical Hymn',
		'poem': 0,
		# Allegra's 1949 words: two four-line stanzas, a two-line turn, then the
		# 'Salve, Salve Roma' refrain twice
		'take': [[1, 4], [5, 8], [9, 10], [11, 14], [15, 18]],
		'stanzas': 5,
		'pd': ('official texts of the Vatican State, which the project treats as public domain; Antonio Allegra died 1969 and Raffaello Lavagna 2015, so the usual life-plus-seventy count would not expire until 2040 and 2086'),
	},
	'va:la': {
		'lang': 'la',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'Pontifical Hymn',
		# the fifth <poem> is the Latin as sung now — a shortened form of Lavagna's
		# 1991 text, which the article prints separately with its choir-part
		# directions (Vox acuta, Vox media) written into the verse
		'poem': 4,
		'take': [[1, 4], [5, 6], [7, 8], [9, 12], [13, 13]],
		'stanzas': 5,
		'pd': ('official texts of the Vatican State, which the project treats as public domain; Antonio Allegra died 1969 and Raffaello Lavagna 2015, so the usual life-plus-seventy count would not expire until 2040 and 2086'),
	},
	'pl': {
		'lang': 'pl',
		'wiki': 'en',
		# pl.wikisource sets the text in a two-column table (Wybicki's 1797 spelling
		# beside the current one) that this reader cannot take apart; the English
		# article carries the current official text as its first <poem>
		'site': 'wikipedia',
		'page': 'Poland Is Not Yet Lost',
		'poem': 0,
		# the anthem is the first stanza and the refrain. The block numbers its
		# stanzas — 'I', 'Refren:' — so `take` carves the eight verse lines out
		# from between the labels; the 𝄆 𝄇 around the refrain are stripped with
		# the other repeat marks
		'take': [[2, 5], [7, 10]],
		'stanzas': 2,
		'expect_lines': 4,
		'pd': 'words Józef Wybicki, died 1822; the melody is an anonymous 18th-century mazurka',
	},
	'ru': {
		'lang': 'ru',
		'wiki': 'en',
		'site': 'wikipedia',
		# the English article's first <poem> is the Cyrillic text: the first verse,
		# the chorus under a "Припев:" label, then the second and third verses
		# with only the label after each. Annex 2 of the anthem law prints the
		# chorus in full after every verse, which `take` writes out
		'page': 'National anthem of Russia',
		'poem': 0,
		'take': [[1, 4], [6, 9], [10, 13], [6, 9], [15, 18], [6, 9]],
		'stanzas': 6,
		'expect_lines': 4,
		'pd': ('NOT an author-death-year claim. Sergey Mikhalkov wrote the words of '
		       '2000 and died in 2009; Alexander Alexandrov, the composer, died in '
		       '1946. The ground is Russian law: the anthem is an official state '
		       'symbol (federal constitutional law 3-FKZ of 2000, article 2), its words '
		       'are set out in that law\'s annex 2, and article 1259(6) of the Civil '
		       'Code leaves official state symbols outside copyright. Where the term '
		       'is life plus seventy, Mikhalkov\'s words are protected until the end '
		       'of 2079, and they are carried there by choice, as since 0.60.0'),
	},
	'uz': {
		'lang': 'uz',
		'wiki': 'en',
		# the English article's first <poem> is the Latin-script text: the first
		# verse, the chorus under a "Naqarot:" label, then the second verse with
		# only the label after it. The chorus is sung after each verse, which
		# `take` writes out
		'site': 'wikipedia',
		'page': 'State Anthem of Uzbekistan',
		'poem': 0,
		'take': [[1, 4], [6, 9], [10, 13], [6, 9]],
		'stanzas': 4,
		'expect_lines': 4,
		'pd': ('NOT an author-death-year claim. Abdulla Oripov wrote the words and '
		       'died in 2016; Mutal Burhonov, the composer, died in 2002. The ground '
		       'is Uzbek law: the anthem is a state symbol (law 768-XII of 1992, '
		       'article 2), and article 8 of the copyright law leaves official '
		       'state symbols outside copyright. Where the term is life plus '
		       'seventy, Oripov\'s words are protected until the end of 2086, and '
		       'they are carried there by choice, as since 0.60.0'),
	},
	'ua': {
		'lang': 'uk',
		'wiki': 'en',
		# uk.wikisource carries Chubynsky's 1862 poem in its period spelling and in
		# several printings; what the law of 6 March 2003 made the anthem is a
		# shortened, slightly reworded first stanza, and the English article prints
		# exactly that as its first <poem>
		'site': 'wikipedia',
		'page': 'National anthem of Ukraine',
		'poem': 0,
		# four lines and a two-line refrain — uneven, so no `expect_lines` to
		# check against; the 𝄆 𝄇 around the refrain go with the other repeat marks
		'take': [[1, 4], [5, 6]],
		'stanzas': 2,
		'pd': ('words Pavlo Chubynsky, died 1884; music Mykhailo Verbytsky, died 1870. '
		       'The 2003 wording is a state symbol, which Ukrainian copyright law does '
		       'not protect'),
	},
	'pt': {
		'lang': 'pt',
		'wiki': 'en',
		# no Wikisource page; the English article carries all three stanzas and the
		# chorus as its first <poem>, numbered I II III
		'site': 'wikipedia',
		'page': 'A Portuguesa',
		'poem': 0,
		# protocol sings the first stanza and the chorus — eight lines and five,
		# uneven, so there is no line count to check against
		'take': [[2, 9], [11, 15]],
		'stanzas': 2,
		'pd': 'words Henrique Lopes de Mendonça, died 1931; music Alfredo Keil, died 1907',
	},
	'no': {
		'lang': 'no',
		'wiki': 'en',
		# no.wikisource has the poem across several printings in period spelling;
		# the English article carries the modern text as its first <poem>, all
		# eight stanzas of eight lines
		'site': 'wikipedia',
		'page': 'Ja, vi elsker dette landet',
		'poem': 0,
		# custom sings the first stanza and the last two; the app carries the
		# first, which is the one nobody argues about, and which is what the
		# other countries here carry
		'take': [[1, 8]],
		'stanzas': 1,
		'expect_lines': 8,
		'pd': 'words Bjørnstjerne Bjørnson, died 1910; music Rikard Nordraak, died 1866',
	},
	'ht': {
		'lang': 'fr',
		'wiki': 'en',
		# the English article carries the official French as its first <poem>,
		# all five stanzas of eight lines
		'site': 'wikipedia',
		'page': 'La Dessalinienne',
		'poem': 0,
		# the anthem is ordinarily sung as its first stanza, as the band plays it
		# once; a longer performance adds the fifth. The constitution names the
		# anthem but sets no stanza count
		'take': [[1, 8]],
		'stanzas': 1,
		'expect_lines': 8,
		'pd': 'words Justin Lhérisson, died 1907; music Nicolas Geffrard, died 1930',
	},
	'ir': {
		'lang': 'fa',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'National Anthem of Iran',
		'poem': 0,
		# seven lines, and unusually the whole anthem — there is no second stanza
		# and no refrain to carve out
		'stanzas': 1,
		'pd': ('NOT an author-death-year claim, and the only entry here that is not. '
		       'Sayed Bagheri wrote the words in 1989 and no death date is published '
		       'for him, so the usual count cannot be made. The ground instead is '
		       'article 16 of Iran\'s 1970 act: a work belonging to a legal entity is '
		       'protected for thirty years from publication, and the anthem was '
		       'adopted in 1990. That is the same ground on which Wikimedia Commons '
		       'hosts the recording this app already ships. It is weaker than a dead '
		       'poet — if the words are Bagheri\'s own rather than the state\'s, the '
		       'term is his life plus fifty and this claim fails — so it is written '
		       'out here rather than waved at.'),
	},
	'jp': {
		'lang': 'ja',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'Kimigayo',
		# the first <poem> is the poem in kanji; the second is the same in
		# hiragana, which is a reading aid rather than the text
		'poem': 0,
		'stanzas': 1,
		'expect_lines': 5,
		'pd': ('a waka by an unnamed poet, collected in the Kokin Wakashū around '
		       '920 — no death year to look up and none needed, these being the '
		       'oldest words of any national anthem'),
	},
	'ca:en': {
		'lang': 'en',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'O Canada',
		# the first <poem> is the English text, the second the French; each opens
		# with a label line the `take` steps over
		'poem': 0,
		'take': [[2, 10]],
		'stanzas': 1,
		'expect_lines': 9,
		'pd': ('words Robert Stanley Weir, died 1926; music Calixa Lavallée, died '
		       '1891. The third line was changed from "in all thy sons command" to '
		       '"in all of us command" by an Act of Parliament in 2018, and an act '
		       'is not somebody\'s copyright'),
	},
	'ca:fr': {
		'lang': 'fr',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'O Canada',
		'poem': 1,
		'take': [[2, 10]],
		'stanzas': 1,
		'expect_lines': 9,
		'pd': 'words Adolphe-Basile Routhier, died 1920; music Calixa Lavallée, died 1891',
	},
	'in': {
		'lang': 'bn',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'Jana Gana Mana',
		# the article sets the anthem three ways — Tagore's Bengali, a Latin
		# transliteration and an IPA reading. The first is the text; the other two
		# are aids to pronouncing it. The "Official lyrics" section below it is the
		# same words in Devanagari, set in a table rather than a <poem>
		'section': 'Original Bengali composition',
		'poem': 0,
		'stanzas': 1,
		'expect_lines': 7,
		'pd': ('words and music Rabindranath Tagore, died 1941 — like Indonesia, '
		       'one man wrote both, so a single death year settles the anthem. '
		       'India\'s term is life plus sixty, so it has been free since 2002, '
		       'and free on the longer life-plus-seventy reckoning since 2012'),
	},
	'ad': {
		'lang': 'ca',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'El gran Carlemany',
		# the first <poem> is the Catalan; the three after it are an IPA reading and
		# Spanish and French translations. Three stanzas of four lines, and the
		# nested footnotes on "em" and "dos" — each an efn wrapping a lang wrapping
		# a wiktionary link, with citations inside — come out clean
		'poem': 0,
		'stanzas': 3,
		'expect_lines': 4,
		'pd': ('words Joan Benlloch i Vivó, died 1926; music Enric Marfany Bons, '
		       'died 1942'),
	},
	'nz:mi': {
		'lang': 'mi',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'God Defend New Zealand',
		# the article alternates the two languages verse by verse: <poem> 0 is the
		# English first verse, 1 the Māori, 2 its IPA and 3 a literal translation.
		# What is sung at an occasion is the Māori verse and then the English one,
		# so those two are what is kept
		'poem': 1,
		'stanzas': 1,
		'expect_lines': 8,
		'pd': ('Māori words Thomas Henry Smith, died 1907; music John Joseph Woods, '
		       'died 1934'),
	},
	'nz:en': {
		'lang': 'en',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'God Defend New Zealand',
		'poem': 0,
		'stanzas': 1,
		'expect_lines': 8,
		'pd': ('words Thomas Bracken, died 1898; music John Joseph Woods, died '
		       '1934'),
	},
	'lr': {
		'lang': 'en',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'All Hail, Liberia, Hail!',
		# one <poem> holding both stanzas behind bold numerals the `take` steps
		# over. The 𝄆 𝄇 signs come out as usual; the lines they mark are already
		# written twice where they are sung twice
		'take': [[2, 15], [17, 30]],
		'stanzas': 2,
		'expect_lines': 14,
		'pd': ('words Daniel Bashiel Warner, died 1880; music Olmstead Luca, died '
		       '1869. Warner was Liberia\'s third president and wrote them before '
		       'taking office'),
	},
	'pe': {
		'lang': 'es',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'National Anthem of Peru',
		# the "Official lyrics" section holds the words as they are sung, Spanish
		# first then an English translation. What Peru sings is the chorus and the
		# stanza the article numbers VII "(el antiguo sexto verso)" — ordered by
		# the Ministry of Defence in 2009 in place of the familiar "Largo tiempo
		# el peruano oprimido", which Torre Ugarte did not write.
		#
		# Taken from here rather than es.wikisource, which has the cleaner poem but
		# opens this stanza "En sus cima", a slip for "En su cima" that both
		# Wikipedias get right. The repeated half-lines are kept because they are
		# what is sung; only the 𝄆 𝄇 signs come out.
		'section': 'Official lyrics',
		'poem': 0,
		'take': [[2, 9], [11, 21]],
		'stanzas': 2,
		'pd': ('words José de la Torre Ugarte, died 1831; music José Bernardo '
		       'Alcedo, died 1878 — the earliest pair of death years in this file'),
	},
	'id': {
		'lang': 'id',
		'wiki': 'id',
		'site': 'wikipedia',
		'page': 'Indonesia Raya',
		# three <poem> blocks, the same words in three spellings: the 1928
		# original, the Soewandi of 1947, and the modern one, which is the third
		# and the only one that matches the score's own underlay. Stanza I and the
		# refrain are what the recordings play, and what `take` carves out — the
		# other two stanzas are sung only in the three-stanza recordings
		'poem': 2,
		'take': [[2, 15], [47, 52]],
		'stanzas': 2,
		'pd': ('words and music Wage Rudolf Supratman, died 1938 — the same man '
		       'wrote both, so one death year settles the whole anthem. Published '
		       '1928, which puts it out in the United States as well'),
	},
	'to': {
		'lang': 'to',
		# multilingual Wikisource, wikisource.org, which answers on www. too. Its
		# <poem> has the words in modern spelling as two quatrains, one straight
		# apostrophe among the ʻ; the English article's has them as {{okina}}
		# templates, which the reader below would cut lines at. The anthem is
		# the one eight-line stanza of Schedule 1 of the National Anthem of
		# Tonga Act (Act 25 of 1973, Cap. 60), so `take` joins the two. The file
		# on disk is the act's text as the 1988 revised edition sets it, its
		# apostrophes written ʻ — shaped by hand, like Puerto Rico's, so this
		# refuses to overwrite it
		'wiki': 'www',
		'page': 'Ko e fasi ʻo e tuʻi ʻo e ʻOtu Tonga',
		'poem': 0,
		'take': [[1, 8]],
		'stanzas': 1,
		'expect_lines': 8,
		'pd': 'words Prince ʻUelingatoni Ngū Tupoumālohi, died 1885; music Karl Gustavus Schmitt, died 1900',
	},
	'au': {
		'lang': 'en',
		'wiki': 'en',
		'site': 'wikipedia',
		'page': 'Advance Australia Fair',
		# the official anthem is two stanzas, and the article sets them as two
		# <poem> blocks side by side, each opening with a bold numeral the `take`
		# steps over. Both blocks are wanted, so `poem` is a list
		'poem': [0, 1],
		'take': [[2, 11], [13, 22]],
		'stanzas': 2,
		'expect_lines': 10,
		'pd': ('words Peter Dodds McCormick, died 1916. The official text is his, '
		       'twice amended by the state that adopted it — "Australia\'s sons" '
		       'became "Australians all" on adoption in 1984, and "young" became '
		       '"one" by proclamation in 2021 — and neither amendment is somebody\'s '
		       'copyright, the same ground as Canada\'s 2018 Act above'),
	},
	'nl': {
		'lang': 'nl',
		'wiki': 'nl',
		# nl.wikisource sets the fifteen stanzas in a two-column table (1932 spelling
		# beside the 1581 original), which this reader cannot take apart; the
		# Wikipedia article carries the same 1932 text as its first <poem> block
		'site': 'wikipedia',
		'page': 'Wilhelmus',
		'poem': 0,
		# every stanza in that block opens with a bold heading line — '''Eerste
		# couplet''' — which survives the markup strip as a ninth line; `take`
		# carves the eight verse lines of the first stanza out from under it.
		# The anthem is that first stanza; custom sometimes adds the sixth, and
		# the other thirteen are the poem, not the anthem
		'take': [[2, 9]],
		'stanzas': 1,
		'expect_lines': 8,
		'pd': ('words 1568–1572, attributed to Philips of Marnix, died 1598, or Dirck '
		       'Coornhert, died 1590 — public domain whoever wrote them; the tune is a '
		       '1568 contrafactum set by Adriaen Valerius, died 1625'),
	},
	'fr': {
		'lang': 'fr',
		'wiki': 'fr',
		# fr.wikisource transcludes this from a DjVu scan, so its raw wikitext holds
		# no verse; the Wikipedia article has it inline instead
		'site': 'wikipedia',
		'page': 'La Marseillaise',
		# what is actually sung: the first verse, then the refrain. The article carries
		# all seven verses in separate blocks; the other six are not the anthem.
		'poem': [0, 1],
		'stanzas': 2,
		'pd': 'words and music Claude Joseph Rouget de Lisle, died 1836',
	},
	'cz': {
		'lang': 'cs',
		'wiki': 'cs',
		# The act that adopts the anthem prints it in Příloha 6; a cleaner-looking
		# page exists at "Kde domov můj" but is a disambiguation list, and the other
		# targets on it are different poems that share the title.
		'page': 'Zákon o státních symbolech České republiky',
		'section': 'Příloha 6',
		# § 7: "Státní hymnu tvoří první sloka písně" — the song has two stanzas,
		# the anthem is the first
		'stanzas': 1,
		'expect_lines': 7,
		'pd': 'words Josef Kajetán Tyl, died 1856; music František Škroup, died 1862',
	},
	'fi:fi': {
		'lang': 'fi',
		'wiki': 'fi',
		'site': 'wikisource',
		'page': 'Maamme',
		# the page sets the whole poem as colon-indented bare lines, each stanza
		# under a '''N.''' label and the lot under a four-line note on how the anthem
		# is sung: stanzas 1 and 11, with lines 3–6 of each repeated. The labels
		# and the note are stepped over; the repeat is a matter of performance and
		# the file keeps the six lines once, as the page prints them
		'bare_lines': True,
		'take': [[7, 12], [77, 82]],
		'stanzas': 2,
		'expect_lines': 6,
		'pd': ('Finnish words Paavo Cajander, died 1913, reworking Julius Krohn\'s 1867 '
		       'version, died 1888; the original Swedish is Johan Ludvig Runeberg\'s, died '
		       '1877; music Fredrik Pacius, died 1891'),
	},
	'fi:sv': {
		'lang': 'sv',
		'wiki': 'sv',
		'site': 'wikisource',
		'page': 'Vårt land',
		# one <poem> block, the eleven stanzas blank-line separated; the anthem is
		# the first and the last, as the page's own note says
		'poem': 0,
		'take': [[1, 6], [61, 66]],
		'stanzas': 2,
		'expect_lines': 6,
		'pd': 'words Johan Ludvig Runeberg, died 1877; music Fredrik Pacius, died 1891',
	},
	'ie:ga': {
		'lang': 'ga',
		'wiki': 'en',
		# the anthem is the chorus alone, in Irish. Wikisource has Ó Rinn's text
		# in its first, Munster spelling (fé gheall, fé mhóid); the English
		# article's first <poem> is the chorus as the Department of the Taoiseach
		# prints it, in the standard spelling (faoi gheall) the sheets have too
		'site': 'wikipedia',
		'page': 'Amhrán na bhFiann',
		'poem': 0,
		'stanzas': 1,
		'expect_lines': 11,
		'pd': ('Irish words Liam Ó Rinn, died 1943, printed 1923; music Patrick Heeney, '
		       'died 1911, and Peadar Kearney, died 1942'),
	},
	'ie:en': {
		'lang': 'en',
		'wiki': 'en',
		# Kearney's English chorus, the original the Irish was made from, set out
		# in the same eleven lines as the Irish — the article's third <poem>, the
		# second being the Irish in IPA
		'site': 'wikipedia',
		'page': 'Amhrán na bhFiann',
		'poem': 2,
		'stanzas': 1,
		'expect_lines': 11,
		'pd': 'words Peadar Kearney, died 1942, printed 1912; music Patrick Heeney, died 1911',
	},
	'br': {
		'lang': 'pt',
		'wiki': 'pt',
		'site': 'wikisource',
		'page': 'Hino Nacional Brasileiro',
		# one <poem> block: the two parts under ;I and ;II definition-list labels,
		# each part five stanzas of 4·4·3·4·3 lines and then the chorus of 4·4
		# under a bold 'Coro' line. The labels are stepped over; the fourteen
		# stanzas are kept as the page prints them, chorus included each time,
		# because that is what is sung
		'poem': 0,
		'take': [[2, 5], [6, 9], [10, 12], [13, 16], [17, 19], [21, 24], [25, 28],
		         [30, 33], [34, 37], [38, 40], [41, 44], [45, 47], [49, 52], [53, 56]],
		'stanzas': 14,
		'pd': ('words Joaquim Osório Duque-Estrada, died 1927 — and the state bought '
		       'his rights outright in 1922, the year it adopted them; music Francisco '
		       'Manuel da Silva, died 1865'),
	},
	'mx': {
		'lang': 'es',
		'wiki': 'es',
		'site': 'wikisource',
		'page': 'Himno Nacional Mexicano',
		# the official text as article 57 of the 1984 law fixes it, which the page
		# cites: the chorus and four stanzas (the poem's I, V, VI and X, renumbered
		# I–IV), each stanza printed as two quatrains, with 'CORO' markers between
		# and the chorus written out again at the end. The text sits in the
		# `Texto=` parameter of a {{Himno}} template, as colon-indented bare lines
		# under bold labels; the labels and markers are stepped over and the ten
		# quatrains kept as printed — chorus, four stanzas, chorus
		'template_param': 'Texto',
		'bare_lines': True,
		'take': [[2, 5], [7, 10], [11, 14], [17, 20], [21, 24], [27, 30], [31, 34],
		         [37, 40], [41, 44], [46, 49]],
		'stanzas': 10,
		'expect_lines': 4,
		'pd': ('words Francisco González Bocanegra, died 1861; music Jaime Nunó, died '
		       '1908. Mexico\'s law reserves the state a say over how the anthem is '
		       'used, not a copyright: its authors have been dead for well over a century'),
	},
	'ar': {
		'lang': 'es',
		'wiki': 'es',
		'site': 'wikipedia',
		'page': 'Himno Nacional Argentino',
		# the words as sung since the decree of 1900 — the first quatrain, the last,
		# and the chorus — in the spelling of the 1944 decree's text, set in a
		# {{cquote}} under this heading with the repeats written out and marked
		# "(bis)" and "(tris)". Wikisource has only the 1813 poem entire, in the
		# 1894 book's spelling (Oid, á, Ó), so the encyclopedia's official text is
		# the source here. The four label lines at the top are stepped over
		'section': 'Letra posterior al año 1900',
		'template': 'cquote',
		'bare_lines': True,
		'strip': [r'\s*\((?:bis|tris)\)\.?$'],
		'take': [[5, 8], [9, 12], [13, 14], [15, 16], [18, 19], [20, 21]],
		'stanzas': 6,
		'pd': ('words Vicente López y Planes, died 1856; music Blas Parera, died 1840, '
		       'in Juan Pedro Esnaola\'s arrangement of 1860 — he died 1878'),
	},
	'hu': {
		'lang': 'hu',
		'wiki': 'hu',
		# "Himnusz" alone is a disambiguation page, and "Hymnus" is a different poem
		# altogether — Vörösmarty's. Only the qualified title is Kölcsey's.
		'page': 'Himnusz (Kölcsey Ferenc)',
		# the poem runs to eight stanzas; Hungary sings the first, as with the Czech
		# anthem, so the count matters here
		'stanzas': 1,
		'expect_lines': 8,
		'pd': 'words Ferenc Kölcsey, died 1838; music Ferenc Erkel, died 1893',
	},
	'kr': {
		'lang': 'ko',
		'wiki': 'ko',
		# the first verse and the refrain, as the recordings sing it. Wikisource
		# sets each verse as two lines joined by a <br/> mid-line, which this
		# reads as one; the Korean article's first <poem> has the four verses one
		# line each, refrain written out, in the spacing the government prints
		# (화려 강산), with a number line over each verse and a few commas and
		# full stops the official text does not have
		'site': 'wikipedia',
		'page': '대한민국의 국가',
		'poem': 0,
		'strip': [r'[.,]'],
		'take': [[2, 5]],
		'stanzas': 1,
		'expect_lines': 4,
		'pd': ('words of unknown authorship, printed by 1908 — credited to Yun Chi-ho, '
		       'died 1945, or Ahn Chang-ho, died 1938; music Ahn Eak-tai, died 1965, '
		       'whose family gave its copyright to the state in 2005, free to use '
		       'with a credit'),
	},
	'bd': {
		'lang': 'bn',
		'wiki': 'bn',
		# the constitution names the song's first ten lines as the anthem, which
		# are its first two stanzas of five. The Gitabitan's song pages only
		# transclude the scanned page, so the page itself is the source: song 1
		# of the Swadesh section, one <poem> of all five stanzas
		'page': 'পাতা:গীতবিতান.djvu/৩৫৭',
		'stanzas': 2,
		'expect_lines': 5,
		'pd': ('words and music Rabindranath Tagore, died 1941, the tune after Gagan '
		       'Harkara\'s baul song — he died 1910'),
	},
	'ro': {
		'lang': 'ro',
		'wiki': 'en',
		# the law (75/1994) makes all eleven stanzas the anthem and has four of
		# them sung — 1, 2, 4 and 11, its Annex 3. The English article's first
		# <poem> is the poem in the law's wording ("dovezi la lume", where
		# Wikisource's 1848 text has "în lume"), the sung four set in bold;
		# eleven stanzas of four, one line each
		'site': 'wikipedia',
		'page': 'Deșteaptă-te, române!',
		'poem': 0,
		'take': [[1, 4], [5, 8], [13, 16], [41, 44]],
		'stanzas': 4,
		'expect_lines': 4,
		'pd': 'words Andrei Mureșanu, died 1863; music Anton Pann, died 1854',
	},
	'md': {
		'lang': 'ro',
		'wiki': 'ro',
		# the anthem law (571-XIII of 22 July 1995) takes stanzas 1, 2, 5, 8 and 12
		# of Mateevici's twelve, its Annex 1 printing the five in î spelling. The
		# Romanian article's <poem> has all twelve in the law's order and words
		# ("Care-o plîng", "Răsări-va"), the five in bold; Wikisource sets the
		# poem as four 12-line blocks in another order, in â spelling, with "Care
		# o plâng" and "Răsări-vă". `take` keeps the law's five
		'site': 'wikipedia',
		'page': 'Limba noastră',
		'poem': 0,
		'take': [[1, 4], [5, 8], [17, 20], [29, 32], [45, 48]],
		'stanzas': 5,
		'expect_lines': 4,
		'pd': 'words Alexei Mateevici, died 1917; music Alexandru Cristea, died 1942',
	},
	'pr': {
		'lang': 'es',
		'wiki': 'en',
		# the anthem's words are Fernández Juncos's, which article 2 of Ley Núm. 2
		# of 1952 sets out as one paragraph — Wikisource copies it so, on one line.
		# The English article's first <poem> has them in lines, with two words its
		# own (Borinquén, arrullos plácidos). The file on disk is the law's text set
		# out in lines the same way, its last phrase written out five times as the
		# law has it — shaped by hand, like Egypt's, so this refuses to overwrite it
		'site': 'wikipedia',
		'page': 'La Borinqueña',
		'poem': 0,
		'pd': ('words Manuel Fernández Juncos, died 1928, printed 1901; music Félix '
		       'Astol Artés, died 1901'),
	},
	'ee': {
		'lang': 'et',
		'wiki': 'et',
		# Jannsen's poem, three stanzas of six, set as bare lines indented with a
		# colon between the header template and the interwiki links. Only the
		# first is kept, the one the band plays and the one usually sung
		'page': 'Mu isamaa, mu õnn ja rõõm',
		'bare_lines': True,
		'stanzas': 1,
		'expect_lines': 6,
		'pd': 'words Johann Voldemar Jannsen, died 1890; music Fredrik Pacius, died 1891',
	},
	'rs': {
		'lang': 'sr',
		'wiki': 'sr',
		# the anthem law itself, article 34 of Law 36/2009, which prints the words as
		# eight stanzas of four inside „…”, each line ending in <br>, among the
		# law's other articles. One pass of the music carries two stanzas, and
		# article 37 allows those two alone as the short form
		'page': 'Закон о изгледу и употреби грба, заставе и химне Републике Србије',
		'section': '-{IV}-. ХИМНА РЕПУБЛИКЕ СРБИЈЕ',
		'bare_lines': True,
		'strip': [r'^„', r'”$'],
		'stanzas': 2,
		'expect_lines': 4,
		'pd': ('words Jovan Đorđević, died 1900, in the wording of the anthem law, an '
		       'official text that Serbian copyright law leaves unprotected; music '
		       'Davorin Jenko, died 1914'),
	},
	'hr': {
		'lang': 'hr',
		'wiki': 'hr',
		# the anthem law itself, article 16 of Narodne novine 55/1990, which prints
		# the words as four quatrains inside »…«; one pass of the music carries two
		'page': 'Zakon o grbu, zastavi i himni Republike Hrvatske te zastavi i lenti predsjednika Republike Hrvatske',
		'poem': 0,
		'strip': [r'^»', r'«$'],
		'stanzas': 2,
		'expect_lines': 4,
		'pd': ('words Antun Mihanović, died 1861, in the wording of the anthem law, an '
		       'official text that Croatian copyright law leaves unprotected; music Josip '
		       'Runjanin, died 1878'),
	},
	'bg': {
		'lang': 'bg',
		'wiki': 'bg',
		# Radoslavov's first verse and chorus, which since 1991 are the whole of the
		# anthem. The page goes on to a second verse and the chorus again: that verse
		# is one of those added in 1964, not Radoslavov's, so only the first two
		# stanzas are kept. Each chorus opens on an italic "Припев:" label line
		'page': 'Мила Родино',
		'poem': 0,
		'strip': [r'^Припев:$'],
		'stanzas': 2,
		'expect_lines': 4,
		'pd': 'words and music Tsvetan Radoslavov, died 1931',
	},
	'sk': {
		'lang': 'sk',
		'wiki': 'en',
		# the anthem is the first two stanzas of Matúška's song, and the state-
		# symbols act prints them with its score in Annex 5, four lines each with
		# their commas and full stops. Wikisource has the whole song, the repeats
		# written out and two words that are not the act's ("nech", "dosiaľ");
		# the English article's first <poem> has the act's words in five short
		# lines a stanza, the legislated two in bold, without its punctuation. The
		# file on disk is the act's text as Annex 5 sets it — shaped by hand, like
		# Puerto Rico's, so this refuses to overwrite it
		'site': 'wikipedia',
		'page': 'Nad Tatrou sa blýska',
		'poem': 0,
		'stanzas': 2,
		'expect_lines': 5,
		'pd': 'words Janko Matúška, died 1877; the tune is a folk song',
	},
	'lv': {
		'lang': 'lv',
		'wiki': 'en',
		# Latvian has no Wikisource of its own. The anthem law prints the words in
		# its article 2, eight lines with commas, and its annex score numbers them
		# as two quatrains; the English article's first <poem> has the same words
		# in two quatrains with repeat signs, an exclamation mark after the first
		# line and no commas. The file on disk is the law's text in the annex's two
		# quatrains — shaped by hand, like Slovakia's, so this refuses to overwrite it
		'site': 'wikipedia',
		'page': 'Dievs, svētī Latviju!',
		'poem': 0,
		'stanzas': 2,
		'expect_lines': 4,
		'pd': 'words and music Kārlis Baumanis, died 1905',
	},
	'cl': {
		'lang': 'es',
		'wiki': 'en',
		# the fifth stanza and the chorus, the form decree 260 of 1990 has sung at
		# ceremonies. Spanish Wikisource transcludes Lillo's poems from a scanned
		# book, which this cannot read; the English article's first <poem> has the
		# two, the chorus under a "Coro:" label with its closing lines written out as
		# sung. `take` keeps the stanza's eight lines and the chorus's four, once
		'site': 'wikipedia',
		'page': 'National Anthem of Chile',
		'poem': 0,
		'take': [[1, 8], [10, 13]],
		'stanzas': 2,
		'pd': ('words Eusebio Lillo, died 1910, the chorus Bernardo de Vera y Pintado, '
		       'died 1827; music Ramón Carnicer, died 1855'),
	},
	'az': {
		'lang': 'az',
		'wiki': 'az',
		# one <poem> in four stanzas, in the 1992 law's wording, with "Azərbaycan!
		# Azərbaycan!" written twice at the end; `take` keeps the law's eighteen
		# lines. The file on disk is the official text as the president's site
		# prints it after the 2018 constitutional law, with its own commas and
		# "Üç rəngli", in these four stanzas — shaped by hand, like Latvia's, so
		# this refuses to overwrite it
		'page': 'Azərbaycan himni',
		'take': [[1, 5], [6, 9], [10, 13], [14, 18]],
		'stanzas': 4,
		'pd': ('words Ahmad Javad, executed 1937 (also attributed to Jamo bey '
		       'Jabrayilbeyli, died 1965); music Uzeyir Hajibeyov, died 1948. '
		       'Azerbaijani copyright law leaves state symbols, the anthem among '
		       'them, unprotected'),
	},
	'co': {
		'lang': 'es',
		'wiki': 'es',
		# the chorus and the first stanza, which is what is sung. The article's
		# official text sits in a {{cita}} under its "Letra oficial" heading, as
		# bare lines under ;-labels: `take` keeps the chorus once and the
		# stanza's two quatrains. The article sets the stanza's closing full stop
		# on a line of its own, so the file on disk has it restored by hand and
		# this refuses to overwrite it. Spanish Wikisource prints each stanza in
		# four long lines, and the English article's spelling is "¡O,"
		'site': 'wikipedia',
		'page': 'Himno nacional de Colombia',
		'section': 'Letra oficial',
		'template': 'cita',
		'bare_lines': True,
		'take': [[2, 5], [7, 10], [11, 14]],
		'stanzas': 3,
		'expect_lines': 4,
		'pd': 'words Rafael Núñez, died 1894; music Oreste Síndici, died 1904',
	},
	'cu': {
		'lang': 'es',
		'wiki': 'es',
		# the two stanzas Law 128 of 2019 makes the anthem, in its article 50's
		# own wording and punctuation: the article's first <poem>. The second
		# holds the four stanzas dropped in 1902
		'site': 'wikipedia',
		'page': 'La Bayamesa',
		'poem': 0,
		'stanzas': 2,
		'expect_lines': 4,
		'pd': 'words and music Perucho Figueredo, executed 1870',
	},
	'pa': {
		'lang': 'es',
		'wiki': 'en',
		# the chorus and the first stanza, which is what is sung. The English
		# article's first <poem> holds the chorus under a 'Coro:' label, then
		# two stanzas numbered I and II, each two quatrains. `take` keeps the
		# chorus once and stanza I. (The Spanish article "Himno Istmeño" is the
		# older hymn to other words, "Del Istmo el Acta Santa".)
		'site': 'wikipedia',
		'page': 'Himno Istmeño',
		'poem': 0,
		'take': [[2, 5], [7, 10], [11, 14]],
		'stanzas': 3,
		'expect_lines': 4,
		'pd': 'words Jerónimo de la Ossa, died 1907; music Santos Jorge, died 1941',
	},
	've': {
		'lang': 'es',
		'wiki': 'es',
		# the chorus and the first stanza, which is what is sung: one <poem> in a
		# {{Himno}} template, the stanzas numbered on lines of their own and
		# marked "(bis)" and "(Coro)" for how they are sung. The markers go, and
		# `take` steps over the number to keep the chorus once and the stanza
		'page': 'Himno Nacional de Venezuela',
		'poem': 0,
		'strip': [r'\s*\(bis\)', r'\s*\(Coro\)'],
		'take': [[1, 4], [6, 13]],
		'stanzas': 2,
		'pd': 'words Vicente Salias, executed 1814; music Juan José Landaeta, executed 1814',
	},
	'uy': {
		'lang': 'es',
		'wiki': 'es',
		# the chorus and the first stanza, the only stanza Uruguay sings. The
		# article prints the whole poem in a {{cquote}} under its "Letra"
		# heading: a "coro:" label, the chorus, then eleven stanzas, each
		# followed by a "coro" line. `take` keeps the chorus once and the
		# first stanza. Spanish Wikisource has the 1845 printing the 1979
		# decree names, but transcribed from the newspaper's facsimile, with
		# layout templates this reader cannot take apart
		'site': 'wikipedia',
		'page': 'Himno nacional de Uruguay',
		'section': 'Letra',
		'template': 'cquote',
		'bare_lines': True,
		'take': [[2, 5], [6, 13]],
		'stanzas': 2,
		'pd': 'words Francisco Acuña de Figueroa, died 1862; music Francisco José Debali, died 1859',
	},
	'ec': {
		'lang': 'es',
		'wiki': 'en',
		# the chorus and the second stanza, the one Ecuador sings. The English
		# article's first <poem> has the stanza in the text the 1948 decree
		# made intangible, but the chorus in its sung form, its lines repeated.
		# Spanish Wikisource has the poem's own four-line chorus, but carries
		# two of the four errors the Ministry of Education's 1957 booklet
		# corrects ("que el soberbio Pichincha", "fue el germen"). The file on
		# disk is the decree's text as the booklet prints it — shaped by hand,
		# like Puerto Rico's, so this refuses to overwrite it
		'site': 'wikipedia',
		'page': 'Salve, Oh Patria',
		'poem': 0,
		'take': [[2, 7], [9, 16]],
		'stanzas': 2,
		'pd': 'words Juan León Mera, died 1894; music Antonio Neumane, died 1871',
	},
	'bo': {
		'lang': 'es',
		'wiki': 'es',
		# the first stanza and the chorus, what is sung once through with the
		# music. The page sets the whole song inside its {{Himno}} template as
		# lines ending in <br>: the four stanzas, each after a roman numeral,
		# then the chorus. `take` steps over the template's own fields to keep
		# the first stanza and the chorus. The text differs from article 14 of
		# Supreme Decree 241 of 2009 only in punctuation
		'page': 'Himno Nacional de Bolivia',
		'template': 'Himno',
		'bare_lines': True,
		'take': [[8, 15], [44, 47]],
		'stanzas': 2,
		'pd': 'words José Ignacio de Sanjinés, died 1864; music Leopoldo Benedetto Vincenti, died 1914',
	},
	'sv': {
		'lang': 'es',
		'wiki': 'es',
		# the chorus and the first stanza: article 15 of the Ley de Símbolos
		# Patrios (as reformed in 1992) has the anthem begin with the chorus and
		# end with the first stanza. The article's first <poem> holds the whole
		# poem under "CORO:" and "PRIMERA ESTROFA." labels, the twelve-line
		# stanza set as three quatrains; `take` steps over the labels and keeps
		# the stanza whole
		'site': 'wikipedia',
		'page': 'Himno Nacional de El Salvador',
		'poem': 0,
		'take': [[2, 5], [7, 18]],
		'stanzas': 2,
		'pd': 'words Juan José Cañas, died 1918; music Juan Aberle, died 1930',
	},
	'hn': {
		'lang': 'es',
		'wiki': 'en',
		# the chorus, the seventh stanza and the chorus again, the form sung at
		# official functions and in schools since the late 1920s. The English
		# article's first <poem> is that short version, the chorus with its
		# repeated words written out as sung, under "Coro:" and "VII" labels
		# that `take` steps over
		'site': 'wikipedia',
		'page': 'National Anthem of Honduras',
		'poem': 0,
		'take': [[2, 9], [11, 18], [2, 9]],
		'stanzas': 3,
		'expect_lines': 8,
		'pd': 'words Augusto C. Coello, died 1941; music Carlos Hartling, died 1920. Honduras protects life + 75, so the words have been free since 2017',
	},
	'mm': {
		'lang': 'my',
		'wiki': 'en',
		# the short form, the second half from "ကမ္ဘာမကျေ", which is what is
		# played abroad and what the band plays; the whole anthem adds a first
		# half in Burmese style. No Wikisource page; the English article's first
		# <poem> is the constitution's text, the two halves as two blocks, the
		# repeat marks around the first couplet stripped with the others
		'site': 'wikipedia',
		'page': 'Kaba Ma Kyei',
		'poem': 0,
		'take': [[8, 13]],
		'stanzas': 1,
		'pd': ('music YMB Saya Tin, died 1950; words his 1930 song reworked in 1947 by '
		       'U Sein Mya Maung (death year not found). The words are set out in '
		       'section 439(a) of the 2008 constitution, and the Copyright Law of 2019 '
		       '(section 16(c)) does not protect the constitution or legislation'),
	},
	'kz': {
		'lang': 'kk',
		'wiki': 'en',
		# no Wikisource page; the English article's first <poem> is the Cyrillic
		# text, the two verses with the chorus between them under a "Қайырмасы:"
		# label, and only the label after the second. Annex 3 of the
		# constitutional law on state symbols prints the chorus again after the
		# second verse, which `take` writes out
		'site': 'wikipedia',
		'page': 'Menıñ Qazaqstanym',
		'poem': 0,
		'take': [[1, 8], [10, 13], [14, 21], [10, 13]],
		'stanzas': 4,
		'pd': ('NOT an author-death-year claim. Jumeken Najimedenov died in 1983, and '
		       'Nursultan Nazarbayev, who revised the words in 2006, is living. The '
		       'ground is Kazakh law: the anthem is a state symbol (constitutional law '
		       '258-III of 2007, article 1), its words are set out in that law\'s '
		       'annex 3, and article 8 of the 1996 copyright law leaves both state '
		       'symbols and laws outside copyright. Where the term is life plus '
		       'seventy, Najimedenov\'s words are protected until the end of 2053 and '
		       'the claim fails there'),
	},	'sa': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page; the English article's first <poem> is the Arabic,
		# fully vowelled, one stanza with a footnote on its fourth line
		'site': 'wikipedia',
		'page': 'National Anthem of Saudi Arabia',
		'poem': 0,
		'pd': ('NOT a public-domain claim. Ibrahim Khafaji wrote the words in 1984 '
		       'and died in 2017, so they are in term under Saudi Arabia\'s life plus '
		       'fifty until the end of 2067. Carried on the rule adopted in 0.60.0: '
		       'national anthems are treated as free to play, as the anthem sites '
		       'that carry them all do, which is a choice and not a licence'),
	},
	'qa': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page; the English article's first <poem> is the Arabic,
		# fully vowelled: the chorus, two verses, the second between repeat marks
		'site': 'wikipedia',
		'page': 'As-Salām al-Amīrī',
		'poem': 0,
		# the chorus again after the verses, where the article has only its label
		'take': [[2, 5], [6, 8], [9, 12], [2, 5]],
		'stanzas': 4,
		'pd': ('NOT a public-domain claim. Sheikh Mubarak bin Saif Al Thani, who '
		       'wrote the words for the anthem adopted in 1996, is living. Carried '
		       'on the rule adopted in 0.60.0: national anthems are treated as free '
		       'to play, as the anthem sites that carry them all do, which is a '
		       'choice and not a licence'),
	},
	'jo': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page; the English article's first <poem> is the Arabic,
		# fully vowelled, the whole anthem in four numbered stanzas with a
		# chorus. The short form that is played, and that the band plays, is
		# the first stanza alone; the file carries the whole anthem, the
		# chorus written out after the second, third and fourth stanzas where
		# the page prints only its label. `take` skips the stanza numbers and
		# those labels. "عاش المليك" sits between repeat marks, stripped with
		# the others, so it is written once where it is sung twice
		'site': 'wikipedia',
		'page': 'Royal Jordanian Anthem',
		'poem': 0,
		'take': [[2, 4], [6, 9], [11, 14], [16, 19], [11, 14], [22, 25], [11, 14]],
		'stanzas': 7,
		'pd': ('words Abdul Munim al-Rifai, died 1985, so in term under Jordan\'s '
		       'life plus fifty until the end of 2035; music Abdul Qader al-Tanir, '
		       'death year not found. Carried on the rule adopted in 0.60.0: '
		       'national anthems are treated as free to play, which is a choice '
		       'and not a licence'),
	},
	'ma': {
		'lang': 'ar',
		'wiki': 'en',
		# no Wikisource page; the English article's first <poem> is the Arabic,
		# fully vowelled, citing the Academy of the Kingdom of Morocco's 2005
		# book on the national songs. Twenty short lines in one block, which is
		# how nationalanthems.info sets them too, and all of it is sung. The
		# file was then corrected by hand in one word, line 8's "ذِكْرَىٰ" to
		# "ذِكْرُ", the "ذكر" of the official text in the annex to Dahir 1-05-99
		# of 2005, so a re-fetch would undo it
		'site': 'wikipedia',
		'page': 'Cherifian Anthem',
		'poem': 0,
		'stanzas': 1,
		'expect_lines': 20,
		'pd': ('words Ali Squalli Houssaini, died 2018, so in term under Morocco\'s '
		       'life plus seventy until the end of 2088; music Léo Morgan, died '
		       '1984, in term until the end of 2054. Carried on the rule adopted in '
		       '0.60.0: national anthems are treated as free to play, which is a '
		       'choice and not a licence'),
	},
}


def wikitext(wiki: str, page: str, site: str = 'wikisource') -> str:
	url = (f'https://{wiki}.{site}.org/w/index.php'
	       f'?title={urllib.parse.quote(page.replace(" ", "_"))}&action=raw')
	req = urllib.request.Request(url, headers={'User-Agent': UA})
	with urllib.request.urlopen(req, timeout=30) as r:
		return r.read().decode('utf-8')


spec_strip: list[str] = []


def stanzas_of(text: str) -> list[list[str]]:
	"""Split plain verse text into stanzas on blank lines."""
	# comments can span lines, so they go before the line split
	text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
	out, cur = [], []
	for line in text.strip('\n').split('\n'):
		line = re.sub(r"''+", '', line)                  # drop wiki italics
		# leading colons indent a line on the page; Indonesia's article uses them to
		# set the middle four lines of each stanza in from the rest. They are
		# layout, not text, and no verse line legitimately opens with one
		line = re.sub(r'^:+\s*', '', line)
		line = re.sub(r'\[\[[^\]|]*\|([^\]]*)\]\]', r'\1', line)  # [[X|Y]] -> Y
		line = re.sub(r'\[\[([^\]]*)\]\]', r'\1', line)           # [[X]] -> X
		"""
		Footnotes and wrappers, which look alike and mean the opposite.
		
		A verse line can be *wrapped* in a template whose content is the verse —
		{{lang|la|O felix Roma}} — and it can carry a *note* whose content is not
		verse at all: Bjørnson's first stanza ends
		
		    drømmer{{efn|Often written as {{lang|no|drømme}}.<ref .../>}} på vår jord.
		
		where the efn wraps a lang, so unwrapping lang first would leave the efn's
		`}}` orphaned and the four words after it would go with the wrong rule. So:
		refs go, then notes innermost-first, then wrappers, then anything still
		left open — which is a note running past the end of the line, as the
		Vatican's Latin has.
		"""
		line = re.sub(r'<ref[^>]*/>', '', line)
		line = re.sub(r'<ref[^>]*>.*?</ref>', '', line, flags=re.S)
		line = re.sub(r'<ref[^>]*>.*$', '', line)
		# {{'}} is an apostrophe set apart from the quote marks around it; it has
		# no argument, so neither rule below would ever take it, and the "still
		# open" rule would then cut the rest of the line — Ireland's last line
		# carries one inside a footnote
		line = line.replace("{{'}}", "'")
		# {{gap}} and {{gap|1em}} are a printed space and nothing else: the
		# Gitabitan sets a word apart with one, mid-line. Unwrapped, it would
		# leave "1em" in the verse; bare, the "still open" rule would cut the
		# rest of the line
		line = re.sub(r'\{\{gap(?:\|[^{}]*)?\}\}', ' ', line, flags=re.I)
		while True:
			# discarded whole: notes, citations, and Wikisource's printed line
			# numbers — and {{#tag:ref|…}}, a note written as a parser function,
			# as Ireland's article sets its footnotes
			shorter = re.sub(r'\{\{(?:efn|refn|sfn|cbignore|cite\b|R\||#tag:ref\|)[^{}]*\}\}', '', line,
			                 flags=re.I)
			# {{lang|xx|words}} unwrapped to the words alone: the rule after it keeps
			# everything past the first bar, which here would be "xx|words" —
			# Kearney's chorus has {{lang|ga|bearna bhaoil}} mid-line
			shorter = re.sub(r'\{\{lang\|[a-z-]+\|([^{}|]*)\}\}', r'\1', shorter, flags=re.I)
			# unwrapped: everything else, whose content is the verse itself
			shorter = re.sub(r'\{\{(?!efn|refn|sfn|cbignore|cite\b|R\||#tag:ref\|)[^{}|]*\|([^{}]*)\}\}',
			                 r'\1', shorter, flags=re.I)
			if shorter == line:
				break
			line = shorter
		# A wrapper can also open on one line and close on another, as New
		# Zealand's Māori verse does — {{Lang|mi| on the first line, |italic=no}}
		# on the last. Case-insensitive, or {{Lang| slips past and the rule below
		# cuts the whole first line away as an unclosed template.
		line = re.sub(r'\{\{(?:lang\|[a-z-]+\||small\||yesitalic\||italic=no\|)+', '', line,
		              flags=re.I)
		line = re.sub(r'\{\{.*$', '', line)
		line = line.replace('}}', '')
		# and the named argument the closing brace was carrying
		line = re.sub(r'\|italic=(?:no|yes|unset)$', '', line)
		# Wikisource often ends each verse line with an explicit <br>. Left in, it
		# lands in the txt file as literal markup — which is what happened to the
		# Danish lyrics before this, and had to be stripped by hand.
		line = re.sub(r'</?br\s*/?>', '', line, flags=re.I)
		# repeat signs (𝄆 𝄇) mark how a stanza is sung, not what is sung. The
		# closing one takes the space before it too: Romania's article sets it
		# between a word and its punctuation, "tirani 𝄇!", which would leave
		# "tirani !"
		# Puerto Rico's article puts a pair in brackets, "(𝄆) exclamó … (𝄇)"; the
		# brackets go with the signs, or they stay behind empty
		line = re.sub(r'\s*\(\s*[\U0001D106\U0001D107]\s*\)', '', line)
		line = re.sub(r'\s*\U0001D107', '', line)
		line = re.sub(r'\U0001D106', '', line)
		# markup removed mid-line leaves doubled spaces behind — Canada's third
		# line has one where the 2018 amendment was spliced in
		line = re.sub(r'\s{2,}', ' ', line)
		line = re.sub(r'</?[a-zA-Z][^>]*>', '', line).strip()
		# the Brazilian page writes its one dash as &mdash;
		line = html.unescape(line)
		# the Argentine page prints "(bis)" and "(tris)" after lines that repeat
		for pat in spec_strip:
			line = re.sub(pat, '', line).strip()
		if line:
			cur.append(line)
		elif cur:
			out.append(cur); cur = []
	if cur:
		out.append(cur)
	return out


def extract(src: str, spec: dict) -> list[list[str]]:
	"""The verse text of the wanted section, as a list of stanzas.

	Two page shapes turn up. Most wrap the verse in <poem>, which is unambiguous.
	Some — the Danish one — set it as bare lines between infobox templates, so
	those templates have to be stripped first or their fields read as verse.
	"""
	if spec.get('template_param'):
		# the Mexican page keeps the whole text as one parameter of an infobox-like
		# template (`{{Himno| … |Texto= … }}`), so the bare-lines rule below, which
		# drops multi-line templates, would drop the anthem with them. Take the
		# parameter's value and read on from there
		m = re.search(r'\|\s*' + re.escape(spec['template_param']) + r'\s*=(.*?)\n\}\}', src, re.S)
		if not m:
			sys.exit(f'template parameter {spec["template_param"]!r} not found — the page may have been restructured')
		src = m.group(1)

	if spec.get('section'):
		# any heading level: Peru's official words sit under a === subheading
		m = re.search(rf'^={{2,}}\s*{re.escape(spec["section"])}\s*={{2,}}\s*$', src, re.M)
		if not m:
			sys.exit(f'section {spec["section"]!r} not found — the page may have been restructured')
		src = src[m.end():]

	if spec.get('template'):
		# the Argentine words on es.wikipedia sit in a {{cquote|…}} whose body is a
		# positional parameter, closed by `|}}` on its own line; the bare-lines
		# rule below would drop a multi-line template whole. Take its body — after
		# `section`, so the right cquote is found when a page has several
		m = re.search(r'\{\{' + re.escape(spec['template']) + r'\|(.*?)\n\|?\}\}', src, re.S)
		if not m:
			sys.exit(f'template {spec["template"]!r} not found — the page may have been restructured')
		src = m.group(1)

	poems = re.findall(r'<poem[^>]*>(.*?)</poem>', src, re.S)
	if poems:
		# An article can carry the same text several times over — original,
		# transliteration, translation — so the wanted block is named by index. It can
		# also split what is sung across blocks, a verse and its refrain being separate
		# on the French page, so `poem` may be a list and the blocks are joined in the
		# order given.
		want = spec.get('poem', 0)
		idxs = want if isinstance(want, (list, tuple)) else [want]
		for i in idxs:
			if i >= len(poems):
				sys.exit(f'wanted <poem> block {i} but the page has {len(poems)}')
		out = []
		for i in idxs:
			out.extend(stanzas_of(poems[i]))
		return out

	if not spec.get('bare_lines'):
		sys.exit('no <poem> block, and this source is not marked bare_lines')
	# drop {{templates}} (including multi-line ones), links and category lines
	src = re.sub(r'\{\{.*?\n\}\}', '', src, flags=re.S)
	src = re.sub(r'^\{\{.*?\}\}\s*$', '', src, flags=re.M)
	src = re.sub(r'^\[\[.*?\]\]\s*$', '', src, flags=re.M)
	src = re.sub(r'^=+.*?=+\s*$', '', src, flags=re.M)
	return stanzas_of(src)


def main() -> None:
	ap = argparse.ArgumentParser()
	ap.add_argument('code', nargs='?')
	ap.add_argument('--dry', action='store_true')
	ap.add_argument('--force', action='store_true',
	                help='overwrite an existing file (refused by default)')
	ap.add_argument('--list', action='store_true')
	args = ap.parse_args()

	if args.list or not args.code:
		for c, s in sorted(SOURCES.items()):
			print(f'{c}  {s["lang"]}  {s["page"]}\n     public domain: {s["pd"]}')
		return

	# Two official versions means two entries, keyed `code:lang` — the Vatican sings
	# its anthem in Italian and in Latin, and each has its own page, shape and term.
	code = args.code.split(':')[0]
	spec = SOURCES.get(args.code)
	if spec is None:
		sys.exit(f'{args.code} is not configured. Add it to SOURCES with a `pd` note '
		         f'naming the author and death year — if the words are still in term, '
		         f'they do not belong in this repo.')

	global spec_strip
	spec_strip = spec.get('strip', [])
	stanzas = extract(wikitext(spec['wiki'], spec['page'], spec.get('site', 'wikisource')), spec)

	# Some pages set a whole poem as one unbroken block. `take` carves the sung
	# part out of it: 1-based inclusive line ranges, one per stanza.
	if spec.get('take'):
		lines = [l for st in stanzas for l in st]
		stanzas = [lines[a - 1:b] for a, b in spec['take']]

	print(f'{args.code}: fetched {len(stanzas)} stanzas of '
	      f'{[len(s) for s in stanzas]} lines')

	# A bare-lines page can open with prose — a header or a note — that splits into
	# a stanza like any other. Drop those from the front, but say so: silently
	# discarding blocks is how a real verse would go missing unnoticed.
	if spec.get('expect_lines'):
		while stanzas and len(stanzas[0]) != spec['expect_lines']:
			dropped = stanzas.pop(0)
			print(f'  skipped a leading {len(dropped)}-line block '
			      f'(expected {spec["expect_lines"]}-line stanzas)')

	want = spec.get('stanzas')
	if want and len(stanzas) < want:
		sys.exit(f'expected at least {want} stanzas, got {len(stanzas)}')
	kept = stanzas[:want] if want else stanzas
	if spec.get('expect_lines'):
		for i, st in enumerate(kept, 1):
			if len(st) != spec['expect_lines']:
				sys.exit(f'stanza {i} has {len(st)} lines, expected {spec["expect_lines"]} '
				         f'— refusing rather than write something malformed')

	text = '\n\n'.join('\n'.join(st) for st in kept) + '\n'
	out = LYRICS / code / f'{spec["lang"]}.txt'
	print(f'keeping {len(kept)} stanza(s), {sum(len(s) for s in kept)} lines, '
	      f'{len(text)} characters -> {out.relative_to(ROOT)}')
	if args.dry:
		print('(dry run, nothing written)')
		return
	# Refuse to overwrite by default. What comes out of a wiki page usually needs a
	# once-over — the Danish file had a stray <br> on every line and the Egyptian one
	# was reshaped by hand — and re-running this to "refresh" a country would throw
	# that away without a word.
	if out.exists() and not args.force:
		current = out.read_text(encoding='utf-8')
		if current == text:
			print('already up to date, nothing to do')
		else:
			print(f'{out.relative_to(ROOT)} exists and differs from what would be '
			      f'written ({len(current)} chars on disk, {len(text)} fetched).\n'
			      f'Refusing to overwrite — it may have been corrected by hand. '
			      f'Pass --force to replace it.')
		return
	out.parent.mkdir(parents=True, exist_ok=True)
	out.write_text(text, encoding='utf-8')
	print('written')


if __name__ == '__main__':
	main()
