<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Product } from '$lib/content/products/product.types';
	import type { HomeCopy } from '$lib/content/copy/home.types';
	import ProductThumbnail from '$lib/components/building/ProductThumbnail.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let { products, copy }: { products: Product[]; copy: HomeCopy } = $props();

	// One product is on screen at a time: the channel you pick. The list stays put; only the
	// preview and the selected row's colour change, so nothing under the pointer ever moves.
	let selected = $state(0);
	const current = $derived(products[Math.min(selected, products.length - 1)]);
	const openLabel = $derived(
		current ? copy.channelOpenTemplate.replace('{name}', current.name) : ''
	);
</script>

{#if current}
	<div
		class="scope mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-12 md:gap-10 md:px-6 md:py-16"
	>
		<div class="overflow-hidden rounded-sm bg-tint-2 p-3 bezel md:col-span-7 md:p-4">
			{#key current.slug}
				<div class="channel-in [&_img]:brightness-90 [&_img]:saturate-50">
					<ProductThumbnail image={current.image} label={current.name} />
				</div>
			{/key}
		</div>

		<div class="flex min-w-0 flex-col justify-between gap-6 md:col-span-5">
			<ul class="flex flex-col" aria-label={copy.channelsLabel}>
				{#each products as product, index (product.slug)}
					<li class="border-t border-border-strong last:border-b">
						<button
							type="button"
							aria-pressed={index === selected}
							onclick={() => (selected = index)}
							class="flex min-h-14 w-full items-baseline justify-between gap-4 py-3 text-left transition-theme focus-visible:outline-2 focus-visible:outline-accent {index ===
							selected
								? 'text-accent'
								: 'text-text-muted hover:text-text'}"
						>
							<span class="font-display text-h2 leading-none font-semibold uppercase">
								{product.name}
							</span>
							<span class="flex items-center gap-3">
								<span class={index === selected ? 'opacity-100' : 'opacity-0'}>
									<LiveIcon><IconArrowRight size={18} /></LiveIcon>
								</span>
								<span class="instrument text-small">{index + 1}</span>
							</span>
						</button>
					</li>
				{/each}
			</ul>

			<div class="flex flex-col gap-4">
				<p class="max-w-prose text-body text-text-muted">{current.tagline}</p>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- resolved just above -->
				<a
					href={resolve('/building/[slug]', { slug: current.slug })}
					class="inline-flex min-h-12 items-center gap-2 self-start text-body font-medium text-accent transition-theme hover:text-text focus-visible:outline-2 focus-visible:outline-accent"
				>
					{openLabel}
					<LiveIcon><IconArrowRight size={16} /></LiveIcon>
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
		</div>
	</div>
{/if}

<style>
	/* The preview fades in from an already-visible state; no movement. */
	.channel-in {
		animation: channel-in 220ms var(--ease-standard) backwards;
	}
	@keyframes channel-in {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.channel-in {
			animation: none;
		}
	}
</style>
