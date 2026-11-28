<script lang="ts">
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import Figure from '$lib/components/primitives/Figure.svelte';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import ProductDetail from '$lib/components/building/ProductDetail.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<SeoHead
	title={data.product.name}
	description={data.product.tagline}
	image={data.product.image?.src ?? `/images/og/products/${data.product.slug}.png`}
/>

<Section tint={3}>
	<Container>
		<h1 class="font-display text-display font-medium text-balance text-text">
			{data.product.name}
		</h1>
	</Container>
</Section>
<Section>
	<Container>
		<div class="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start md:gap-14">
			<Figure
				image={data.product.image}
				width={1200}
				height={750}
				label="Screenshot — {data.product.name}"
			/>
			<div class="min-w-0">
				<ProductDetail product={data.product} />
			</div>
		</div>
	</Container>
</Section>
