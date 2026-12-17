import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ClockTime, HOURS, MINUTES, digits, handAngles, minuteTurn, polar, shortestTurn, wedge } from './clock'

type Translate = (key: string) => string

/*
 * The analog face, set by tapping rather than dragging. It is two rings, and
 * each one moves its own hand:
 *
 *   the inner ring holds the hour numbers — tap the 6 and the hour hand goes
 *   to 6;
 *   the outer ring holds the minutes, in fives — tap the 30 and the minute
 *   hand goes to half past.
 *
 * Each ring is cut into twelve slices, one per place, so a tap anywhere in a
 * slice counts, not only on the number itself. The hands and the numbers share
 * a colour with their ring, which is how a child is told which tap moves which
 * hand without a word of explanation.
 *
 * The face never mirrors, whatever the interface language: the page sets no
 * `dir` (see usePageLanguage), and only the parts that read in a language
 * take one, which the clock does not.
 */

// the rings, in the face's own units: it is 200 across, centred on 0
const FACE = 97
const MINUTE_RING = { inner: 68, outer: FACE }
const HOUR_RING = { inner: 22, outer: 68 }
const HOUR_NUMBER_AT = 50
const MINUTE_NUMBER_AT = 85
const HOUR_HAND = 38
const MINUTE_HAND = 70

type Props = {
	time: ClockTime,
	onChange: (time: ClockTime) => void,
	t: Translate,
}

const fill = (template: string, n: number) => template.replace('{n}', String(n))

// Enter and Space press a slice, as they would a button
const pressOnKey = (act: () => void) => (e: KeyboardEvent) => {
	if (e.key === 'Enter' || e.key === ' ') {
		e.preventDefault()
		act()
	}
}

export default function AnalogClock({ time, onChange, t }: Readonly<Props>) {
	/*
	 * Where the hands are drawn, in degrees counted on from wherever they were:
	 * the hour hand the short way round, the minute hand by the minutes, back
	 * when they go down and on when they go up (see minuteTurn). Updated while
	 * rendering, from the time it last drew — React's pattern for state that
	 * follows a prop.
	 */
	const target = handAngles(time)
	const [drawn, setDrawn] = useState({ time: digits(time), minuteOf: time.minute, hour: target.hour, minute: target.minute })
	if (drawn.time !== digits(time)) {
		setDrawn({
			time: digits(time),
			minuteOf: time.minute,
			hour: shortestTurn(drawn.hour, target.hour),
			minute: minuteTurn(drawn.minute, drawn.minuteOf, time.minute),
		})
	}

	return (
		<svg
			className="analog-clock"
			viewBox="-100 -100 200 200"
			role="group"
			aria-label={t('clock.label')}
		>
			<circle className="clock-face" r={FACE}/>

			{/* the slices that answer a tap: hours inside, minutes outside */}
			{HOURS.map((hour, i) => (
				<path
					key={`hour-${hour}`}
					className={'clock-wedge hour' + (hour === time.hour ? ' selected' : '')}
					d={wedge(HOUR_RING.inner, HOUR_RING.outer, i * 30)}
					role="button"
					tabIndex={0}
					aria-label={fill(t('clock.hour'), hour)}
					aria-pressed={hour === time.hour}
					onClick={() => onChange({ ...time, hour })}
					onKeyDown={pressOnKey(() => onChange({ ...time, hour }))}
				/>
			))}
			{MINUTES.map((minute, i) => (
				<path
					key={`minute-${minute}`}
					className={'clock-wedge minute' + (minute === time.minute ? ' selected' : '')}
					d={wedge(MINUTE_RING.inner, MINUTE_RING.outer, i * 30)}
					role="button"
					tabIndex={0}
					aria-label={fill(t('clock.minute'), minute)}
					aria-pressed={minute === time.minute}
					onClick={() => onChange({ ...time, minute })}
					onKeyDown={pressOnKey(() => onChange({ ...time, minute }))}
				/>
			))}

			{/* the line between the two rings, and the minute marks along it */}
			<circle className="clock-ring-line" r={MINUTE_RING.inner}/>
			{Array.from({ length: 60 }, (_, m) => {
				const five = m % 5 === 0
				const from = polar(MINUTE_RING.inner, m * 6)
				const to = polar(MINUTE_RING.inner + (five ? 8 : 4), m * 6)
				return (
					<line
						key={`tick-${m}`}
						className={five ? 'clock-tick five' : 'clock-tick'}
						x1={from.x} y1={from.y} x2={to.x} y2={to.y}
					/>
				)
			})}

			{/* the numbers, the chosen one of each ring ringed */}
			{HOURS.map((hour, i) => {
				const at = polar(HOUR_NUMBER_AT, i * 30)
				return (
					<g key={`hour-number-${hour}`} className={'clock-number hour' + (hour === time.hour ? ' selected' : '')}>
						<circle cx={at.x} cy={at.y} r={12}/>
						<text x={at.x} y={at.y}>{hour}</text>
					</g>
				)
			})}
			{MINUTES.map((minute, i) => {
				const at = polar(MINUTE_NUMBER_AT, i * 30)
				return (
					<g key={`minute-number-${minute}`} className={'clock-number minute' + (minute === time.minute ? ' selected' : '')}>
						<circle cx={at.x} cy={at.y} r={8.5}/>
						<text x={at.x} y={at.y}>{String(minute).padStart(2, '0')}</text>
					</g>
				)
			})}

			{/* the hands, minute under hour so the short one is never hidden */}
			<g className="clock-hand minute" style={{ transform: `rotate(${drawn.minute}deg)` }}>
				<line x1={0} y1={10} x2={0} y2={-MINUTE_HAND}/>
			</g>
			<g className="clock-hand hour" style={{ transform: `rotate(${drawn.hour}deg)` }}>
				<line x1={0} y1={8} x2={0} y2={-HOUR_HAND}/>
			</g>
			<circle className="clock-pin" r={4}/>
		</svg>
	)
}
