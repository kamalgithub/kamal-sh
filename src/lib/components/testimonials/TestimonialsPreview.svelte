<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconQuote from '$lib/components/icons/IconQuote.svelte';
	import { resolve } from '$app/paths';
	import type { Testimonial } from '$lib/content/testimonials.types';
	import { sentenceExcerpt } from '$lib/utils/sentenceExcerpt';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import Card from '$lib/components/primitives/Card.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import TestimonialAvatar from './TestimonialAvatar.svelte';

	let {
		testimonials,
		totalCount,
		heading,
		viewAllLabel
	}: {
		testimonials: Testimonial[];
		/** The full list's length — `testimonials` here is only the featured preview slice. */
		totalCount: number;
		heading: string;
		viewAllLabel: string;
	} = $props();

	const LEAD_LENGTH = 300;
	const SUPPORT_LENGTH = 190;

	// Bento, mirrored from the products block: the lead quote is the big tile, pinned to the right
	// two columns on desktop, with the supporting quotes stacked in the left column.
	const leadSpan = $derived(
		testimonials.length === 1
			? 'md:col-span-3'
			: testimonials.length === 2
				? 'md:col-span-2'
				: 'md:col-span-2 md:col-start-2 md:row-span-2 md:row-start-1'
	);
</script>

<Section>
	<Container>
		<SectionHeading icon={IconQuote}>{heading}</SectionHeading>
		<ul class="grid grid-flow-dense gap-3 md:grid-cols-3 md:gap-4">
			{#each testimonials as t, index (t.name)}
				{@const big = index === 0}
				{@const excerpt = sentenceExcerpt(t.quote, big ? LEAD_LENGTH : SUPPORT_LENGTH)}
				<li class="min-w-0 {big ? leadSpan : ''}">
					<Card class="flex h-full flex-col justify-between gap-8">
						<figure class="contents">
							<blockquote
								class="font-normal text-text {big
									? 'font-display text-h2 leading-snug text-balance'
									: 'text-body'}"
							>
								&ldquo;{excerpt.text}&rdquo;
							</blockquote>
							<figcaption class="flex items-center gap-3">
								<TestimonialAvatar name={t.name} />
								<span class="text-small text-text-muted">{t.name}, {t.role}</span>
							</figcaption>
						</figure>
					</Card>
				</li>
			{/each}
		</ul>
		<a
			href={resolve('/testimonials')}
			class="mt-8 inline-flex min-h-11 items-center gap-1.5 text-body font-medium text-accent transition-theme hover:text-text"
		>
			{viewAllLabel} ({totalCount})
			<IconArrowRight size={16} />
		</a>
	</Container>
</Section>
