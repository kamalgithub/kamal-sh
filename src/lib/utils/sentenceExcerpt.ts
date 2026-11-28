import { truncateText } from './truncateText';

/** Returns whole sentences from the start of `text` while they fit in `maxLength`, so an
 *  excerpt ends where a thought ends. If even the first sentence is too long it falls back
 *  to a word-boundary cut. `isCut` tells the caller whether anything was left out. */
export function sentenceExcerpt(text: string, maxLength: number): { text: string; isCut: boolean } {
	if (text.length <= maxLength) return { text, isCut: false };
	const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)/g) ?? [text];
	let out = '';
	for (const sentence of sentences) {
		if ((out + sentence).trimEnd().length > maxLength) break;
		out += sentence;
	}
	out = out.trimEnd();
	if (out === '') return { text: truncateText(text, maxLength), isCut: true };
	return { text: out, isCut: out.length < text.trim().length };
}
