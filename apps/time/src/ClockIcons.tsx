import type { ClockKind } from './settingsStore'

/*
 * The two clocks, drawn small for ⚙️'s switch, in place of the 🕒 and 🔢
 * emoji, which every platform draws differently. Each is the clock it stands
 * for in miniature: the analog face with its hands in their colours — red for
 * the hour, blue for the minute — and the flip clock's two dark cards with
 * their hinge. Both are drawn in the theme's colours where the clock itself
 * is, and the flip cards stay dark in both themes, as the real ones do.
 */
export default function ClockIcon({ kind }: Readonly<{ kind: ClockKind }>) {
	if (kind === 'analog') {
		return (
			<svg className="clock-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<circle cx="12" cy="12" r="10.25" className="clock-icon-face"/>
				<g className="clock-icon-ticks">
					<line x1="12" y1="2.9" x2="12" y2="4.9"/>
					<line x1="21.1" y1="12" x2="19.1" y2="12"/>
					<line x1="12" y1="21.1" x2="12" y2="19.1"/>
					<line x1="2.9" y1="12" x2="4.9" y2="12"/>
				</g>
				{/* 11:14, as the digital icon reads: the minute hand just short of the 3,
				    the hour hand a little past the 11 */}
				<line x1="12" y1="12" x2="18.56" y2="11.31" className="clock-icon-minute"/>
				<line x1="12" y1="12" x2="10.28" y2="7.95" className="clock-icon-hour"/>
				<circle cx="12" cy="12" r="1.3" className="clock-icon-pin"/>
			</svg>
		)
	}
	return (
		<svg className="clock-icon" viewBox="0 0 32 24" aria-hidden="true" focusable="false">
			{/* 11:14, the time the analog icon shows */}
			{[{ x: 1, text: '11' }, { x: 18, text: '14' }].map(card => (
				<g key={card.x}>
					<rect x={card.x} y="2" width="13" height="20" rx="2.5" className="clock-icon-card"/>
					<text x={card.x + 6.5} y="12.4" className="clock-icon-digits">{card.text}</text>
					<line x1={card.x} y1="12" x2={card.x + 13} y2="12" className="clock-icon-hinge"/>
				</g>
			))}
			<circle cx="16" cy="9.5" r="1" className="clock-icon-colon"/>
			<circle cx="16" cy="14.5" r="1" className="clock-icon-colon"/>
		</svg>
	)
}
