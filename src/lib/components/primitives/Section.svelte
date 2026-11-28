<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/utils/reveal';

	/** Purely decorative — a faint per-page hero identity. Omit for every other Section on
	 *  a page; only the page's opening one should carry it. See tokens.css for the values. */
	let {
		tint,
		animateIn = true,
		children
	}: {
		tint?: 1 | 2 | 3;
		/** Scroll-entrance fade. Off for the opening block, which owns its own load sequence. */
		animateIn?: boolean;
		children: Snippet;
	} = $props();

	const TINT_CLASS: Record<1 | 2 | 3, string> = {
		1: 'bg-tint-1',
		2: 'bg-tint-2',
		3: 'bg-tint-3'
	};

	function enter(node: HTMLElement) {
		return animateIn ? reveal(node) : {};
	}
</script>

<section
	class="{tint ? 'py-10 md:py-12' : 'py-12 md:py-16'} {tint
		? `relative isolate ${TINT_CLASS[tint]}`
		: ''}"
	use:enter
>
	<!-- A page's opening block carries the notebook's graph paper, fading out toward its lower edge. -->
	{#if tint}
		<div
			class="pointer-events-none absolute inset-0 -z-10 bg-paper-grid [mask-image:linear-gradient(to_bottom,#000_30%,transparent)]"
			aria-hidden="true"
		></div>
	{/if}
	{@render children()}
</section>
