/*
 * Time in saha's courtyard.
 *
 * saha deals a board from the codes every player in a room can play, and a
 * code there is lower-case letters, digits and hyphens, at most 400 of them a
 * player. Time's own codes — "3:45" on the face, "15:45" on the flip clock —
 * are neither, so a raced card is a time of day as four digits, "1545", and
 * each child draws it on their own clock and hears it in their own language:
 * a room can hold a child reading the face beside one reading the flip clock.
 *
 * What each clock offers is what it can show. The face shows twelve hours,
 * so it offers the times from 00:00 to 11:55 — 12:05 on the face is "0005" —
 * and the flip clock all 24. Both go in fives: the flip clock's 1440 minutes
 * are more than saha takes, and fives are what the two clocks share. A room
 * of flip clocks races the whole day; a room with a face in it, the morning.
 */
import { analogCode, digitalCode, parseAnalog, parseDigital } from './deal'
import type { ClockKind } from './settingsStore'

const pad = (n: number) => String(n).padStart(2, '0')

const FIVES = Array.from({ length: 12 }, (_, i) => i * 5)

/** Every code a clock can play in a courtyard, in time order. */
export function racePool(kind: ClockKind): string[] {
	const hours = kind === 'analog' ? 12 : 24
	return Array.from({ length: hours }, (_, h) => FIVES.map(m => pad(h) + pad(m))).flat()
}

/** The courtyard's code for one of this clock's cards. */
export function toRace(kind: ClockKind, code: string): string {
	if (kind === 'analog') {
		const { hour, minute } = parseAnalog(code)
		return pad(hour % 12) + pad(minute)
	}
	const { hours, minutes } = parseDigital(code)
	return pad(hours) + pad(minutes)
}

/**
 * This clock's card for a courtyard's code. A face given an afternoon — which
 * a room with a face in it never deals — reads it on its twelve hours.
 */
export function fromRace(kind: ClockKind, code: string): string {
	const hours = Number(code.slice(0, 2))
	const minutes = Number(code.slice(2, 4))
	return kind === 'analog'
		? analogCode({ hour: hours % 12 || 12, minute: minutes })
		: digitalCode({ hours, minutes })
}

/**
 * A raced board in time order, as the solo hand is laid out — saha's order is
 * a shuffle, and a courtyard is no reason to put a quarter past nine before
 * eight o'clock. Four digits sort as the times they are.
 */
export const inTimeOrder = (codes: string[]): string[] => [...codes].sort()
