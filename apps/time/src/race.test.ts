import { describe, expect, it } from 'vitest'

import { analogCode, digitalCode } from './deal'
import { fromRace, inTimeOrder, racePool, toRace } from './race'

// saha's own rule for a code, and its limit on a pool (saha/src/model.rs)
const sahaTakes = (codes: string[]) =>
	codes.length >= 2 && codes.length <= 400 && codes.every(c => /^[a-z0-9-]{1,24}$/.test(c))

describe('the courtyard codes', () => {
	it('offers what each clock can show, in fives, as saha takes them', () => {
		expect(racePool('analog')).toHaveLength(144)
		expect(racePool('digital')).toHaveLength(288)
		expect(sahaTakes(racePool('analog'))).toBe(true)
		expect(sahaTakes(racePool('digital'))).toBe(true)
		expect(racePool('analog').slice(0, 3)).toEqual(['0000', '0005', '0010'])
		expect(racePool('digital').at(-1)).toBe('2355')
	})

	it('gives a mixed room the morning', () => {
		const face = new Set(racePool('analog'))
		const common = racePool('digital').filter(c => face.has(c))
		expect(common).toEqual(racePool('analog'))
		expect(common.at(-1)).toBe('1155')
	})

	it('reads twelve on the face as 00', () => {
		expect(toRace('analog', '12:05')).toBe('0005')
		expect(toRace('analog', '3:45')).toBe('0345')
		expect(fromRace('analog', '0005')).toBe('12:05')
		expect(fromRace('analog', '0345')).toBe('3:45')
		// an afternoon, which a room with a face in it never deals
		expect(fromRace('analog', '1545')).toBe('3:45')
	})

	it('keeps the flip clock to the minute', () => {
		expect(toRace('digital', '15:45')).toBe('1545')
		expect(toRace('digital', '00:05')).toBe('0005')
		expect(fromRace('digital', '1545')).toBe('15:45')
		expect(fromRace('digital', '0000')).toBe('00:00')
	})

	it('goes there and back for every card a clock can be raced on', () => {
		for (const code of racePool('analog')) expect(toRace('analog', fromRace('analog', code))).toBe(code)
		for (const code of racePool('digital')) expect(toRace('digital', fromRace('digital', code))).toBe(code)
		expect(fromRace('analog', toRace('analog', analogCode({ hour: 12, minute: 0 })))).toBe('12:00')
		expect(fromRace('digital', toRace('digital', digitalCode({ hours: 23, minutes: 55 })))).toBe('23:55')
	})

	it('lays a raced board out in time order, twelve first on the face', () => {
		expect(inTimeOrder(['1545', '0005', '0930', '0800'])).toEqual(['0005', '0800', '0930', '1545'])
		expect(inTimeOrder(['0345', '0005']).map(c => fromRace('analog', c))).toEqual(['12:05', '3:45'])
	})
})
