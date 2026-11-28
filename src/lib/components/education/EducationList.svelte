<script lang="ts">
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import IconGraduationCap from '$lib/components/icons/IconGraduationCap.svelte';
	import type { EducationEntry } from '$lib/content/education.types';

	let { entries }: { entries: EducationEntry[] } = $props();
</script>

<ul class="flex flex-col gap-5">
	{#each entries as entry (entry.institution + entry.startDate)}
		<li class="live-host">
			<p class="flex items-center gap-2 font-mono text-small text-text-muted">
				<span class="text-accent"><LiveIcon><IconGraduationCap size={16} /></LiveIcon></span>
				{entry.startDate} to {entry.endDate}
			</p>
			<p class="mt-1 text-body font-semibold text-text">{entry.degree}</p>
			<p class="text-small text-text-muted">{entry.institution}, {entry.gpa}</p>
		</li>
	{/each}
</ul>
