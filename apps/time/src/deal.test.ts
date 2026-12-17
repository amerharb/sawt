import { describe, expect, it } from 'vitest'
import { deal, minuteOfDay, neighbours, parseAnalog, parseDigital } from './deal'

// a fixed sequence, so a failing hand can be dealt again
function seeded(seed: number) {
	let s = seed
	return () => {
		s = (s * 1103515245 + 12345) % 2147483648
		return s / 2147483648
	}
}

describe('the analog hand', () => {
	for (const size of [10, 20, 50]) {
		it(`deals ${size} different times, each on the face`, () => {
			const hand = deal('analog', size, seeded(size))
			expect(hand).toHaveLength(size)
			expect(new Set(hand.map(c => c.code)).size).toBe(size)
			for (const { code } of hand) {
				const { hour, minute } = parseAnalog(code)
				expect(hour).toBeGreaterThanOrEqual(1)
				expect(hour).toBeLessThanOrEqual(12)
				expect(minute % 5).toBe(0)
				expect(minute).toBeLessThan(60)
			}
		})
	}

	it('lays the hand out in time order, from 12 round to 11', () => {
		const order = deal('analog', 50, seeded(7)).map(c => minuteOfDay('analog', c.code))
		expect(order).toEqual([...order].sort((a, b) => a - b))
		expect(minuteOfDay('analog', '12:30')).toBeLessThan(minuteOfDay('analog', '1:00'))
	})

	it('pairs a time with the ones it is mistaken for', () => {
		// the hands swapped, a step either side, an hour either side
		expect(neighbours('analog', '4:15').sort()).toEqual(['3:15', '3:20', '4:10', '4:20', '5:15'].sort())
		// on the hour the minute hand is on the 12
		expect(neighbours('analog', '4:00')).toContain('12:20')
		// from 12, an hour on is 1, not 13
		expect(neighbours('analog', '12:30')).toContain('1:30')
	})
})

describe('the digital hand', () => {
	for (const size of [10, 20, 50]) {
		it(`deals ${size} different times, each in the day`, () => {
			const hand = deal('digital', size, seeded(size + 1))
			expect(hand).toHaveLength(size)
			expect(new Set(hand.map(c => c.code)).size).toBe(size)
			for (const { code } of hand) {
				expect(code).toMatch(/^\d\d:\d\d$/)
				const { hours, minutes } = parseDigital(code)
				expect(hours).toBeLessThan(24)
				expect(minutes).toBeLessThan(60)
			}
		})
	}

	it('lays the hand out in time order, from midnight', () => {
		const codes = deal('digital', 50, seeded(9)).map(c => c.code)
		expect(codes).toEqual([...codes].sort())
	})

	it('pairs a time with the ones it is mistaken for', () => {
		expect(neighbours('digital', '04:15').sort()).toEqual(['03:15', '04:14', '04:16', '05:15', '16:15'].sort())
		expect(neighbours('digital', '23:59')).toContain('00:59')
	})
})
