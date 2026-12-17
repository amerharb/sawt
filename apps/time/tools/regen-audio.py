#!/usr/bin/env python3
"""
Record the clips Time says the clock with, for one language.

    python3 tools/regen-audio.py en                  # every en clip
    python3 tools/regen-audio.py en --only h1,past15 # just those — the rest stay
    python3 tools/regen-audio.py en --dry            # print what it would say
    python3 tools/regen-audio.py en --out /tmp/review   # somewhere else

A time is said by stitching short clips together — "quarter past" and then
"six" — so each clip is trimmed of the silence Edge leaves at both ends;
without that the gap at every join would be a pause in the middle of the time.

Needs `pip install edge-tts` (7.3.1 or later) and ffmpeg on PATH.

The words come from src/say.ts (ANALOG_CLIPS), so a clip cannot say anything
the app does not ask for.

Edge is not deterministic: the same text gives a slightly different recording
every run. Do not expect reruns to reproduce byte-identical files, and do not
use a checksum to check whether a file says the right thing.
"""
import argparse
import re
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SAY = ROOT / 'src' / 'say.ts'
SOUND = ROOT / 'public' / 'sound' / 'lang'

# one voice per language, the voices the other apps speak in
VOICES = {
	'en': 'en-US-AvaNeural',
	# Fatima, from the Emirates, as Week's Arabic is: Syria's Amany ends a word
	# stopped on ف with an /s/
	'ar': 'ar-AE-FatimaNeural',
}

# the silence left at each end of a clip after trimming, so a word's first
# consonant and last breath are not clipped off
KEEP = 0.03
TRIM = (f'silenceremove=start_periods=1:start_silence={KEEP}:start_threshold=-50dB,'
        f'areverse,silenceremove=start_periods=1:start_silence={KEEP}:start_threshold=-50dB,areverse')


def clips(lang: str) -> dict[str, str]:
	"""The analog clips of one language, as src/say.ts has them."""
	src = SAY.read_text(encoding='utf-8')
	table = re.search(r'ANALOG_CLIPS[^=]*=\s*\{(.*?)\n\}', src, re.S)
	if not table:
		sys.exit('ANALOG_CLIPS not found in src/say.ts')
	block = re.search(rf'^\t{lang}: \{{(.*?)\n\t\}},', table.group(1), re.S | re.M)
	if not block:
		sys.exit(f'src/say.ts has no "{lang}" clips')
	# single quotes, or double where the words hold an apostrophe: "o'clock"
	pairs = re.findall(r'''^\t\t(\w+): (?:'([^']*)'|"([^"]*)"),$''', block.group(1), re.M)
	return {code: single or double for code, single, double in pairs}


def main() -> None:
	ap = argparse.ArgumentParser()
	ap.add_argument('lang', choices=sorted(VOICES))
	ap.add_argument('--only', help='clip codes, comma-separated; default: all')
	ap.add_argument('--out', help='write here instead of public/sound/lang/<lang>/analog')
	ap.add_argument('--dry', action='store_true')
	args = ap.parse_args()

	voice = VOICES[args.lang]
	have = clips(args.lang)
	which = args.only.split(',') if args.only else list(have)
	unknown = [c for c in which if c not in have]
	if unknown:
		sys.exit(f'no such clip: {", ".join(unknown)}')

	print(f'{args.lang} — {voice}')
	for code in which:
		print(f'  {code:>7}  {have[code]}')
	if args.dry:
		return

	out = Path(args.out) if args.out else SOUND / args.lang / 'analog'
	out.mkdir(parents=True, exist_ok=True)
	tmp = out / '_tmp.mp3'
	for code in which:
		spoken = have[code]
		# The speech service sometimes answers with no audio at all, and keeps
		# refusing that exact request, while the same words with a full stop or
		# comma after them, or a hair faster, come back — the loop Colour's and
		# Week's tools have.
		variants = [(t, r) for t in (spoken, spoken + '.', spoken + ',') for r in ('+0%', '+1%', '-1%')]
		for text, rate in variants:
			tmp.unlink(missing_ok=True)
			done = subprocess.run(['python3', '-m', 'edge_tts', '-v', voice, '-t', text, f'--rate={rate}',
			                       '--write-media', str(tmp)], capture_output=True)
			if done.returncode == 0 and tmp.exists() and tmp.stat().st_size >= 2000:
				if (text, rate) != (spoken, '+0%'):
					print(f'  {code}  said as "{text}" at rate {rate}')
				break
			time.sleep(1)
		else:
			sys.exit(f'{code}: no audio for any variant of "{spoken}"')
		# trimmed, then as the rest of the library: mono, 24 kHz, 64 kbps AAC
		subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(tmp), '-af', TRIM,
		                '-ac', '1', '-ar', '24000', '-c:a', 'aac', '-b:a', '64k',
		                str(out / f'{code}.aac')], check=True)
	tmp.unlink(missing_ok=True)
	print(f'wrote {len(which)} files to {out}')


if __name__ == '__main__':
	main()
