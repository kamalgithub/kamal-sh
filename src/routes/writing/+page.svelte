<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconPlay from '$lib/components/icons/IconPlay.svelte';
	import posts from '$lib/content/writing/posts.generated.json';
	import videos from '$lib/content/youtube/videos.generated.json';
	import { profile } from '$lib/content/profile';
	import { aicademy } from '$lib/content/products/aicademy';
	import { writingCopy } from '$lib/content/copy/writing';
	import { newsletterCopy } from '$lib/content/copy/newsletter';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import PageHeading from '$lib/components/primitives/PageHeading.svelte';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import IconPen from '$lib/components/icons/IconPen.svelte';
	import WritingFeed from '$lib/components/writing/WritingFeed.svelte';
	import VideoFeed from '$lib/components/writing/VideoFeed.svelte';
	import IconArrowUpRight from '$lib/components/icons/IconArrowUpRight.svelte';
	import NewsletterSubscribeForm from '$lib/components/newsletter/NewsletterSubscribeForm.svelte';

	const LINK_CLASS =
		'inline-flex items-center gap-1 text-small text-accent transition-theme hover:text-text';

	// The blog itself is Aicademy's — sourced from that product's own links, not duplicated here.
	const blogUrl = aicademy.links.find((link) => link.label === 'Blog')?.url;
</script>

<SeoHead title="Writing" description={writingCopy.intro} />
<svelte:head>
	<link rel="alternate" type="application/rss+xml" title="Kamal Kumar Writing" href="/rss.xml" />
</svelte:head>

<Section tint={1}>
	<Container>
		<div class="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-16">
			<div>
				<PageHeading icon={IconPen} heading={writingCopy.heading} showMark={false} />
				<p class="mt-5 max-w-2xl text-body text-text-muted">{writingCopy.intro}</p>
			</div>
			<div>
				<p class="mb-2 text-small font-medium text-text">{newsletterCopy.heading}</p>
				<NewsletterSubscribeForm copy={newsletterCopy} />
			</div>
		</div>
	</Container>
</Section>
<Section>
	<Container>
		<div class="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
			<SectionHeading icon={IconPen} class="">{writingCopy.readHeading}</SectionHeading>
			{#if blogUrl}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL, not an internal route -->
				<a href={blogUrl} target="_blank" rel="noopener" class={LINK_CLASS}>
					{writingCopy.readAllLabel}
					<IconArrowUpRight size={14} />
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			{/if}
		</div>
		<WritingFeed {posts} />
	</Container>
</Section>
<Section>
	<Container>
		<div class="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
			<SectionHeading icon={IconPlay} class="">{writingCopy.watchHeading}</SectionHeading>
			<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL, not an internal route -->
			<a href={profile.links.youtube} target="_blank" rel="noopener" class={LINK_CLASS}>
				{writingCopy.watchChannelLabel}
				<IconArrowUpRight size={14} />
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</div>
		<VideoFeed {videos} />
	</Container>
</Section>
