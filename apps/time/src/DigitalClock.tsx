import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import FlipCard from './FlipCard'
import { DigitalTime, digitalDigits, stepDigital, twoDigits } from './clock'

type Translate = (key: string) => string

/*
 * The digital clock, as a flip clock: two cards, the hours and the minutes,
 * in 24-hour time, each set with a + above it and a − below. Each button
 * shares its colour with the part it sets, red for the hours and blue for the
 * minutes, as the analog face's hands do.
 *
 * Holding a button keeps it going, so the minutes can be run through without
 * sixty taps: one step at once, then a pause, then steps in quick succession
 * until it is let go.
 *
 * Like the analog face it never mirrors, whatever the interface language.
 */

// the pause before a held button starts repeating, and the pace it repeats at
const HOLD_MS = 420
const REPEAT_MS = 110

type Props = {
	time: DigitalTime,
	onChange: (time: DigitalTime) => void,
	t: Translate,
}

function StepButton({ label, sign, part, onStep }: Readonly<{
	label: string,
	sign: '+' | '−',
	part: 'hours' | 'minutes',
	onStep: () => void,
}>) {
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
	// the latest onStep, so a held button steps from the latest time
	const step = useRef(onStep)
	useEffect(() => {
		step.current = onStep
	})

	const stop = () => {
		if (timer.current) clearTimeout(timer.current)
		timer.current = null
	}
	useEffect(() => stop, [])

	const repeat = () => {
		step.current()
		timer.current = setTimeout(repeat, REPEAT_MS)
	}

	return (
		<button
			type="button"
			className={`step-button ${part}`}
			aria-label={label}
			title={label}
			onPointerDown={(e) => {
				// a press, not a click: the step comes at once, and holding it
				// repeats; the button keeps the pointer if it slides off
				e.preventDefault()
				try {
					e.currentTarget.setPointerCapture(e.pointerId)
				} catch {
					// a pointer the browser does not know cannot be captured; the
					// press still counts, and letting go still stops it
				}
				stop()
				step.current()
				timer.current = setTimeout(repeat, HOLD_MS)
			}}
			onPointerUp={stop}
			onPointerCancel={stop}
			onLostPointerCapture={stop}
			// the keyboard steps on each press, and its own key repeat holds
			onKeyDown={(e: KeyboardEvent) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault()
					step.current()
				}
			}}
		>
			{sign}
		</button>
	)
}

export default function DigitalClock({ time, onChange, t }: Readonly<Props>) {
	// which way each card last went, so a − flips it backwards: decided by the
	// button, not the numbers, so 00 back to 23 still flips back
	const [direction, setDirection] = useState<Record<'hours' | 'minutes', 'forward' | 'back'>>(
		{ hours: 'forward', minutes: 'forward' },
	)
	const step = (part: 'hours' | 'minutes', by: 1 | -1) => {
		setDirection(d => ({ ...d, [part]: by > 0 ? 'forward' : 'back' }))
		onChange(stepDigital(time, part, by))
	}

	const unit = (part: 'hours' | 'minutes') => (
		<div className={`flip-unit ${part}`}>
			<StepButton
				part={part}
				sign="+"
				label={t(part === 'hours' ? 'digital.hourUp' : 'digital.minuteUp')}
				onStep={() => step(part, 1)}
			/>
			<FlipCard value={twoDigits(time[part])} direction={direction[part]} part={part}/>
			<StepButton
				part={part}
				sign="−"
				label={t(part === 'hours' ? 'digital.hourDown' : 'digital.minuteDown')}
				onStep={() => step(part, -1)}
			/>
		</div>
	)

	return (
		<div
			className="digital-clock"
			role="group"
			aria-label={`${t('digital.label')} ${digitalDigits(time)}`}
			dir="ltr"
		>
			{unit('hours')}
			<div className="flip-colon" aria-hidden="true"><span/><span/></div>
			{unit('minutes')}
		</div>
	)
}
