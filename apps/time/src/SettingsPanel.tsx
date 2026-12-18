import { useEffect, useRef, useState } from 'react'
import { COPY_ICON, COPY_TITLE, useCopyLink } from '@sawt/ui'
import { ClockKind, ROUND_LENGTHS, Settings, Theme } from './settingsStore'
import ClockIcon from './ClockIcons'
import { AccountSetting, AvatarSetting } from '@sawt/game'
import type { Baab } from '@sawt/game'
import type { SoundLanguage } from './say'

// structural type so this stays app-agnostic (no import from i18n)
type Translate = (key: string) => string

// the two clocks, ⚙️ being the one place to switch between them, each drawn
// rather than shown as an emoji (see ClockIcons)
const CLOCK_OPTIONS: { value: ClockKind, key: string }[] = [
	{ value: 'analog', key: 'clock.analog' },
	{ value: 'digital', key: 'clock.digital' },
]

const THEME_OPTIONS: { value: Theme, icon: string, key: string }[] = [
	{ value: 'system', icon: '🖥️', key: 'theme.system' },
	{ value: 'light', icon: '☀️', key: 'theme.light' },
	{ value: 'dark', icon: '🌙', key: 'theme.dark' },
]

/*
 * Four tabs, as the other apps have: 👁️ what you see, 👂 what you hear, 🕹️
 * the game — how long a round is — and 👤 you: who is signed in, and 💬, a
 * word back to us. The version sits under all four, since it belongs to the panel and
 * not to any one tab.
 */
const TABS = [
	{ id: 'see', icon: '👁️', key: 'tab.see' },
	{ id: 'hear', icon: '👂', key: 'tab.hear' },
	{ id: 'play', icon: '🕹️', key: 'tab.play' },
	{ id: 'me', icon: '👤', key: 'tab.profile' },
] as const

type TabId = typeof TABS[number]['id']

type Props = {
	settings: Settings,
	t: Translate,
	uiLanguages: { code: string, display: string }[],
	// every language the time can be said in, named in the interface language
	languages: { code: SoundLanguage, display: string }[],
	// true while ✈️ is downloading, and how many sounds the cache holds
	caching: boolean,
	cachedCount: number,
	onChange: (settings: Settings) => void,
	onClearCache: () => void,
	// the session, and the sign-in sheet's opener; both absent while sign-in
	// is off, and then 👤 says it is still to come
	account?: Baab,
	onSignIn?: () => void,
	// opens the feedback sheet; absent when there is no collector to send to
	onFeedback?: () => void,
	// hears the animal a child picks to be in a courtyard, so baab can keep it
	onAvatar?: (i: number) => void,
	// the link 🔗 copies: what is on screen, as an address (see link.ts)
	shareUrl: () => string,
	// while a round is on, what would change it — the clock, the languages,
	// the round length — waits for it to end
	locked: boolean,
}

export default function SettingsPanel({ settings, t, uiLanguages, languages, caching, cachedCount, onChange, onClearCache, account, onSignIn, onFeedback, onAvatar, shareUrl, locked }: Readonly<Props>) {
	const [open, setOpen] = useState(false)
	const { status: copyStatus, copy } = useCopyLink()
	// the panel closes and reopens on the tab it was left on
	const [tab, setTab] = useState<TabId>('see')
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

	const toggleLanguage = (code: SoundLanguage) => {
		const hiddenLanguages = settings.hiddenLanguages.includes(code)
			? settings.hiddenLanguages.filter(c => c !== code)
			: [...settings.hiddenLanguages, code]
		onChange({ ...settings, hiddenLanguages })
	}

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
					<div className="settings-tabs" role="tablist" aria-label={t('settings.title')}>
						{TABS.map(item => (
							<button
								key={item.id}
								type="button"
								role="tab"
								id={`settings-tab-${item.id}`}
								aria-selected={tab === item.id}
								aria-controls={`settings-panel-${item.id}`}
								className={tab === item.id ? 'settings-tab on' : 'settings-tab'}
								aria-label={t(item.key)}
								title={t(item.key)}
								onClick={() => setTab(item.id)}
							>
								{item.icon}
							</button>
						))}
					</div>

					{tab === 'see' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-see" aria-labelledby="settings-tab-see">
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
											disabled={locked}
											onClick={() => setClock(opt.value)}
										>
											<ClockIcon kind={opt.value}/>
										</button>
									))}
								</div>
							</div>
						</div>
					)}

					{tab === 'hear' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-hear" aria-labelledby="settings-tab-hear">
							<div className="settings-row">
								<div className="settings-select-all">
									<button
										type="button"
										aria-label={t('selectAllLanguages')}
										title={t('selectAll')}
										disabled={locked}
										onClick={() => onChange({ ...settings, hiddenLanguages: [] })}
									>
										✅
									</button>
									<button
										type="button"
										aria-label={t('deselectAllLanguages')}
										title={t('deselectAll')}
										disabled={locked}
										onClick={() => onChange({ ...settings, hiddenLanguages: languages.map(l => l.code) })}
									>
										⬜
									</button>
								</div>
								<div className="settings-checklist" role="group" aria-label={t('group.languages')}>
									{languages.map(l => (
										<label key={`setting-lang-${l.code}`} className="settings-check">
											<input
												type="checkbox"
												checked={!settings.hiddenLanguages.includes(l.code)}
												disabled={locked}
												onChange={() => toggleLanguage(l.code)}
											/>
											{l.display}
										</label>
									))}
								</div>
							</div>

							<div className="settings-cache-row">
								<button
									type="button"
									className={'settings-flight-mode' + (settings.flightMode ? ' on' : '') + (caching ? ' busy' : '')}
									aria-label={t('flight.label')}
									aria-pressed={settings.flightMode}
									title={t('flight.title')}
									onClick={() => onChange({ ...settings, flightMode: !settings.flightMode })}
								>
									✈️
								</button>
								<span className="settings-cache-count" title={t('cache.count')}>
									🔊 {cachedCount}
								</span>
								<button
									type="button"
									className="settings-cache-clear"
									aria-label={t('cache.clear')}
									title={settings.flightMode ? t('cache.clearTitleDisabled') : t('cache.clearTitle')}
									disabled={settings.flightMode || caching}
									onClick={onClearCache}
								>
									🗑️
								</button>
							</div>
						</div>
					)}

					{tab === 'play' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-play" aria-labelledby="settings-tab-play">
							<div className="settings-row">
								<div className="settings-segmented" role="group" aria-label={t('group.roundLength')}>
									<span className="settings-segmented-icon" aria-hidden="true">🏁</span>
									{ROUND_LENGTHS.map(n => {
										// "A round of 20" — spelled out, since a bare number on a
										// button explains nothing
										const label = t('roundLength.play').replace('{n}', String(n))
										return (
											<button
												key={`round-${n}`}
												type="button"
												className={settings.roundLength === n ? 'segment selected' : 'segment'}
												aria-pressed={settings.roundLength === n}
												aria-label={label}
												title={label}
												disabled={locked}
												onClick={() => onChange({ ...settings, roundLength: n })}
											>
												{n}
											</button>
										)
									})}
								</div>
							</div>
							{/* the animal to be in 🏟️, all twelve at once as in the other apps */}
							<AvatarSetting t={t} grid onChange={onAvatar}/>
						</div>
					)}

					{tab === 'me' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-me" aria-labelledby="settings-tab-me">
							{/* the sheet is its own view, so the panel gets out of its way */}
							{account && onSignIn ? (
								<AccountSetting
									t={t}
									baab={account}
									onOpen={() => {
										setOpen(false)
										onSignIn()
									}}
								/>
							) : (
								<p className="settings-later">{t('account.later')}</p>
							)}

							{/* the two things that leave the app: a link to what is on
							    screen, and a word back to us. A click on either is a click
							    *inside* the panel, which the outside-click handler rightly
							    ignores */}
							<div className="settings-send">
								<button
									type="button"
									className="settings-copy-link"
									aria-label={t('share.copy')}
									title={t(COPY_TITLE[copyStatus])}
									onClick={() => copy(shareUrl())}
								>
									{COPY_ICON[copyStatus]}
								</button>
								{onFeedback && (
									<button
										type="button"
										className="settings-feedback"
										aria-label={t('feedback.open')}
										title={t('feedback.open')}
										onClick={() => {
											setOpen(false)
											onFeedback()
										}}
									>
										💬
									</button>
								)}
							</div>
						</div>
					)}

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
