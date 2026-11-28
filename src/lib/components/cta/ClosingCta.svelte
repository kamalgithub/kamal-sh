<script lang="ts">
	import type { CtaCopy } from '$lib/content/copy/cta.types';
	import Container from '$lib/components/primitives/Container.svelte';
	import Button from '$lib/components/primitives/Button.svelte';
	import IconMail from '$lib/components/icons/IconMail.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let { copy }: { copy: CtaCopy } = $props();
</script>

<!-- The page's closing turn: one full-bleed amber band, the only large block of colour on the
     site, so the last thing a visitor sees is the action. Text uses --color-bg on accent, the
     same verified pairing as the primary button. -->
<div class="mt-12 bg-accent text-bg md:mt-16">
	<Container>
		<div
			class="grid gap-8 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-16 md:py-16"
		>
			<h2 class="font-display text-h1 font-medium text-balance">{copy.heading}</h2>
			<div class="flex flex-col items-start gap-6">
				<p class="max-w-prose text-body">{copy.body}</p>
				<Button href="/contact" variant="inverse">
					<LiveIcon class="mr-2.5 text-accent"><IconMail size={18} /></LiveIcon>
					{copy.buttonLabel}
				</Button>
			</div>
		</div>
	</Container>
</div>
