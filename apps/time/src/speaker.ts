/*
 * Plays a time as a row of clips, one straight after another.
 *
 * Through the Web Audio API rather than an <audio> element per clip: an
 * element starts the next clip only when it hears the last one end, which
 * leaves a gap of its own at every join, where a scheduled buffer starts on
 * the audio clock's own time. The clips are trimmed when recorded (see
 * tools/regen-audio.py), so GAP is the whole of the pause between two words.
 */

import { getAudioBlob } from './audioCache'

// the breath between two clips of one time, in seconds
const GAP = 0.05

// one AudioContext for the page, created on first use (a tap by then)
let ctx: AudioContext | null = null
function audioContext(): AudioContext | null {
	try {
		const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
		if (!Ctor) return null
		ctx = ctx ?? new Ctor()
		if (ctx.state === 'suspended') void ctx.resume()
		return ctx
	} catch {
		return null
	}
}

/*
 * Build and resume the context now, from inside a tap. Safari only lets a
 * context start from a gesture, and a time said after the hands rest is said
 * from a timer, when the tap is long over — so every tap calls this first.
 */
export function unlockAudio(): void {
	audioContext()
}

// each clip fetched and decoded once a visit; fetched from the sound cache
// when it is there, and kept in it when it is not, as the other apps keep
// what they play (see audioCache.ts)
const buffers = new Map<string, Promise<AudioBuffer>>()
function load(audio: AudioContext, url: string): Promise<AudioBuffer> {
	let buffer = buffers.get(url)
	if (!buffer) {
		buffer = getAudioBlob(url)
			.then(blob => {
				if (!blob) throw new Error(`${url}: not found`)
				return blob.arrayBuffer()
			})
			.then(data => audio.decodeAudioData(data))
		// a clip that failed is asked for again next time, not remembered failed
		buffer.catch(() => buffers.delete(url))
		buffers.set(url, buffer)
	}
	return buffer
}

// fetch and decode these now, so the first time said has nothing to wait for;
// settles once all of them have, whether or not each one could be had
export async function preload(urls: string[]): Promise<void> {
	const audio = audioContext()
	if (!audio) return
	await Promise.allSettled(urls.map(url => load(audio, url)))
}

// what is playing now, and a count that tells a call it has been overtaken
let sources: AudioBufferSourceNode[] = []
let turn = 0

export function stopSaying(): void {
	turn++
	for (const source of sources) {
		try {
			source.stop()
		} catch {
			// not started yet, or already over
		}
	}
	sources = []
}

/*
 * Say these clips, back to back, stopping whatever was being said. Resolves
 * true once the last one has finished, or false if it was stopped, overtaken
 * by another call, or could not be played.
 */
export async function sayClips(urls: string[]): Promise<boolean> {
	stopSaying()
	const mine = turn
	const audio = audioContext()
	if (!audio || urls.length === 0) return false
	let clips: AudioBuffer[]
	try {
		clips = await Promise.all(urls.map(url => load(audio, url)))
	} catch {
		return false
	}
	if (mine !== turn) return false
	let at = audio.currentTime + 0.02
	const playing = clips.map(clip => {
		const source = audio.createBufferSource()
		source.buffer = clip
		source.connect(audio.destination)
		source.start(at)
		at += clip.duration + GAP
		return source
	})
	sources = playing
	return new Promise(resolve => {
		playing[playing.length - 1].onended = () => resolve(mine === turn)
	})
}
