import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Card from './Card.svelte';

describe('Card.svelte', () => {
	it('renders its children inside a ruled block', async () => {
		const children = createRawSnippet(() => ({ render: () => `<p>content</p>` }));
		const { container } = await render(Card, { children });

		await expect.element(page.getByText('content')).toBeInTheDocument();
		const wrapper = container.querySelector('div');
		expect(wrapper?.className).toContain('border-border-strong');

		// Proves the rule token actually compiled to real CSS, not just a present class name.
		expect(getComputedStyle(wrapper!).borderTopStyle).toBe('solid');
	});
});
