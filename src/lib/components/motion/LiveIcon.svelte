<script lang="ts">
	import type { Snippet } from 'svelte';
	import { inView } from '$lib/utils/inView';

	/** Wraps one of the site's drawn icons so it draws itself in on scroll and redraws on hover,
	 *  focus or tap of its row, link or button (the CSS lives in scope.css under `.live-icon`).
	 *  Put `live-host` on a parent that is not itself a link or button to make it the trigger. */
	let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<span class="live-icon inline-flex shrink-0 {className}" use:inView>{@render children()}</span>
