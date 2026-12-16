import type { ClockKind } from './settingsStore'

// the two clocks, as the top bar's switch and ⚙️'s segments both show them
export const CLOCK_OPTIONS: { value: ClockKind, icon: string, key: string }[] = [
	{ value: 'analog', icon: '🕒', key: 'clock.analog' },
	{ value: 'digital', icon: '🔢', key: 'clock.digital' },
]
