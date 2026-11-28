<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconTool from '$lib/components/icons/IconTool.svelte';
	import { resolve } from '$app/paths';
	import type { Product } from '$lib/content/products/product.types';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import Card from '$lib/components/primitives/Card.svelte';
	import IconCheckCircle from '$lib/components/icons/IconCheckCircle.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import ProductThumbnail from './ProductThumbnail.svelte';

	let {
		products,
		heading,
		linkLabel
	}: { products: Product[]; heading?: string; linkLabel: string } = $props();

	// Bento: the first product is a double-width tile; the others sit beside or below it.
	// Full class names, so Tailwind can see them. Alone it fills the row; with one sibling it
	// is wide; with two or more it is wide and two rows tall so the siblings stack beside it.
	const featuredSpan = $derived(
		products.length === 1
			? 'md:col-span-3'
			: products.length === 2
				? 'md:col-span-2'
				: 'md:col-span-2 md:row-span-2'
	);
</script>

<Section>
	<Container>
		{#if heading}
			<SectionHeading icon={IconTool}>{heading}</SectionHeading>
		{/if}
		<ul class="grid grid-flow-dense items-start gap-3 md:grid-cols-3 md:gap-4">
			{#each products as product, index (product.slug)}
				{@const big = index === 0}
				<!-- The link's ::after stretches over the tile so image and text are one large
				     tap target; feedback is a border colour change, nothing moves. -->
				<li class="group relative min-w-0 {big ? featuredSpan : ''}">
					<Card interactive class="flex h-full flex-col gap-5">
						<ProductThumbnail image={product.image} label={product.name} />
						<div class="mt-auto min-w-0">
							<h3
								class="font-display font-medium text-text transition-theme group-hover:text-accent {big
									? 'text-h1'
									: 'text-h2'}"
							>
								{product.name}
							</h3>
							<p class="mt-2 max-w-prose text-body text-text-muted">{product.tagline}</p>
							{#if big && product.highlights.length > 0}
								<ul class="mt-4 flex flex-col gap-1.5">
									{#each product.highlights.slice(0, 3) as highlight (highlight)}
										<li class="flex items-start gap-2 text-small text-text-muted">
											<span class="mt-0.5 shrink-0 text-accent"><IconCheckCircle size={14} /></span>
											{highlight}
										</li>
									{/each}
								</ul>
							{/if}
							<a
								href={resolve('/building/[slug]', { slug: product.slug })}
								class="mt-4 inline-flex min-h-11 items-center gap-1.5 text-body font-medium text-accent after:absolute after:inset-0 after:rounded-tile focus-visible:outline-2 focus-visible:outline-accent"
							>
								{linkLabel}
								<IconArrowRight size={16} />
							</a>
						</div>
					</Card>
				</li>
			{/each}
		</ul>
	</Container>
</Section>
