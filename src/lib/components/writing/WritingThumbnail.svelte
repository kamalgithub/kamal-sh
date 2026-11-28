<script lang="ts">
	import IconImage from '$lib/components/icons/IconImage.svelte';

	let {
		src,
		alt,
		large = false
	}: {
		src: string;
		alt: string;
		/** Fill the container instead of the compact list-row width — for the featured post. */
		large?: boolean;
	} = $props();
	const SIZE = $derived(large ? 'w-full' : 'w-28 shrink-0 md:w-44');
	let failed = $state(false);
</script>

{#if failed}
	<div
		class="flex aspect-video items-center justify-center rounded-sm border border-dashed border-border bg-surface text-text-muted {SIZE}"
		role="img"
		aria-label={alt}
	>
		<IconImage size={18} />
	</div>
{:else}
	<img
		{src}
		{alt}
		loading="lazy"
		onerror={() => (failed = true)}
		class="aspect-video rounded-sm object-cover {SIZE}"
	/>
{/if}
