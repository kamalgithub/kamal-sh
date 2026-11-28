<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconTool from '$lib/components/icons/IconTool.svelte';
	import type { UsesCategory } from '$lib/content/uses.types';

	let { categories }: { categories: UsesCategory[] } = $props();
</script>

<div class="flex flex-col gap-12">
	{#each categories as category (category.heading)}
		<div>
			<SectionHeading icon={IconTool} class="mb-4">{category.heading}</SectionHeading>
			<ul class="flex flex-col divide-y divide-border border-t border-border">
				{#each category.tools as tool (tool.name)}
					<li class="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8">
						<p class="text-body font-medium text-text sm:w-48 sm:shrink-0">{tool.name}</p>
						<p class="text-small text-text-muted">{tool.detail}</p>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</div>
