<script lang="ts">
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import IconCircleDot from '$lib/components/icons/IconCircleDot.svelte';
	import type { NowItem } from '$lib/content/now.types';

	let { items }: { items: NowItem[] } = $props();
</script>

<ul class="flex flex-col divide-y divide-border border-t border-border">
	{#each items as item (item.label)}
		<li class="live-host flex flex-col gap-1 py-6 sm:flex-row sm:gap-8">
			<p class="flex items-center gap-2 text-small text-accent sm:w-32 sm:shrink-0">
				<LiveIcon><IconCircleDot size={16} /></LiveIcon>
				{item.label}
			</p>
			<p class="text-body text-text-muted">{item.detail}</p>
		</li>
	{/each}
</ul>
