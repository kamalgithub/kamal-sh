<script lang="ts">
	import type { Snippet } from 'svelte';
	import { gsap } from 'gsap';
	import { SplitText } from 'gsap/SplitText';

	/** Adapted from Motion Core's SplitReveal (MIT, github.com/Motion-Core/motion-core).
	 *  Masks the text and slides each word up on mount. The text is in the prerendered HTML, so
	 *  crawlers, no-JS and reduced-motion visitors always get the plain, finished heading. */
	let {
		children,
		delay = 0,
		stagger = 0.06,
		duration = 0.7
	}: { children: Snippet; delay?: number; stagger?: number; duration?: number } = $props();

	let node = $state<HTMLSpanElement>();

	$effect(() => {
		if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let split: SplitText | undefined;
		const ctx = gsap.context(() => {
			split = SplitText.create(node!, { type: 'lines, words', mask: 'lines', tag: 'span' });
			gsap.from(split.words, {
				yPercent: 110,
				duration,
				stagger,
				delay,
				ease: 'expo.out'
			});
		}, node);

		return () => {
			ctx.revert();
			split?.revert();
		};
	});
</script>

<span bind:this={node}>{@render children()}</span>
