<script lang="ts">
	import type { Stat } from '$lib/content/stats.types';
	import { countUp } from '$lib/utils/countUp';
	import StatGlyph from './StatGlyph.svelte';

	let { stats }: { stats: Stat[] } = $props();
</script>

<!-- Measured proof as instrument readouts. Each figure counts up once as it scrolls into view and
     always lands on the real value; the featured ones are lit amber like a triggered channel. -->
<dl
	class="scope mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 md:grid-cols-3 md:gap-x-10 md:px-6 md:py-16"
>
	{#each stats as stat (stat.label)}
		<div class="live-host flex min-w-0 flex-col gap-2 border-t border-border-strong pt-3">
			<dt class="flex items-center gap-2 instrument text-small text-text-muted">
				<span class="text-accent"><StatGlyph icon={stat.icon} size={22} /></span>
				{stat.label}
			</dt>
			<dd
				class="font-mono text-h1 font-medium tabular-nums {stat.featured
					? 'text-accent'
					: 'text-text'}"
			>
				<span
					class="inline-block"
					style="min-inline-size: {stat.value.length}ch"
					use:countUp={stat.value}>{stat.value}</span
				>
			</dd>
		</div>
	{/each}
</dl>
