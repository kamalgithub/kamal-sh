import { describe, expect, it } from 'vitest';
import { formatCount, parseCountable } from './countUp';

describe('countUp helpers', () => {
	it('parses prefixes, decimals and suffixes', () => {
		expect(parseCountable('$1.4M+')).toEqual({
			prefix: '$',
			target: 1.4,
			decimals: 1,
			suffix: 'M+'
		});
		expect(parseCountable('13K+')).toEqual({ prefix: '', target: 13, decimals: 0, suffix: 'K+' });
		expect(parseCountable('17')).toEqual({ prefix: '', target: 17, decimals: 0, suffix: '' });
	});

	it('returns undefined when there is no number to count', () => {
		expect(parseCountable('Open')).toBeUndefined();
	});

	it('always lands exactly on the original value at progress 1', () => {
		for (const value of ['$1.4M+', '13K+', '2.9K+', '600+', '17']) {
			const parts = parseCountable(value)!;
			expect(formatCount(parts, 1)).toBe(value);
		}
	});

	it('starts at zero and clamps progress', () => {
		const parts = parseCountable('$1.4M+')!;
		expect(formatCount(parts, 0)).toBe('$0.0M+');
		expect(formatCount(parts, 5)).toBe('$1.4M+');
	});
});
