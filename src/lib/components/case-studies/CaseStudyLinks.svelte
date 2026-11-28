<script lang="ts">
	import { resolve } from '$app/paths';
	import type { CaseStudy } from '$lib/content/case-studies.types';
	import Card from '$lib/components/primitives/Card.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';

	let { caseStudies }: { caseStudies: CaseStudy[] } = $props();
</script>

{#if caseStudies.length > 0}
	<ul class="grid gap-3 md:grid-cols-2 md:gap-4">
		{#each caseStudies as study (study.slug)}
			<li class="group relative min-w-0">
				<Card interactive class="flex h-full flex-col gap-4">
					<p class="font-mono text-small text-text-muted">{study.company}</p>
					<h3
						class="font-display text-h2 font-medium text-text transition-theme group-hover:text-accent"
					>
						{study.title}
					</h3>
					<p class="max-w-2xl text-body text-text-muted">{study.summary}</p>
					<a
						href={resolve('/work/[slug]', { slug: study.slug })}
						class="mt-auto inline-flex min-h-11 items-center text-accent after:absolute after:inset-0 after:rounded-tile focus-visible:outline-2 focus-visible:outline-accent"
					>
						<IconArrowRight size={20} />
						<span class="sr-only">{study.title}</span>
					</a>
				</Card>
			</li>
		{/each}
	</ul>
{/if}
