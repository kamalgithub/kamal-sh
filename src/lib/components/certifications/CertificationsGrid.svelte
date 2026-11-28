<script lang="ts">
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import IconCheckCircle from '$lib/components/icons/IconCheckCircle.svelte';
	import IconShield from '$lib/components/icons/IconShield.svelte';
	import type { Certification } from '$lib/content/certifications.types';
	import Card from '$lib/components/primitives/Card.svelte';

	let { certifications }: { certifications: Certification[] } = $props();

	// One tile per issuer, in order of first appearance; an issuer with many credentials gets a
	// double-width tile so the grid stays balanced however the list grows.
	const WIDE_AT = 5;
	const groups = $derived(
		certifications.reduce<{ issuer: string; items: Certification[] }[]>((acc, cert) => {
			const existing = acc.find((group) => group.issuer === cert.issuer);
			if (existing) existing.items.push(cert);
			else acc.push({ issuer: cert.issuer, items: [cert] });
			return acc;
		}, [])
	);
</script>

<ul class="grid grid-flow-dense gap-3 md:grid-cols-3 md:gap-4">
	{#each groups as group (group.issuer)}
		<li class="min-w-0 {group.items.length >= WIDE_AT ? 'md:col-span-2' : ''}">
			<Card class="h-full">
				<p class="flex items-center gap-2 font-mono text-small text-text">
					<span class="text-accent"><LiveIcon><IconShield size={16} /></LiveIcon></span>
					{group.issuer}
				</p>
				<ul
					class="mt-4 grid gap-x-8 gap-y-2.5 {group.items.length >= WIDE_AT
						? 'md:grid-cols-2'
						: ''}"
				>
					{#each group.items as cert (cert.name)}
						<li class="live-host flex items-baseline justify-between gap-4">
							<span class="flex min-w-0 items-baseline gap-2.5 text-body text-text">
								<span class="shrink-0 self-center text-accent"
									><LiveIcon><IconCheckCircle size={16} /></LiveIcon></span
								>
								<span class="min-w-0">{cert.name}</span>
							</span>
							<span class="shrink-0 font-mono text-small text-text-muted">{cert.year}</span>
						</li>
					{/each}
				</ul>
			</Card>
		</li>
	{/each}
</ul>
