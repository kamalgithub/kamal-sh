<script lang="ts">
	import type { Component } from 'svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	interface Props {
		/** A section mark. On desktop it sits large at the block's right edge and draws itself in as
		 *  the page loads; on mobile it is omitted so the headline keeps the space. Stays before the
		 *  <h1> in the DOM and is hidden from assistive tech. */
		icon: Component<{ size?: number }>;
		heading: string;
		/** Draw the section mark. Off when the heading shares its row with other content. */
		showMark?: boolean;
	}

	let { icon: Icon, heading, showMark = true }: Props = $props();
</script>

<div class="relative">
	<span
		class="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 text-accent/70 {showMark
			? 'md:block'
			: ''}"
		aria-hidden="true"
	>
		<LiveIcon><Icon size={112} /></LiveIcon>
	</span>
	<h1 class="relative mb-3 font-display text-display font-medium text-balance text-text">
		{heading}
	</h1>
</div>
