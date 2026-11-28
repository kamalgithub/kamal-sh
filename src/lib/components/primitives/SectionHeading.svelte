<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	/** A section's h2 with its own drawn icon: the icon draws in on scroll and redraws when the
	 *  heading is hovered or focused, so long pages read as marked sections, not walls of text. */
	let {
		icon: Icon,
		class: className = 'mb-8',
		children
	}: { icon: Component<{ size?: number }>; class?: string; children: Snippet } = $props();
</script>

<h2
	class="live-host flex items-center gap-3 font-display text-h2 font-semibold text-text {className}"
>
	<span class="text-accent"><LiveIcon><Icon size={28} /></LiveIcon></span>
	<span class="min-w-0">{@render children()}</span>
</h2>
