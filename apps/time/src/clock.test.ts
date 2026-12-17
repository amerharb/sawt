import { describe, expect, it } from 'vitest'
import { digitalDigits, digits, handAngles, HOURS, MINUTES, minuteTurn, nowDigital, nowOnFace, polar, shortestTurn, stepDigital } from './clock'

describe('handAngles', () => {
	it('points both hands at 12 at twelve o\'clock', () => {
		expect(handAngles({ hour: 12, minute: 0 })).toEqual({ hour: 0, minute: 0 })
	})

	it('moves the hour hand on with the minutes', () => {
		// half past four: the hour hand halfway between the 4 and the 5
		expect(handAngles({ hour: 4, minute: 30 })).toEqual({ hour: 135, minute: 180 })
		// quarter to six: three quarters of the way from the 5 to the 6
		expect(handAngles({ hour: 5, minute: 45 })).toEqual({ hour: 172.5, minute: 270 })
	})
})

describe('shortestTurn', () => {
	it('goes forward past 12 rather than back round the face', () => {
		// 55 past to 5 past: on 60 degrees, not back 300
		expect(shortestTurn(330, 30)).toBe(390)
	})

	it('goes back the short way too', () => {
		expect(shortestTurn(30, 330)).toBe(-30)
	})

	it('keeps counting from wherever the hand has got to', () => {
		// after two full turns the hand is at 720 + 90; 3 o'clock is where it is
		expect(shortestTurn(810, 90)).toBe(810)
		expect(shortestTurn(810, 120)).toBe(840)
	})

	it('goes on, clockwise, when half the face is as short either way', () => {
		// 1 to 7, and 7 to 1
		expect(shortestTurn(30, 210)).toBe(210)
		expect(shortestTurn(210, 30)).toBe(390)
		// 12 to 6, and 6 to 12
		expect(shortestTurn(0, 180)).toBe(180)
		expect(shortestTurn(180, 0)).toBe(360)
		// with the minutes on both: 1:30 to 7:30
		expect(shortestTurn(45, 225)).toBe(225)
		// from wherever the hand has got to: 3 o'clock to 9
		expect(shortestTurn(810, 270)).toBe(990)
	})

	it('still goes back when back is shorter', () => {
		// 11 to 9
		expect(shortestTurn(330, 270)).toBe(270)
	})
})

describe('minuteTurn', () => {
	it('turns back when the minutes go down, the long way if need be', () => {
		// 55 past to 5 past: fifty minutes back, 300 degrees anticlockwise
		expect(minuteTurn(330, 55, 5)).toBe(30)
	})

	it('turns on when they go up', () => {
		// 5 past to 55 past: 300 degrees clockwise
		expect(minuteTurn(30, 5, 55)).toBe(330)
		expect(minuteTurn(0, 0, 15)).toBe(90)
	})

	it('keeps counting from wherever the hand has got to', () => {
		expect(minuteTurn(750, 5, 0)).toBe(720)
	})
})

describe('nowOnFace', () => {
	it('brings the minute to the nearest five', () => {
		expect(nowOnFace(new Date(2026, 0, 1, 16, 32))).toEqual({ hour: 4, minute: 30 })
		expect(nowOnFace(new Date(2026, 0, 1, 16, 33))).toEqual({ hour: 4, minute: 35 })
	})

	it('rolls into the next hour at the top', () => {
		expect(nowOnFace(new Date(2026, 0, 1, 11, 58))).toEqual({ hour: 12, minute: 0 })
		expect(nowOnFace(new Date(2026, 0, 1, 23, 58))).toEqual({ hour: 12, minute: 0 })
	})

	it('calls midnight and noon 12', () => {
		expect(nowOnFace(new Date(2026, 0, 1, 0, 0)).hour).toBe(12)
		expect(nowOnFace(new Date(2026, 0, 1, 12, 0)).hour).toBe(12)
	})
})

describe('the face', () => {
	it('has twelve places, hours and minutes in step', () => {
		expect(HOURS).toHaveLength(12)
		expect(MINUTES).toEqual([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])
	})

	it('puts 3 to the right and 6 at the bottom', () => {
		const three = polar(10, 90)
		const six = polar(10, 180)
		expect(three.x).toBeCloseTo(10)
		expect(three.y).toBeCloseTo(0)
		expect(six.x).toBeCloseTo(0)
		expect(six.y).toBeCloseTo(10)
	})
})

describe('digits', () => {
	it('pads the minute', () => {
		expect(digits({ hour: 4, minute: 5 })).toBe('4:05')
		expect(digits({ hour: 12, minute: 30 })).toBe('12:30')
	})
})

describe('the digital clock', () => {
	it('reads the time now in 24 hours', () => {
		expect(nowDigital(new Date(2026, 0, 1, 16, 7))).toEqual({ hours: 16, minutes: 7 })
		expect(nowDigital(new Date(2026, 0, 1, 0, 0))).toEqual({ hours: 0, minutes: 0 })
	})

	it('steps each part on its own, wrapping round', () => {
		expect(stepDigital({ hours: 16, minutes: 59 }, 'minutes', 1)).toEqual({ hours: 16, minutes: 0 })
		expect(stepDigital({ hours: 16, minutes: 0 }, 'minutes', -1)).toEqual({ hours: 16, minutes: 59 })
		expect(stepDigital({ hours: 23, minutes: 30 }, 'hours', 1)).toEqual({ hours: 0, minutes: 30 })
		expect(stepDigital({ hours: 0, minutes: 30 }, 'hours', -1)).toEqual({ hours: 23, minutes: 30 })
	})

	it('pads to two digits', () => {
		expect(digitalDigits({ hours: 7, minutes: 5 })).toBe('07:05')
		expect(digitalDigits({ hours: 16, minutes: 45 })).toBe('16:45')
	})
})
