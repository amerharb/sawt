#!/usr/bin/env python3
"""
Record the clips Time says the clock with, for one language and one clock.

    python3 tools/regen-audio.py en                    # every en analog clip
    python3 tools/regen-audio.py en --clock digital    # every en digital clip
    python3 tools/regen-audio.py en --only h1,past15   # just those — the rest stay
    python3 tools/regen-audio.py en --dry              # print what it would say
    python3 tools/regen-audio.py en --out /tmp/review  # somewhere else

A time is said by stitching short clips together — "quarter past" and then
"six" — so each clip is trimmed of the silence Edge leaves at both ends;
without that the gap at every join would be a pause in the middle of the time.

A word recorded on its own is said as the last word of a sentence, falling.
That is right for a clip that ends a time and wrong for one that leads it. The
analog clock gets round it by recording its o'clock times whole; the digital
clock's hours always lead ("sixteen" · "oh five"), so each is recorded inside
a phrase, "sixteen twenty", and cut out where Edge says the next word starts —
it then sounds like the start of a time, because it was one. "twenty" is the
carrier because its t opens on a moment of silence, which leaves a clean place
to cut. Edge's word timings run ahead of its sound, so they only say where to
look: the cut is made at the quietest moment there, found in the sound itself.

Needs `pip install edge-tts` (7.3.1 or later) and ffmpeg on PATH.

The words come from src/say.ts (ANALOG_CLIPS, DIGITAL_CLIPS), so a clip cannot
say anything the app does not ask for.

Edge is not deterministic: the same text gives a slightly different recording
every run. Do not expect reruns to reproduce byte-identical files, and do not
use a checksum to check whether a file says the right thing.
"""
import argparse
import asyncio
import math
import re
import subprocess
import sys
import time
from array import array
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SAY = ROOT / 'src' / 'say.ts'
SOUND = ROOT / 'public' / 'sound' / 'lang'

# one voice per language, the voices the other apps speak in
VOICES = {
	'en': 'en-US-AvaNeural',
	# Fatima, from the Emirates, as Week's Arabic is: Syria's Amany ends a word
	# stopped on ف with an /s/
	'ar': 'ar-AE-FatimaNeural',
	'de': 'de-DE-KatjaNeural',
	'sv': 'sv-SE-SofieNeural',
	# Elvira, from Spain, as Week's, Colour's and Verb's Spanish is
	'es': 'es-ES-ElviraNeural',
}

# each clock's table in src/say.ts, and the folder its clips are served from
TABLES = {'analog': 'ANALOG_CLIPS', 'digital': 'DIGITAL_CLIPS'}

# the word a leading clip is recorded in front of, then cut away. Arabic has
# none: its hours are written with their case vowel, which is how they are
# said to lead on, so they are recorded on their own as the analog's are
# Swedish's is "trettio": its t gives the cut a silence to find, where
# "tjugo" opens on a hiss that runs into the hour
CARRIER = {'en': 'twenty', 'de': 'zwanzig', 'sv': 'trettio'}

# Leading clips that come out wrong inside the carrier, recorded instead as
# "<words>," — the comma keeps the voice up as if more followed — and trimmed
# of the pause. Edge says "four twenty" and "five twenty" so tightly that the
# cut clipped "four"'s vowel and caught the t of "twenty" after "five"; the
# comma takes were picked by ear in December 2026. Swedish's "ett" and
# "tjugoett" end on the t that "trettio" opens with, the two run into one
# closure, so the cut kept the release that belongs to "trettio".
BY_COMMA = {('en', 'd4'), ('en', 'd5'), ('sv', 'd1'), ('sv', 'd21')}

# Spanish says the hour first on both clocks — "las cuatro y cuarto", "las
# dieciséis y cinco" — so its hours lead on everywhere, and the minutes open
# on "y", a vowel the cut would find no silence before. Every Spanish hour is
# recorded by comma instead: the face's `h` and the flip clock's `d`.
COMMA_LEADS = {('es', 'analog', 'h'), ('es', 'digital', 'd')}


def by_comma(lang: str, clock: str, code: str) -> bool:
	"""Whether a clip is recorded as "<words>," and trimmed (see BY_COMMA)."""
	return (lang, code) in BY_COMMA or (lang, clock, code[0]) in COMMA_LEADS

# the silence left at each end of a clip after trimming, so a word's first
# consonant and last breath are not clipped off
KEEP = 0.03
TRIM = (f'silenceremove=start_periods=1:start_silence={KEEP}:start_threshold=-50dB,'
        f'areverse,silenceremove=start_periods=1:start_silence={KEEP}:start_threshold=-50dB,areverse')
# a leading clip is cut mid-phrase, so it ends on a short fade rather than a click
FADE = 0.015


def clips(lang: str, clock: str) -> dict[str, str]:
	"""One language's clips for one clock, as src/say.ts has them."""
	src = SAY.read_text(encoding='utf-8')
	name = TABLES[clock]
	table = re.search(rf'{name}[^=]*=\s*\{{(.*?)\n\}}', src, re.S)
	if not table:
		sys.exit(f'{name} not found in src/say.ts')
	block = re.search(rf'^\t{lang}: \{{(.*?)\n\t\}},', table.group(1), re.S | re.M)
	if not block:
		sys.exit(f'src/say.ts has no "{lang}" {clock} clips')
	# single quotes, or double where the words hold an apostrophe: "o'clock"
	pairs = re.findall(r'''^\t\t(\w+): (?:'([^']*)'|"([^"]*)"),$''', block.group(1), re.M)
	return {code: single or double for code, single, double in pairs}


def said_as(lang: str, clock: str, text: str) -> str:
	"""The words as the voice is given them, where that differs from how they
	are written.

	The flip clock's Arabic minutes end on a pausal ة — دَقِيقَةْ, وَاحِدَةْ —
	which Fatima says as "t". Spelt with ه, the sound the pause gives it, she
	ends on "h": the one of five spellings that did, picked by ear in December
	2026. say.ts keeps the right spelling, which the bar shows; only the
	recording sees the ه. The analog clock's o'clocks end the same way and were
	heard as right, so they are left as they are."""
	if lang == 'ar' and clock == 'digital' and text.endswith('ةْ'):
		return text[:-2] + 'هْ'
	return text


def leads(clock: str, code: str) -> bool:
	"""Whether a clip starts a time and goes on: the digital clock's hours."""
	return clock == 'digital' and code.startswith('d')


def record(voice: str, text: str, tmp: Path) -> str:
	"""Say the text into tmp, asking again in harmless variants when refused."""
	# The speech service sometimes answers with no audio at all, and keeps
	# refusing that exact request, while the same words with a full stop or
	# comma after them, or a hair faster, come back — the loop Colour's and
	# Week's tools have.
	variants = [(t, r) for t in (text, text + '.', text + ',') for r in ('+0%', '+1%', '-1%')]
	for said, rate in variants:
		tmp.unlink(missing_ok=True)
		done = subprocess.run(['python3', '-m', 'edge_tts', '-v', voice, '-t', said, f'--rate={rate}',
		                       '--write-media', str(tmp)], capture_output=True)
		if done.returncode == 0 and tmp.exists() and tmp.stat().st_size >= 2000:
			return said if rate == '+0%' else f'{said} at {rate}'
		time.sleep(1)
	sys.exit(f'no audio for any variant of "{text}"')


async def phrase(voice: str, text: str) -> tuple[bytes, list[tuple[str, float, float]]]:
	"""Say the text, with where Edge says each word starts and how long it lasts."""
	talk = edge_tts.Communicate(text, voice, boundary='WordBoundary')
	audio, words = bytearray(), []
	async for chunk in talk.stream():
		if chunk['type'] == 'audio':
			audio += chunk['data']
		elif chunk['type'] == 'WordBoundary':
			words.append((chunk['text'], chunk['offset'] / 1e7, chunk['duration'] / 1e7))
	return bytes(audio), words


def loudness(path: Path, step: float = 0.005) -> list[float]:
	"""The recording's loudness, in dB, every `step` seconds."""
	raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', '24000', '-f', 's16le', '-'],
	                     capture_output=True, check=True).stdout
	samples = array('h', raw)
	hop = int(24000 * step)
	out = []
	for i in range(0, len(samples) - hop, hop):
		frame = samples[i:i + hop]
		rms = math.sqrt(sum(v * v for v in frame) / hop)
		out.append(20 * math.log10(rms / 32768 + 1e-9))
	return out


def record_leading(voice: str, text: str, carrier: str, tmp: Path) -> float:
	"""Say "<text> <carrier>" into tmp; return where to cut the carrier away.

	Edge's word timings run ahead of its sound — by 0.13 to 0.18 s when this
	was written — so a cut at its word boundary clipped the end off every
	hour. The timings are used only to say roughly where to look: shifted by
	how late the sound really starts, and then the cut goes at the quietest
	moment near there, which is the silence the carrier's t opens on.
	"""
	step = 0.005
	for attempt in range(6):
		try:
			audio, words = asyncio.run(phrase(voice, f'{text} {carrier}'))
		except Exception:
			audio, words = b'', []
		if len(audio) >= 2000 and len(words) >= 2 and words[-1][0].strip(' .,').lower() == carrier:
			tmp.write_bytes(audio)
			db = loudness(tmp, step)
			onset = next((i for i, d in enumerate(db) if d > -50), None)
			if onset is not None:
				lag = onset * step - words[0][1]
				expected = words[-1][1] + lag
				lo = max(onset + 1, int((expected - 0.10) / step))
				hi = min(len(db) - 1, int((expected + 0.05) / step))
				if lo < hi:
					return min(range(lo, hi), key=lambda i: db[i]) * step
		time.sleep(1 + attempt)
	sys.exit(f'no usable recording of "{text} {carrier}"')


def main() -> None:
	ap = argparse.ArgumentParser()
	ap.add_argument('lang', choices=sorted(VOICES))
	ap.add_argument('--clock', choices=sorted(TABLES), default='analog')
	ap.add_argument('--only', help='clip codes, comma-separated; default: all')
	ap.add_argument('--out', help='write here instead of public/sound/lang/<lang>/<clock>')
	ap.add_argument('--dry', action='store_true')
	args = ap.parse_args()

	voice = VOICES[args.lang]
	have = clips(args.lang, args.clock)
	which = args.only.split(',') if args.only else list(have)
	unknown = [c for c in which if c not in have]
	if unknown:
		sys.exit(f'no such clip: {", ".join(unknown)}')

	print(f'{args.lang} {args.clock} — {voice}')
	for code in which:
		how = ('   (as "…,")' if by_comma(args.lang, args.clock, code)
		       else f'   (inside "… {CARRIER[args.lang]}")' if leads(args.clock, code) and args.lang in CARRIER
		       else '')
		as_said = said_as(args.lang, args.clock, have[code])
		if as_said != have[code]:
			how += f'   (said as "{as_said}")'
		print(f'  {code:>7}  {have[code]}{how}')
	if args.dry:
		return

	out = Path(args.out) if args.out else SOUND / args.lang / args.clock
	out.mkdir(parents=True, exist_ok=True)
	tmp = out / '_tmp.mp3'
	for code in which:
		spoken = said_as(args.lang, args.clock, have[code])
		if by_comma(args.lang, args.clock, code):
			said = record(voice, spoken + ',', tmp)
			print(f'  {code}  said as "{said}", by comma')
			shape = TRIM
		elif leads(args.clock, code) and args.lang in CARRIER:
			cut = record_leading(voice, spoken, CARRIER[args.lang], tmp)
			# up to the cut, the silence before the word trimmed, a short fade at the end
			shape = (f'atrim=end={cut:.3f},silenceremove=start_periods=1:start_silence={KEEP}:start_threshold=-50dB,'
			         f'areverse,afade=t=in:d={FADE},areverse')
		else:
			said = record(voice, spoken, tmp)
			if said != spoken:
				print(f'  {code}  said as "{said}"')
			shape = TRIM
		# then as the rest of the library: mono, 24 kHz, 64 kbps AAC
		subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(tmp), '-af', shape,
		                '-ac', '1', '-ar', '24000', '-c:a', 'aac', '-b:a', '64k',
		                str(out / f'{code}.aac')], check=True)
	tmp.unlink(missing_ok=True)
	print(f'wrote {len(which)} files to {out}')


if __name__ == '__main__':
	main()
