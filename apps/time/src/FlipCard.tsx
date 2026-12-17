import { useState } from 'react'

/*
 * One card of a flip clock: two digits on a card split across the middle,
 * that flips to its next value the way the real thing does.
 *
 * A flip clock shows the change in two movements. The top half of the old
 * value falls forward and down, uncovering the new value's top half behind
 * it; then the new value's bottom half swings down over the old one's. So the
 * card is drawn as four halves:
 *
 *   still, top     the new value   — uncovered as the flap falls
 *   still, bottom  the old value   — covered as the second flap lands
 *   flap, top      the old value   — falls from upright to flat
 *   flap, bottom   the new value   — lands from flat to upright
 *
 * The flaps are only there while a change is under way; once the second has
 * landed, the old value is let go and the card is two still halves again.
 * A change that comes before the last one has landed — a + held down — starts
 * from what the card was showing, so it keeps flipping rather than jumping.
 */

const reducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true

type Props = {
	value: string,
	// the colour of the card's edge, saying which part of the time it is
	part: 'hours' | 'minutes',
}

export default function FlipCard({ value, part }: Readonly<Props>) {
	// what the card is flipping from and to; equal when it is still
	const [flip, setFlip] = useState({ from: value, to: value })
	if (flip.to !== value) {
		// with motion reduced there is no flip, so the card just changes —
		// and no animation will ever end to let the old value go
		setFlip({ from: reducedMotion() ? value : flip.to, to: value })
	}
	const flipping = flip.from !== flip.to

	const half = (where: 'top' | 'bottom', shows: string, flap = false) => (
		<div className={`flip-half ${where}${flap ? ' flap' : ''}`} aria-hidden="true">
			<span>{shows}</span>
		</div>
	)

	return (
		<div className={`flip-card ${part}`}>
			{half('top', flip.to)}
			{half('bottom', flipping ? flip.from : flip.to)}
			{flipping && (
				// keyed by the change, so a new one starts the movement again
				<div key={`${flip.from}-${flip.to}`} className="flip-flaps">
					{half('top', flip.from, true)}
					<div
						className="flip-half bottom flap"
						aria-hidden="true"
						onAnimationEnd={() => setFlip(f => ({ ...f, from: f.to }))}
					>
						<span>{flip.to}</span>
					</div>
				</div>
			)}
			<div className="flip-hinge" aria-hidden="true"/>
		</div>
	)
}
