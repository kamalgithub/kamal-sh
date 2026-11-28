<script lang="ts">
	import type { Stat } from '$lib/content/stats.types';
	import { countUp } from '$lib/utils/countUp';

	let { stats }: { stats: Stat[] } = $props();
</script>

<!-- One cell per figure on hairlines: a number and its label, nothing else. Each number counts up
     the first time it scrolls into view and always lands on the real value; min-inline-size
     reserves the final width so nothing jitters. -->
<dl class="grid grid-cols-2 gap-px bg-border md:grid-cols-3 xl:grid-cols-6">
	{#each stats as stat (stat.label)}
		<div class="flex flex-col justify-between gap-10 bg-bg p-6 md:p-8">
			<dd class="order-2 font-mono text-h1 font-medium text-text tabular-nums xl:text-h2">
				<span
					class="inline-block {stat.featured ? 'marker' : ''}"
					style="min-inline-size: {stat.value.length}ch"
					use:countUp={stat.value}>{stat.value}</span
				>
			</dd>
			<dt class="order-1 text-small text-text-muted">{stat.label}</dt>
		</div>
	{/each}
</dl>
