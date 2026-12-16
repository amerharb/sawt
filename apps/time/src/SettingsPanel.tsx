import { useEffect, useRef, useState } from 'react'
import { ClockKind, Settings, SpeakWhen, Theme } from './settingsStore'
import { CLOCK_OPTIONS } from './clockOptions'

// structural type so this stays app-agnostic (no import from i18n)
type Translate = (key: string) => string

const THEME_OPTIONS: { value: Theme, icon: string, key: string }[] = [
	{ value: 'system', icon: '🖥️', key: 'theme.system' },
	{ value: 'light', icon: '☀️', key: 'theme.light' },
	{ value: 'dark', icon: '🌙', key: 'theme.dark' },
]

const SPEAK_OPTIONS: { value: SpeakWhen, icon: string, key: string }[] = [
	{ value: 'pause', icon: '⏳', key: 'speak.pause' },
	{ value: 'press', icon: '👆', key: 'speak.press' },
]

/*
 * One panel for now: the theme, the interface language, which clock is
 * shown and when the time is said. The other apps' tabs — sounds, the game,
 * the account — come to Time with the things they hold.
 */
type Props = {
	settings: Settings,
	t: Translate,
	uiLanguages: { code: string, display: string }[],
	onChange: (settings: Settings) => void,
}

export default function SettingsPanel({ settings, t, uiLanguages, onChange }: Readonly<Props>) {
	const [open, setOpen] = useState(false)
	const containerRef = useRef<HTMLDivElement | null>(null)

	// close the panel when clicking anywhere outside it
	useEffect(() => {
		if (!open) return
		const handleOutside = (e: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', handleOutside)
		return () => document.removeEventListener('mousedown', handleOutside)
	}, [open])

	const setClock = (clock: ClockKind) => onChange({ ...settings, clock })

	return (
		<div className="settings" ref={containerRef}>
			<button
				type="button"
				className={open ? 'settings-button open' : 'settings-button'}
				aria-label={t('settings.title')}
				aria-expanded={open}
				title={t('settings.title')}
				onClick={() => setOpen(o => !o)}
			>
				⚙️
			</button>

			{open && (
				<div className="settings-panel" role="dialog" aria-label={t('settings.title')}>
					<div className="settings-row">
						<div className="settings-segmented" role="group" aria-label={t('group.theme')}>
							{THEME_OPTIONS.map(opt => (
								<button
									key={opt.value}
									type="button"
									className={settings.theme === opt.value ? 'segment selected' : 'segment'}
									aria-pressed={settings.theme === opt.value}
									aria-label={t(opt.key)}
									title={t(opt.key)}
									onClick={() => onChange({ ...settings, theme: opt.value })}
								>
									{opt.icon}
								</button>
							))}
						</div>
					</div>

					<div className="settings-row">
						<label className="settings-uilang">
							<select
								className="language-select"
								aria-label={t('uiLanguage')}
								title={t('uiLanguage')}
								value={settings.uiLanguage}
								onChange={(e) => onChange({ ...settings, uiLanguage: e.target.value as Settings['uiLanguage'] })}
							>
								{uiLanguages.map(l => (
									<option key={`ui-${l.code}`} value={l.code}>{l.display}</option>
								))}
							</select>
						</label>
					</div>

					<div className="settings-row">
						<div className="settings-segmented" role="group" aria-label={t('group.clock')}>
							{CLOCK_OPTIONS.map(opt => (
								<button
									key={opt.value}
									type="button"
									className={settings.clock === opt.value ? 'segment selected' : 'segment'}
									aria-pressed={settings.clock === opt.value}
									aria-label={t(opt.key)}
									title={t(opt.key)}
									onClick={() => setClock(opt.value)}
								>
									{opt.icon}
								</button>
							))}
						</div>
					</div>

					<div className="settings-row">
						<div className="settings-segmented" role="group" aria-label={t('group.speak')}>
							{SPEAK_OPTIONS.map(opt => (
								<button
									key={opt.value}
									type="button"
									className={settings.speak === opt.value ? 'segment selected' : 'segment'}
									aria-pressed={settings.speak === opt.value}
									aria-label={t(opt.key)}
									title={t(opt.key)}
									onClick={() => onChange({ ...settings, speak: opt.value })}
								>
									{opt.icon}
								</button>
							))}
						</div>
					</div>

					<div className="settings-about">
						<span>v{__APP_VERSION__}</span>
						<a
							href="https://github.com/amerharb/sawt"
							target="_blank"
							rel="noopener noreferrer"
						>
							Amer Harb · GitHub
						</a>
					</div>
				</div>
			)}
		</div>
	)
}
