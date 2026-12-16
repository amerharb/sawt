/*
 * The apps this page links to. Each lives on its own subdomain, deployed
 * from its own folder in this workspace — see the root README.
 */
export type AppLink = {
	// the workspace folder name, and the subdomain
	slug: string,
	name: string,
	// what it teaches, in a few words
	teaches: string,
	// the app's own favicon, copied into public/icons/ so the button carries the
	// same mark as the app itself
	icon: string,
	// when true, only shown in development / beta builds — for an app whose
	// subdomain is not deployed yet, so production never links into a 404
	beta?: boolean,
}

export const APPS: AppLink[] = [
	{ slug: 'week', name: 'Week', teaches: 'days, weeks, months and seasons', icon: '/icons/week.svg' },
	{ slug: 'flag', name: 'Flag', teaches: 'country flags and names', icon: '/icons/flag.svg' },
	{ slug: 'color', name: 'Color', teaches: 'colours', icon: '/icons/color.svg' },
	{ slug: 'number', name: 'Number', teaches: 'numbers 0–20, more in three languages', icon: '/icons/number.svg' },
	{ slug: 'anthem', name: 'Anthem', teaches: 'national anthems', icon: '/icons/anthem.svg' },
	{ slug: 'face', name: 'Face', teaches: 'feelings, from faces', icon: '/icons/face.svg', beta: true },
	{ slug: 'map', name: 'Map', teaches: 'where countries are', icon: '/icons/map.svg' },
	{ slug: 'verb', name: 'Verb', teaches: 'action words, animated', icon: '/icons/verb.svg' },
	{ slug: 'dino', name: 'Dino', teaches: 'dinosaurs, by name', icon: '/icons/dino.svg' },
	{ slug: 'time', name: 'Time', teaches: 'reading a clock', icon: '/icons/time.svg', beta: true },
]

// week -> https://week.sawt.info
export const urlFor = (app: AppLink) => `https://${app.slug}.sawt.info`
