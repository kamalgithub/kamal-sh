<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconCalendar from '$lib/components/icons/IconCalendar.svelte';
	import type { BookingCopy } from '$lib/content/copy/booking.types';
	import Button from '$lib/components/primitives/Button.svelte';

	let { copy, url }: { copy: BookingCopy; url: string } = $props();
</script>

<SectionHeading icon={IconCalendar} class="">{copy.heading}</SectionHeading>
<p class="mt-3 max-w-prose text-body text-text-muted">{copy.directBookingNote}</p>
<div class="mt-6">
	<Button href={url} variant="primary">{copy.directBookingLabel}</Button>
</div>
