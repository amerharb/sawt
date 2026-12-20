import { groupByContinent, regionGroups } from '@sawt/world'
import { useEffect, useRef, useState } from 'react'
import { useCopyLink, COPY_ICON, COPY_TITLE } from '@sawt/ui'
import { Theme, DisplayMode, SortMode, Settings, ROUND_LENGTHS, INTRO_KINDS } from './settingsStore'
import type { IntroKind, Rendering } from './settingsStore'

// each kind of intro's switch in 👂: 🥁 a drum roll, 📣 a fanfare, 🎻 a prelude
const INTRO_ICONS: Record<IntroKind, string> = { drum: '🥁', fanfare: '📣', prelude: '🎻' }
import { AvatarSetting, AccountSetting } from '@sawt/game'
import type { Baab } from '@sawt/game'

// structural type so this stays app-agnostic (no import from i18n)
type Translate = (key: string) => string

const THEME_OPTIONS: { value: Theme, icon: string, key: string }[] = [
	{ value: 'system', icon: '🖥️', key: 'theme.system' },
	{ value: 'light', icon: '☀️', key: 'theme.light' },
	{ value: 'dark', icon: '🌙', key: 'theme.dark' },
]

const DISPLAY_OPTIONS: { value: DisplayMode, icon: string, key: string }[] = [
	{ value: 'flag', icon: '🏳️', key: 'display.flag' },
	{ value: 'name', icon: '🔤', key: 'display.name' },
]

// how many targets one game round asks: a short game, a longer one, or 0 —
// the whole board (∞). The list is the store's, which checks a length kept at
// baab against it
const ROUND_OPTIONS: { value: number }[] = ROUND_LENGTHS.map(value => ({ value }))

const SORT_OPTIONS: { value: SortMode, icon: string, key: string }[] = [
	{ value: 'code', icon: '🌐', key: 'sort.code' },
	{ value: 'name', icon: '🔤', key: 'sort.name' },
	{ value: 'random', icon: '🎲', key: 'sort.random' },
]

/*
 * Four tabs, as Colour's panel has: 👁️ what you see, 👂 what you hear, 🕹️ the
 * game, and 👤 you — who is signed in, and the two things you send out of the
 * app: a link to these settings and a word back to us. Anthem's 👂 is the
 * thinnest of the nine — the rendering you hear is chosen in the app bar, not
 * here, so this tab holds ✈️ and the cache alone. 🏳️/🔤 is a question about
 * the card's face, so it sits under 👁️. The version sits under all four, since
 * it belongs to the panel and not to any one tab.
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
	// full (beta-filtered) country list, so the checklist always shows everything
	// supported — each with its flag and its name, the name already written in
	// the interface language and the list already sorted by it
	countries: { code: string, flag: string, name: string }[],
	// every rendering, labelled, with how many of the countries shown have it
	sounds: { type: Rendering, label: string, count: number }[],
	// true while flight-mode downloads are running
	caching: boolean,
	// number of sound files currently in the cache
	cachedCount: number,
	// while a round is on (or a room is open), the round-shaping settings are shut; between rounds they open
	locked: boolean,
	// a round is being played right now — the round length alone locks on this
	// (the rest of the panel locks for all of game mode), so the next round's
	// size can change between rounds without leaving the game
	roundRunning: boolean,
	// UI-string translator (falls back to English)
	t: Translate,
	// the current interface language and the options for its dropdown
	uiLanguage: string,
	uiLanguages: { code: string, display: string }[],
	onSetUiLanguage: (code: string) => void,
	onSetDisplayMode: (mode: DisplayMode) => void,
	onSetSort: (mode: SortMode) => void,
	onChange: (settings: Settings) => void,
	onClearCache: () => void,
	// the share link for the current settings, built when the button is pressed so
	// it always reflects what is on screen now
	shareUrl: () => string,
	// opens the feedback sheet; absent when there is no collector to send to
	onFeedback?: () => void,
	// the session, and the sign-in sheet's opener; both absent while sign-in is
	// off, and then 👤 holds only the link and the feedback
	account?: Baab,
	onSignIn?: () => void,
	// the child chose another animal — for the settings kept at baab
	onAvatar?: (i: number) => void,
}

export default function SettingsPanel({ settings, countries, sounds, caching, cachedCount, locked, roundRunning, t, uiLanguage, uiLanguages, onSetUiLanguage, onSetDisplayMode, onSetSort, onChange, onClearCache, shareUrl, onFeedback, account, onSignIn, onAvatar }: Readonly<Props>) {
	const [open, setOpen] = useState(false)
	// the panel closes and reopens on the tab it was left on
	const [tab, setTab] = useState<TabId>('see')
	// which group menu is open above the country list: ➕ adds, ➖ removes
	const [groupMenu, setGroupMenu] = useState<'add' | 'remove' | null>(null)
	const { status: copyStatus, copy } = useCopyLink()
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

	const setTheme = (theme: Theme) => onChange({ ...settings, theme })

	const toggleCountry = (code: string) => {
		const hiddenCountries = settings.hiddenCountries.includes(code)
			? settings.hiddenCountries.filter(c => c !== code)
			: [...settings.hiddenCountries, code]
		onChange({ ...settings, hiddenCountries })
	}


	// one tap on a group — a continent or a region — through the same
	// hiddenCountries mechanism the global buttons use
	const showGroup = (items: readonly { code: string }[]) => {
		const codes = new Set(items.map(i => i.code))
		onChange({ ...settings, hiddenCountries: settings.hiddenCountries.filter(c => !codes.has(c)) })
	}
	const hideGroup = (items: readonly { code: string }[]) => {
		onChange({ ...settings, hiddenCountries: [...new Set([...settings.hiddenCountries, ...items.map(i => i.code)])] })
	}
	const showAllCountries = () => onChange({ ...settings, hiddenCountries: [] })
	const hideAllCountries = () => onChange({ ...settings, hiddenCountries: countries.map(c => c.code) })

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
											onClick={() => setTheme(opt.value)}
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
										value={uiLanguage}
										onChange={(e) => onSetUiLanguage(e.target.value)}
									>
										{uiLanguages.map(l => (
											<option key={`ui-${l.code}`} value={l.code}>{l.display}</option>
										))}
									</select>
								</label>
							</div>

							<div className="settings-row">
								<div className="settings-segmented" role="group" aria-label={t('display.group')}>
									{DISPLAY_OPTIONS.map(opt => (
										<button
											key={opt.value}
											type="button"
											className={settings.displayMode === opt.value ? 'segment selected' : 'segment'}
											aria-pressed={settings.displayMode === opt.value}
											aria-label={t(opt.key)}
											title={t(opt.key)}
											onClick={() => onSetDisplayMode(opt.value)}
										>
											{opt.icon}
										</button>
									))}
								</div>
							</div>

							<div className="settings-row">
								<div className="settings-segmented" role="group" aria-label={t('group.sort')}>
									<span className="settings-segmented-icon" aria-hidden="true">⇵</span>
									{SORT_OPTIONS.map(opt => (
										<button
											key={opt.value}
											type="button"
											className={settings.sortMode === opt.value ? 'segment selected' : 'segment'}
											aria-pressed={settings.sortMode === opt.value}
											aria-label={t(opt.key)}
											title={t(opt.key)}
											onClick={() => onSetSort(opt.value)}
										>
											{opt.icon}
										</button>
									))}
								</div>
							</div>

							{/* which countries are on the board is a question about what you see */}

							<div className="settings-row">
								<div className="settings-select-all">
									<button
										type="button"
										aria-label={t('selectAllCountries')}
										title={t('selectAll')}
										disabled={locked}
										onClick={showAllCountries}
									>
									✅
									</button>
									<button
										type="button"
										aria-label={t('deselectAllCountries')}
										title={t('deselectAll')}
										disabled={locked}
										onClick={hideAllCountries}
									>
									⬜
									</button>
									{/* one-tap groups. Continents today; the regions to come (EU,
								    the Middle East, South Asia, Eurovision…) join the same
								    menu as further sections. */}
									<span className="settings-groups">
										<button
											type="button"
											aria-label={t('groups.add')}
											title={t('groups.add')}
											aria-expanded={groupMenu === 'add'}
											disabled={locked}
											onClick={() => setGroupMenu(m => (m === 'add' ? null : 'add'))}
										>
										➕
										</button>
										<button
											type="button"
											aria-label={t('groups.remove')}
											title={t('groups.remove')}
											aria-expanded={groupMenu === 'remove'}
											disabled={locked}
											onClick={() => setGroupMenu(m => (m === 'remove' ? null : 'remove'))}
										>
										➖
										</button>
										{groupMenu && (
											<span className="settings-group-menu" role="menu">
												<span className="settings-group-menu-title">{t('groups.continents')}</span>
												{groupByContinent(countries).map(group => (
													<button
														key={group.continent}
														type="button"
														role="menuitem"
														onClick={() => {
															if (groupMenu === 'add') showGroup(group.items)
															else hideGroup(group.items)
															setGroupMenu(null)
														}}
													>
														{group.continent === 'unclassified' ? '…' : t(`continent.${group.continent}`)}
													</button>
												))}
												<span className="settings-group-menu-title">{t('groups.regions')}</span>
												{regionGroups(countries).map(group => (
													<button
														key={group.region}
														type="button"
														role="menuitem"
														onClick={() => {
															if (groupMenu === 'add') showGroup(group.items)
															else hideGroup(group.items)
															setGroupMenu(null)
														}}
													>
														{t(`region.${group.region}`)}
													</button>
												))}
											</span>
										)}
									</span>
								</div>
								{/*
							  * Flag and name together, whatever ⚙️ dresses the board in. This was
							  * flags alone, which asked a child to know every flag before choosing
							  * what to play, and left a reader of names nothing to match the board
							  * against. Map's list, in short.
							  */}
								<div className="settings-checklist settings-countries" role="group" aria-label={t('group.countries')}>
									{countries.map(c => (
										<label key={`setting-country-${c.code}`} className="settings-check" title={c.name}>
											<input
												type="checkbox"
												checked={!settings.hiddenCountries.includes(c.code)}
												disabled={locked}
												onChange={() => toggleCountry(c.code)}
											/>
											<span className="flag-emoji" aria-hidden="true">{c.flag}</span>
											<span className="settings-country-name">{c.name}</span>
										</label>
									))}
								</div>
							</div>
						</div>
					)}

					{tab === 'hear' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-hear" aria-labelledby="settings-tab-hear">
							{/* the renderings: an unticked one leaves the app bar's menu and
							    what ✈️ downloads, so the counts say what caching would take.
							    The last one ticked cannot be unticked */}
							<div className="settings-row">
								<div className="settings-checklist settings-sounds" role="group" aria-label={t('group.sounds')}>
									{sounds.map(s => {
										const shown = !settings.hiddenSounds.includes(s.type)
										const last = shown && sounds.filter(o => !settings.hiddenSounds.includes(o.type)).length === 1
										return (
											<label key={`setting-sound-${s.type}`} className="settings-check">
												<input
													type="checkbox"
													checked={shown}
													disabled={locked || last}
													onChange={() => onChange({
														...settings,
														hiddenSounds: shown
															? [...settings.hiddenSounds, s.type]
															: settings.hiddenSounds.filter(h => h !== s.type),
													})}
												/>
												<span className="settings-sound-label">{s.label}</span>
												<span className="settings-sound-count" title={t('sound.countTitle')}>{s.count}</span>
											</label>
										)
									})}
								</div>
							</div>

							{/* each kind of intro played or skipped: pressed plays it, released
							    starts the anthem after it, whatever the rendering */}
							<div className="settings-row">
								<div className="settings-segmented" role="group" aria-label={t('group.intros')}>
									{INTRO_KINDS.map(kind => {
										const played = !settings.skippedIntros.includes(kind)
										const label = `${t(`intro.${kind}`)}: ${t(played ? 'intro.played' : 'intro.skipped')}`
										return (
											<button
												key={`intro-${kind}`}
												type="button"
												className={played ? 'segment selected' : 'segment'}
												aria-pressed={played}
												aria-label={t(`intro.${kind}`)}
												title={label}
												onClick={() => onChange({
													...settings,
													skippedIntros: played
														? [...settings.skippedIntros, kind]
														: settings.skippedIntros.filter(k => k !== kind),
												})}
											>
												{INTRO_ICONS[kind]}
											</button>
										)
									})}
								</div>
							</div>
							<div className="settings-cache-row">
								<button
									type="button"
									className={
										'settings-flight-mode'
									+ (settings.flightMode ? ' on' : '')
									+ (caching ? ' busy' : '')
									}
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
									title={settings.flightMode
										? t('cache.clearTitleDisabled')
										: t('cache.clearTitle')}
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
									{ROUND_OPTIONS.map(opt => {
									// "Play only 10" / "Whole board" — spelled out, since a bare
									// number on a button explains nothing
										const label = opt.value === 0
											? t('roundLength.all')
											: t('roundLength.only').replace('{n}', String(opt.value))
										return (
											<button
												key={`round-${opt.value}`}
												type="button"
												className={settings.roundLength === opt.value ? 'segment selected' : 'segment'}
												aria-pressed={settings.roundLength === opt.value}
												aria-label={label}
												title={label}
												disabled={roundRunning}
												onClick={() => onChange({ ...settings, roundLength: opt.value })}
											>
												{opt.value === 0 ? '∞' : opt.value}
											</button>
										)
									})}
								</div>
							</div>

							{/* all twelve at once — the tab has the room for them */}
							<AvatarSetting t={t} grid onChange={onAvatar}/>
						</div>
					)}

					{tab === 'me' && (
						<div className="settings-tabpanel" role="tabpanel" id="settings-panel-me" aria-labelledby="settings-tab-me">
							{/* the sheet is its own view, so the panel gets out of its way —
							    for signing in as for 💬 below */}
							{account && onSignIn && (
								<AccountSetting
									t={t}
									baab={account}
									onOpen={() => {
										setOpen(false)
										onSignIn()
									}}
								/>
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
						<span className="settings-about-left">
							<span>v{__APP_VERSION__}</span>
						</span>
						<a
							href="https://github.com/amerharb/anthem"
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
