<script lang="ts">
	import type { WritingPost } from '$lib/content/writing/writing.types';
	import Card from '$lib/components/primitives/Card.svelte';
	import IconArrowUpRight from '$lib/components/icons/IconArrowUpRight.svelte';
	import WritingThumbnail from './WritingThumbnail.svelte';

	let { posts }: { posts: WritingPost[] } = $props();

	function formatDate(iso: string): string {
		return new Date(iso).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	}

	// Bento: the newest post is a double-width tile; with two or more siblings it is also two
	// rows tall so they stack beside it. The remaining posts flow in single tiles below.
	const leadSpan = $derived(
		posts.length === 1
			? 'md:col-span-3'
			: posts.length === 2
				? 'md:col-span-2'
				: 'md:col-span-2 md:row-span-2'
	);
</script>

<ul class="grid grid-flow-dense items-start gap-3 md:grid-cols-3 md:gap-4">
	{#each posts as post, index (post.link)}
		{@const big = index === 0}
		<li class="group relative min-w-0 {big ? leadSpan : ''}">
			<Card interactive class="flex h-full flex-col gap-4">
				<WritingThumbnail src={post.thumbnail} alt="" large />
				<div class="mt-auto min-w-0">
					<p class="font-mono text-small text-text-muted">{formatDate(post.pubDate)}</p>
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL, not an internal route -->
					<a
						href={post.link}
						target="_blank"
						rel="noopener"
						class="mt-2 flex items-start gap-2 font-medium text-text transition-theme group-hover:text-accent after:absolute after:inset-0 after:rounded-tile focus-visible:outline-2 focus-visible:outline-accent {big
							? 'font-display text-h2 text-balance'
							: 'text-lg'}"
					>
						<span class="min-w-0">{post.title}</span>
						<span class="mt-[0.4em] shrink-0"><IconArrowUpRight size={14} /></span>
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</div>
			</Card>
		</li>
	{/each}
</ul>
