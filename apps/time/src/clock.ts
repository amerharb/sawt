/*
 * The analog clock's arithmetic, kept apart from its drawing so it can be
 * tested on its own.
 *
 * A time here is what a clock face shows: an hour from 1 to 12 and a minute.
 * On the analog face the minute moves in steps of five — the twelve places
 * the minute numbers stand — so the hands can be set by tapping a place on
 * the face rather than dragged.
 */

export type ClockTime = {
	// 1 to 12, as the face numbers it
	hour: number,
	// 0 to 59; a multiple of MINUTE_STEP on the analog face
	minute: number,
}

// the analog face's minute steps: the twelve places a minute number stands
export const MINUTE_STEP = 5

// the twelve places round the face, clockwise from the top, as hours
export const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
// and as minutes
export const MINUTES = HOURS.map(h => (h % 12) * MINUTE_STEP)

/*
 * Where each hand points, in degrees clockwise from 12. The hour hand moves
 * on as the minutes pass, as a real clock's does: at half past four it is
 * halfway between the 4 and the 5, which is half of what reading a clock is.
 */
export function handAngles(time: ClockTime): { hour: number, minute: number } {
	return {
		hour: ((time.hour % 12) + time.minute / 60) * 30,
		minute: time.minute * 6,
	}
}

/*
 * The angle to turn a hand to, given where it is now: the same direction on
 * the face, reached the short way round. The hour hand turns so: 12 to 1 is a
 * step on, not eleven hours back. Half the face either way — 1 to 7, 6 to
 * 12 — has no short way, and then it goes on, clockwise, as a clock does.
 */
export function shortestTurn(from: number, to: number): number {
	const delta = ((to - from) % 360 + 540) % 360 - 180
	return from + (delta === -180 ? 180 : delta)
}

/*
 * The minute hand turns by the minutes, not the short way: a tap on the
 * minutes changes them within the hour the hour hand holds, so 55 past to 5
 * past is fifty minutes back — anticlockwise most of the way round — and 5
 * to 55 the same forward. The hour hand, which carries the minutes too, then
 * drifts back as the minute hand sweeps back, and the two move as one clock.
 */
export function minuteTurn(from: number, fromMinute: number, toMinute: number): number {
	return from + (toMinute - fromMinute) * 6
}

// the time now, the minute brought to the nearest step the face can show
export function nowOnFace(date: Date = new Date()): ClockTime {
	let hour = date.getHours()
	let minute = Math.round(date.getMinutes() / MINUTE_STEP) * MINUTE_STEP
	if (minute === 60) {
		minute = 0
		hour += 1
	}
	return { hour: (hour % 12) || 12, minute }
}

// 4:05, as the display shows it
export function digits(time: ClockTime): string {
	return `${time.hour}:${String(time.minute).padStart(2, '0')}`
}

// a point on the face: `r` from the centre, `deg` clockwise from 12
export function polar(r: number, deg: number): { x: number, y: number } {
	const a = (deg * Math.PI) / 180
	return { x: r * Math.sin(a), y: -r * Math.cos(a) }
}

/*
 * The slice of a ring that answers a tap on one place of the face: from
 * `inner` to `outer`, fifteen degrees either side of `deg`. Twelve of them
 * tile the ring, so every tap on it lands on exactly one place.
 */
export function wedge(inner: number, outer: number, deg: number): string {
	const p = (r: number, d: number) => {
		const { x, y } = polar(r, d)
		return `${x.toFixed(3)} ${y.toFixed(3)}`
	}
	const a0 = deg - 15
	const a1 = deg + 15
	return [
		`M ${p(inner, a0)}`,
		`L ${p(outer, a0)}`,
		`A ${outer} ${outer} 0 0 1 ${p(outer, a1)}`,
		`L ${p(inner, a1)}`,
		`A ${inner} ${inner} 0 0 0 ${p(inner, a0)}`,
		'Z',
	].join(' ')
}

/*
 * The digital clock's time: 24-hour, to the minute. It is kept apart from the
 * analog face's, which runs on twelve hours and fives — turning one into the
 * other would lose the half of the day or the minute.
 */
export type DigitalTime = {
	// 0 to 23
	hours: number,
	// 0 to 59
	minutes: number,
}

// the time now, as the digital clock shows it
export function nowDigital(date: Date = new Date()): DigitalTime {
	return { hours: date.getHours(), minutes: date.getMinutes() }
}

/*
 * One step of a + or − button. Each part wraps on its own — 59 and one more
 * minute is 00, with the hour left where it is — the way a clock's setting
 * buttons work, so that setting the minutes never moves the hours.
 */
export function stepDigital(time: DigitalTime, part: 'hours' | 'minutes', by: number): DigitalTime {
	const size = part === 'hours' ? 24 : 60
	return { ...time, [part]: (time[part] + by + size) % size }
}

// 16:05, as the display shows the digital clock
export const twoDigits = (n: number) => String(n).padStart(2, '0')
export const digitalDigits = (time: DigitalTime) => `${twoDigits(time.hours)}:${twoDigits(time.minutes)}`
