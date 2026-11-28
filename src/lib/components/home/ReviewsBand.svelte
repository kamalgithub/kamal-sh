<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Testimonial } from '$lib/content/testimonials.types';
	import type { HomeCopy } from '$lib/content/copy/home.types';
	import { sentenceExcerpt } from '$lib/utils/sentenceExcerpt';
	import TestimonialAvatar from '$lib/components/testimonials/TestimonialAvatar.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import IconQuote from '$lib/components/icons/IconQuote.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let {
		testimonial,
		totalCount,
		copy
	}: { testimonial: Testimonial; totalCount: number; copy: HomeCopy } = $props();

	const EXCERPT_LENGTH = 220;
	const excerpt = $derived(sentenceExcerpt(testimonial.quote, EXCERPT_LENGTH));
</script>

<div class="relative isolate bg-tint-2">
	<div class="pointer-events-none absolute inset-0 -z-10 bg-paper-grid" aria-hidden="true"></div>
	<figure class="live-host mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
		<span class="text-accent"><LiveIcon><IconQuote size={32} /></LiveIcon></span>
		<blockquote
			class="mt-6 max-w-4xl font-display text-h1 leading-tight font-normal text-balance text-text"
		>
			&ldquo;{excerpt.text}&rdquo;
		</blockquote>
		<figcaption class="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
			<span class="flex items-center gap-3">
				<TestimonialAvatar name={testimonial.name} />
				<span class="text-small text-text-muted">{testimonial.name}, {testimonial.role}</span>
			</span>
			<a
				href={resolve('/testimonials')}
				class="inline-flex min-h-11 items-center gap-1.5 text-body font-medium text-accent transition-theme hover:text-text focus-visible:outline-2 focus-visible:outline-accent"
			>
				{copy.testimonialsViewAllLabel} ({totalCount})
				<IconArrowRight size={16} />
			</a>
		</figcaption>
	</figure>
</div>
