<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Pipeline } from '$lib/content/pipeline.types';
	import type { Certification } from '$lib/content/certifications.types';
	import type { Product } from '$lib/content/products/product.types';
	import type { HomeCopy } from '$lib/content/copy/home.types';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import IconCheckCircle from '$lib/components/icons/IconCheckCircle.svelte';
	import IconShield from '$lib/components/icons/IconShield.svelte';
	import IconTerminal from '$lib/components/icons/IconTerminal.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let {
		pipeline,
		certifications,
		products,
		copy
	}: {
		pipeline: Pipeline;
		certifications: Certification[];
		products: Product[];
		copy: HomeCopy;
	} = $props();

	// The case study as a ledger: every measured job, label left, reading right.
	const readings = $derived(
		pipeline.stages.flatMap((stage) =>
			stage.jobs.filter((job) => job.result).map((job) => ({ label: job.name, value: job.result }))
		)
	);

	const SHOWN = 5;
	const shown = $derived(certifications.slice(0, SHOWN));
	const hidden = $derived(Math.max(certifications.length - SHOWN, 0));
	const certTitle = $derived(
		copy.checksWindowTitleTemplate.replace('{count}', String(certifications.length))
	);
	const commands = $derived(
		products.filter((product) => product.installCommand).map((product) => product.installCommand)
	);
</script>

<section class="scope mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
	<div class="grid gap-x-12 gap-y-8 md:grid-cols-12">
		<div class="md:col-span-5">
			<h2 class="font-display text-h1 leading-none font-semibold text-balance uppercase">
				{pipeline.title}
			</h2>
			<p class="mt-4 max-w-prose text-body text-text-muted">{pipeline.summary}</p>
			<!-- eslint-disable svelte/no-navigation-without-resolve -- resolved just above -->
			<a
				href={resolve('/work/[slug]', { slug: pipeline.slug })}
				class="mt-6 inline-flex min-h-12 items-center gap-2 text-body font-medium text-accent transition-theme hover:text-text focus-visible:outline-2 focus-visible:outline-accent"
			>
				{copy.pipelineLinkLabel}
				<LiveIcon><IconArrowRight size={16} /></LiveIcon>
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</div>

		<dl class="md:col-span-7">
			{#each readings as reading (reading.label)}
				<div
					class="live-host flex items-baseline justify-between gap-6 border-t border-border-strong py-4 last:border-b"
				>
					<dt class="flex items-center gap-3 text-body text-text-muted">
						<span class="self-center text-text-muted"
							><LiveIcon><IconCheckCircle size={20} /></LiveIcon></span
						>
						{reading.label}
					</dt>
					<dd class="text-right font-mono text-h2 font-medium text-accent tabular-nums">
						{reading.value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>

	<div class="mt-12 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-12">
		<div class="md:col-span-7">
			<h3 class="flex items-center gap-2 instrument text-small text-text-muted">
				<span class="text-accent"><LiveIcon><IconShield size={18} /></LiveIcon></span>
				{certTitle}
			</h3>
			<ul class="mt-3 text-body text-text">
				{#each shown as certification (certification.name)}
					<li class="live-host flex items-center gap-3 border-t border-border py-2.5">
						<span class="text-text-muted"><LiveIcon><IconCheckCircle size={16} /></LiveIcon></span>
						{certification.name}
					</li>
				{/each}
				{#if hidden > 0}
					<li class="border-t border-border py-2.5 font-mono text-small text-text-muted">
						{copy.checksMoreTemplate.replace('{count}', String(hidden))}
					</li>
				{/if}
			</ul>
		</div>
		<div class="md:col-span-5">
			<h3 class="flex items-center gap-2 instrument text-small text-text-muted">
				<span class="text-accent"><LiveIcon><IconTerminal size={18} /></LiveIcon></span>
				{copy.terminalWindowTitle}
			</h3>
			<ul class="mt-3 font-mono text-small text-text">
				{#each commands as command (command)}
					<li class="border-t border-border py-2.5">
						<span class="text-accent" aria-hidden="true">$</span>
						{command}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
