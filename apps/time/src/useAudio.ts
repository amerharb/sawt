/*
 * Time's sound behind one hook, in the shape the game expects of every app's
 * (see AudioControls in @sawt/game): the mute toggle (🔊/🔇), a time said now
 * or after a pause, and the short feedback sounds.
 *
 * A time is a row of clips, said through the Web Audio player in speaker.ts —
 * so here a prompt is a list of clip urls rather than one file. The feedback
 * sounds are the other apps' own files, played the way they play them: a
 * fresh element inside the tap that caused them.
 */
import { useCallback, useRef, useState } from 'react'
import { sayClips, stopSaying, unlockAudio } from './speaker'

// `taken` is the courtyard's: someone else got there first
export type FxName = 'correct' | 'wrong' | 'giveup' | 'complete' | 'stopped' | 'taken'

function playFx(name: FxName) {
	try {
		new Audio(`/sound/fx/${name}.aac`).play().catch(() => {})
	} catch {
		// ignore
	}
}

// onPlayed is called after a time has been said (saying it may have added its
// clips to the cache, so the caller can refresh its count)
export function useAudio(onPlayed?: () => void) {
	// 🔇: when muted, nothing plays. A ref mirrors the state so a pending timer
	// always sees the current value.
	const [muted, setMuted] = useState(false)
	const mutedRef = useRef(false)
	// a time waiting to be said — the next prompt, or the clock once its hands
	// rest — so it can be called off
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

	const cancelPrompt = useCallback(() => {
		if (timer.current) clearTimeout(timer.current)
		timer.current = null
	}, [])

	const stopSound = useCallback(() => {
		cancelPrompt()
		stopSaying()
	}, [cancelPrompt])

	// say these clips now, stopping whatever was being said
	const play = useCallback(async (urls: string[]) => {
		if (mutedRef.current) return
		unlockAudio()
		await sayClips(urls)
		onPlayed?.()
	}, [onPlayed])

	// say them after a pause; another call, stopSound or cancelPrompt calls it off
	const schedulePrompt = useCallback((urls: string[], delayMs: number) => {
		cancelPrompt()
		timer.current = setTimeout(() => {
			timer.current = null
			void play(urls)
		}, delayMs)
	}, [cancelPrompt, play])

	const fx = useCallback((name: FxName) => {
		if (!mutedRef.current) playFx(name)
	}, [])

	// the AudioContext may only start inside a tap — see speaker.ts
	const unlock = useCallback(() => unlockAudio(), [])

	// muting also silences what is being said, and what is waiting to be
	const toggleMute = () => {
		const next = !muted
		mutedRef.current = next
		if (next) stopSound()
		setMuted(next)
	}

	return { muted, toggleMute, stopSound, play, schedulePrompt, cancelPrompt, fx, unlock }
}
