import { useState } from 'react'

/*
 * One card of a flip clock: two digits on a card split across the middle,
 * that flips to its next value the way the real thing does.
 *
 * Going forward — a + — a flip clock shows the change in two movements. The
 * top half of the old value falls forward and down, uncovering the new
 * value's top half behind it; then the new value's bottom half swings down
 * over the old one's. Going back — a − — it is the same film run backwards,
 * as if the card went back in time: the old value's bottom half lifts up to
 * the hinge, uncovering the new value's bottom half, and then the new value's
 * top half rises back up over the old one's. So the card is drawn as four
 * halves, two still and two flaps:
 *
 *                  forward             back
 *   still, top     new (uncovered)     old (then covered)
 *   still, bottom  old (then covered)  new (uncovered)
 *   first flap     old top, falls      old bottom, lifts
 *   second flap    new bottom, lands   new top, rises
 *
 * The flaps are only there while a change is under way; once the second has
 * finished, the old value is let go and the card is two still halves again.
 * A change that comes before the last one has finished — a button held down —
 * starts from what the card was showing, so it keeps flipping rather than
 * jumping.
 */

const reducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true

type Props = {
	value: string,
	// which way the last change went: on with a +, back with a −
	direction: 'forward' | 'back',
	// the part of the time it shows, which colours it
	part: 'hours' | 'minutes',
}

export default function FlipCard({ value, direction, part }: Readonly<Props>) {
	// what the card is flipping from and to, and which way; from and to are
	// equal when it is still
	const [flip, setFlip] = useState({ from: value, to: value, back: false })
	if (flip.to !== value) {
		// with motion reduced there is no flip, so the card just changes —
		// and no animation will ever end to let the old value go
		setFlip({ from: reducedMotion() ? value : flip.to, to: value, back: direction === 'back' })
	}
	const flipping = flip.from !== flip.to
	const settle = () => setFlip(f => ({ ...f, from: f.to }))

	const half = (where: 'top' | 'bottom', shows: string, flap?: string, onEnd?: () => void) => (
		<div
			className={`flip-half ${where}${flap ? ` flap ${flap}` : ''}`}
			aria-hidden="true"
			onAnimationEnd={onEnd}
		>
			<span>{shows}</span>
		</div>
	)

	// the still halves: each shows the new value on the side it is uncovered
	// on, and the old one on the side a flap will cover
	const stillTop = flipping && flip.back ? flip.from : flip.to
	const stillBottom = flipping && !flip.back ? flip.from : flip.to

	return (
		<div className={`flip-card ${part}`}>
			{half('top', stillTop)}
			{half('bottom', stillBottom)}
			{flipping && (
				// keyed by the change, so a new one starts the movement again
				<div key={`${flip.from}-${flip.to}`} className="flip-flaps">
					{flip.back ? (
						<>
							{half('bottom', flip.from, 'lift')}
							{half('top', flip.to, 'rise', settle)}
						</>
					) : (
						<>
							{half('top', flip.from, 'fall')}
							{half('bottom', flip.to, 'land', settle)}
						</>
					)}
				</div>
			)}
			<div className="flip-hinge" aria-hidden="true"/>
		</div>
	)
}
