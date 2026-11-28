<script lang="ts">
	import { page } from '$app/state';
	import { profile } from '$lib/content/profile';
	import { stats } from '$lib/content/stats';
	import { certifications } from '$lib/content/certifications';
	import { testimonials } from '$lib/content/testimonials';
	import { products } from '$lib/content/products/products';
	import { pipeline } from '$lib/content/pipeline';
	import { homeCopy } from '$lib/content/copy/home';
	import { ctaCopy } from '$lib/content/copy/cta';
	import { getDisplayStats } from '$lib/utils/getDisplayStats';
	import { getHomeSectionOrder } from '$lib/utils/getHomeSectionOrder';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import HeroScope from '$lib/components/home/HeroScope.svelte';
	import ReadoutBand from '$lib/components/home/ReadoutBand.svelte';
	import CaptureBand from '$lib/components/home/CaptureBand.svelte';
	import ChannelsBand from '$lib/components/home/ChannelsBand.svelte';
	import ReviewsBand from '$lib/components/home/ReviewsBand.svelte';
	import CtaCell from '$lib/components/home/CtaCell.svelte';

	const displayStats = getDisplayStats(stats, certifications.length);
	const leadTestimonial = testimonials[0];

	// The prerendered HTML always reflects the default order (crawlers, no-JS visitors);
	// a real ?for= value only ever takes effect client-side, after hydration reads the URL.
	const sectionOrder = $derived(getHomeSectionOrder(page.url.searchParams.get('for')));
</script>

<SeoHead fullTitle="{profile.name} | {profile.title}" description={profile.tagline} />

<!-- The oscilloscope bench: a full-bleed screen first, then measured proof, the capture, the product
     channels, one recommendation and the close. Each band owns its own spacing; no shared hairline grid.
     Bands still honour ?for= ordering. -->
<div class="scope">
	<HeroScope {profile} copy={homeCopy} />
	{#each sectionOrder as section (section)}
		{#if section === 'stats'}
			<ReadoutBand stats={displayStats} />
		{:else if section === 'building'}
			{#if pipeline}
				<CaptureBand {pipeline} {certifications} {products} copy={homeCopy} />
			{/if}
			<ChannelsBand {products} copy={homeCopy} />
		{:else if section === 'testimonials' && leadTestimonial}
			<ReviewsBand testimonial={leadTestimonial} totalCount={testimonials.length} copy={homeCopy} />
		{/if}
	{/each}
	<CtaCell copy={ctaCopy} />
</div>
