import { HOURS, handAngles, polar } from './clock'
import { parseAnalog, parseDigital } from './deal'
import { twoDigits } from './clock'
import type { ClockKind } from './settingsStore'

/*
 * A card in the game: a clock too small to set, showing one time to be read.
 * The analog card is the big face without its minute numbers — those are a
 * help for setting the hands, and reading a clock without them is the point —
 * so it keeps the hour numbers, the minute marks and its hands in their
 * colours. The digital card is the flip clock's two cards at rest. Neither
 * mirrors.
 */
export default function ClockCard({ kind, code }: Readonly<{ kind: ClockKind, code: string }>) {
	if (kind === 'digital') {
		const { hours, minutes } = parseDigital(code)
		return (
			<span className="card-digital" dir="ltr" aria-hidden="true">
				<span className="card-flip">{twoDigits(hours)}</span>
				<span className="card-colon"/>
				<span className="card-flip">{twoDigits(minutes)}</span>
			</span>
		)
	}
	const time = parseAnalog(code)
	const angles = handAngles(time)
	const hand = (deg: number, length: number) => polar(length, deg)
	const hour = hand(angles.hour, 24)
	const minute = hand(angles.minute, 36)
	return (
		<svg className="card-analog" viewBox="-50 -50 100 100" aria-hidden="true">
			<circle className="card-face" r={47}/>
			{Array.from({ length: 60 }, (_, m) => {
				const five = m % 5 === 0
				const from = polar(five ? 39 : 41.5, m * 6)
				const to = polar(44, m * 6)
				return <line key={m} className={five ? 'card-tick five' : 'card-tick'} x1={from.x} y1={from.y} x2={to.x} y2={to.y}/>
			})}
			{HOURS.map((h, i) => {
				const at = polar(31, i * 30)
				return <text key={h} className="card-number" x={at.x} y={at.y}>{h}</text>
			})}
			<line className="card-hand minute" x1={0} y1={0} x2={minute.x} y2={minute.y}/>
			<line className="card-hand hour" x1={0} y1={0} x2={hour.x} y2={hour.y}/>
			<circle className="card-pin" r={2.6}/>
		</svg>
	)
}
