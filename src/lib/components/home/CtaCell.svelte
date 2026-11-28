<script lang="ts">
	import type { CtaCopy } from '$lib/content/copy/cta.types';
	import Button from '$lib/components/primitives/Button.svelte';
	import IconMail from '$lib/components/icons/IconMail.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let { copy }: { copy: CtaCopy } = $props();
</script>

<!-- The board's last row: accent-filled and one line tall, so the final thing seen is the action. -->
<div class="bg-accent text-bg">
	<div
		class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center md:px-6 md:py-16"
	>
		<h2 class="font-display text-h1 font-semibold text-balance uppercase">{copy.heading}</h2>
		<Button href="/contact" variant="inverse">
			<LiveIcon class="mr-2.5 text-accent"><IconMail size={18} /></LiveIcon>
			{copy.buttonLabel}
		</Button>
	</div>
</div>
