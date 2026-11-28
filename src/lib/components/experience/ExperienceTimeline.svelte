<script lang="ts">
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import IconBriefcase from '$lib/components/icons/IconBriefcase.svelte';
	import IconCheckCircle from '$lib/components/icons/IconCheckCircle.svelte';
	import type { ExperienceRole } from '$lib/content/experience.types';
	import Card from '$lib/components/primitives/Card.svelte';

	let { roles }: { roles: ExperienceRole[] } = $props();

	function formatRange(startDate: string, endDate: string): string {
		return endDate === 'present' ? `${startDate} to present` : `${startDate} to ${endDate}`;
	}
</script>

<!-- The newest role runs the full width; earlier roles pair up beneath it. -->
<ul class="grid gap-3 md:grid-cols-2 md:gap-4">
	{#each roles as role, index (role.company + role.startDate)}
		<li class="min-w-0 {index === 0 ? 'md:col-span-2' : ''}">
			<Card class="live-host h-full">
				<p class="flex flex-wrap items-center gap-x-3 font-mono text-small text-text-muted">
					<span class="text-accent"><LiveIcon><IconBriefcase size={18} /></LiveIcon></span>
					<span class="text-text">{formatRange(role.startDate, role.endDate)}</span>
					<span>{role.location}</span>
				</p>
				<h3 class="mt-4 font-display text-h2 font-medium text-text">{role.title}</h3>
				<p class="mt-1 text-body font-medium text-accent">{role.company}</p>
				<p class="mt-4 max-w-2xl text-body text-text-muted">{role.summary}</p>
				{#if role.projects.length > 0}
					<ul class="mt-6 grid gap-5 {index === 0 ? 'lg:grid-cols-2 lg:gap-x-8' : ''}">
						{#each role.projects as project (project.title)}
							<li class="live-host flex gap-3">
								<span class="mt-0.5 shrink-0 text-accent"
									><LiveIcon><IconCheckCircle size={18} /></LiveIcon></span
								>
								<div>
									<p class="text-body font-medium text-text">{project.title}</p>
									<p class="mt-1 text-small text-text-muted">{project.description}</p>
									<p class="mt-2 text-small font-medium text-text">
										<span class="marker">{project.impact}</span>
									</p>
								</div>
							</li>
						{/each}
					</ul>
				{/if}
			</Card>
		</li>
	{/each}
</ul>
