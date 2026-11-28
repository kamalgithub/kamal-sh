<script lang="ts">
	import { profile } from '$lib/content/profile';
	import { contactCopy } from '$lib/content/copy/contact';
	import { bookingCopy } from '$lib/content/copy/booking';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import PageHeading from '$lib/components/primitives/PageHeading.svelte';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import Card from '$lib/components/primitives/Card.svelte';
	import ContactForm from '$lib/components/contact/ContactForm.svelte';
	import DirectBooking from '$lib/components/booking/DirectBooking.svelte';
	import BookingFlow from '$lib/components/booking/BookingFlow.svelte';
	import IconMail from '$lib/components/icons/IconMail.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<SeoHead title="Contact" description={contactCopy.intro} />

<Section tint={3}>
	<Container>
		<PageHeading icon={IconMail} heading={contactCopy.heading} />
		<p class="mt-5 max-w-2xl text-body text-text-muted">{contactCopy.intro}</p>
		<p class="mt-4 flex items-center gap-2 text-body text-text-muted">
			<IconMail size={18} />
			{contactCopy.directEmailLabel}
			<a href="mailto:{profile.email}" class="text-accent transition-theme hover:text-text">
				{profile.email}
			</a>
		</p>
	</Container>
</Section>
<Section>
	<Container>
		<div
			class="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start md:gap-4"
		>
			<Card>
				<ContactForm
					form={form ?? undefined}
					copy={contactCopy.form}
					turnstileSiteKey={data.turnstileSiteKey}
				/>
			</Card>
			<Card>
				{#if data.bookingEnabled}
					<BookingFlow
						copy={bookingCopy}
						bookingUrl={profile.links.booking}
						turnstileSiteKey={data.turnstileSiteKey}
						form={form ?? undefined}
					/>
				{:else}
					<DirectBooking copy={bookingCopy} url="{profile.links.booking}/meet" />
				{/if}
			</Card>
		</div>
	</Container>
</Section>
