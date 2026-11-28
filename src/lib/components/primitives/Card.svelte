<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		interactive = false,
		class: className = '',
		children
	}: {
		/** Colour-only hover feedback for blocks that are (or contain a stretched) link. Never moves or scales. */
		interactive?: boolean;
		/** Extra layout classes from the grid the block sits in (spans, flex direction, height). */
		class?: string;
		children: Snippet;
	} = $props();
</script>

<!-- A ruled block, not a tile: a strong rule on top, content beneath, sized by the grid around it. -->
<div
	class="border-t border-border-strong py-5 md:py-6 {interactive
		? 'transition-theme hover:border-accent'
		: ''} {className}"
>
	{@render children()}
</div>
