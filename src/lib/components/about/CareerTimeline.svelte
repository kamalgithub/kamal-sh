<script lang="ts">
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import IconBriefcase from '$lib/components/icons/IconBriefcase.svelte';
	import type { CareerTimelineEntry } from '$lib/utils/buildCareerTimeline';

	let { entries }: { entries: CareerTimelineEntry[] } = $props();
</script>

<ul class="flex flex-col gap-4">
	{#each entries as entry (entry.kind + entry.label)}
		<li class="live-host grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
			<p class="flex items-center gap-2 font-mono text-small text-text-muted sm:pt-0.5">
				<span class="text-accent"><LiveIcon><IconBriefcase size={16} /></LiveIcon></span>
				{entry.year}
			</p>
			<p class="text-body text-text">{entry.label}</p>
		</li>
	{/each}
</ul>
