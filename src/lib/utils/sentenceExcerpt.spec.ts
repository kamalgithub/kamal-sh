import { describe, expect, it } from 'vitest';
import { sentenceExcerpt } from './sentenceExcerpt';

describe('sentenceExcerpt', () => {
	it('returns short text untouched', () => {
		expect(sentenceExcerpt('One. Two.', 50)).toEqual({ text: 'One. Two.', isCut: false });
	});

	it('stops at the last whole sentence that fits', () => {
		const result = sentenceExcerpt('First one. Second one. Third one is much longer.', 25);
		expect(result).toEqual({ text: 'First one. Second one.', isCut: true });
	});

	it('falls back to a word-boundary cut when the first sentence is too long', () => {
		const result = sentenceExcerpt('A very long opening sentence that never ends', 20);
		expect(result.isCut).toBe(true);
		expect(result.text.endsWith('…')).toBe(true);
	});
});
