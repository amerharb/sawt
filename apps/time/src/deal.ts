/*
 * Dealing a round's hand of clock cards.
 *
 * A card is a time, its code the time as written — "4:15" on the analog
 * face, "16:05" on the flip clock — so a card's code is also what sada's round
 * results record. A hand is never just random times: half of it comes in
 * pairs that are easy to mistake for each other, so the round asks for
 * reading, not guessing. Analog pairs swap the hands (4:15 and 3:20), or move
 * one of them by a step (4:15 and 4:20, 4:15 and 5:15); digital pairs are a
 * minute or an hour apart, or twelve hours (04:15 and 16:15), which is the
 * 24-hour clock's own trap.
 *
 * The hand is laid out in time order, not shuffled — as Number keeps its
 * numbers and Week its days, the order being part of what is learnt: the
 * face's from 12 round to 11, the flip clock's from 00:00 to 23:59.
 */
import { ClockTime, DigitalTime, MINUTE_STEP, twoDigits } from './clock'
import type { ClockKind } from './settingsStore'

export type Card = { code: string }

export const analogCode = (t: ClockTime) => `${t.hour}:${twoDigits(t.minute)}`
export const digitalCode = (t: DigitalTime) => `${twoDigits(t.hours)}:${twoDigits(t.minutes)}`

export function parseAnalog(code: string): ClockTime {
	const [hour, minute] = code.split(':').map(Number)
	return { hour, minute }
}

export function parseDigital(code: string): DigitalTime {
	const [hours, minutes] = code.split(':').map(Number)
	return { hours, minutes }
}

const pick = <T>(items: readonly T[], random: () => number): T => items[Math.floor(random() * items.length)]

// a time anywhere on the face, to the analog's five minutes or the digital's one
function anyTime(kind: ClockKind, random: () => number): string {
	if (kind === 'analog') {
		const hour = 1 + Math.floor(random() * 12)
		const minute = Math.floor(random() * 12) * MINUTE_STEP
		return analogCode({ hour, minute })
	}
	return digitalCode({ hours: Math.floor(random() * 24), minutes: Math.floor(random() * 60) })
}

// the times easily mistaken for this one
export function neighbours(kind: ClockKind, code: string): string[] {
	if (kind === 'analog') {
		const { hour, minute } = parseAnalog(code)
		const wrapHour = (h: number) => ((h - 1 + 12) % 12) + 1
		const wrapMinute = (m: number) => (m + 60) % 60
		// the hands swapped: the minute hand read as the hour, and the other way
		const swapped = { hour: minute === 0 ? 12 : minute / MINUTE_STEP, minute: (hour % 12) * MINUTE_STEP }
		return [
			swapped,
			{ hour, minute: wrapMinute(minute + MINUTE_STEP) },
			{ hour, minute: wrapMinute(minute - MINUTE_STEP) },
			{ hour: wrapHour(hour + 1), minute },
			{ hour: wrapHour(hour - 1), minute },
		].map(analogCode).filter(c => c !== code)
	}
	const { hours, minutes } = parseDigital(code)
	return [
		{ hours, minutes: (minutes + 1) % 60 },
		{ hours, minutes: (minutes + 59) % 60 },
		{ hours: (hours + 1) % 24, minutes },
		{ hours: (hours + 23) % 24, minutes },
		{ hours: (hours + 12) % 24, minutes },
	].map(digitalCode).filter(c => c !== code)
}

// where a time falls in the order the hand is laid out in: minutes from
// 12:00 on the face, from midnight on the flip clock
export function minuteOfDay(kind: ClockKind, code: string): number {
	if (kind === 'analog') {
		const { hour, minute } = parseAnalog(code)
		return (hour % 12) * 60 + minute
	}
	const { hours, minutes } = parseDigital(code)
	return hours * 60 + minutes
}

/*
 * A hand of `size` different times, in time order: a time at random, then
 * one of its neighbours beside it, and so on until the hand is full.
 */
export function deal(kind: ClockKind, size: number, random: () => number = Math.random): Card[] {
	const hand = new Set<string>()
	while (hand.size < size) {
		const time = anyTime(kind, random)
		if (hand.has(time)) continue
		hand.add(time)
		if (hand.size >= size) break
		const near = neighbours(kind, time).filter(c => !hand.has(c))
		if (near.length > 0) hand.add(pick(near, random))
	}
	return [...hand]
		.sort((a, b) => minuteOfDay(kind, a) - minuteOfDay(kind, b))
		.map(code => ({ code }))
}
