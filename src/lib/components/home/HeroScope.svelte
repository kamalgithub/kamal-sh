<script lang="ts">
	import type { Profile } from '$lib/content/profile.types';
	import type { HomeCopy } from '$lib/content/copy/home.types';
	import Button from '$lib/components/primitives/Button.svelte';
	import Figure from '$lib/components/primitives/Figure.svelte';
	import IconCalendar from '$lib/components/icons/IconCalendar.svelte';
	import IconArrowRight from '$lib/components/icons/IconArrowRight.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';
	import SplitReveal from '$lib/components/motion/SplitReveal.svelte';
	import ScopeField from './ScopeField.svelte';

	let { profile, copy }: { profile: Profile; copy: HomeCopy } = $props();
</script>

<!-- One screen: a live graticule behind everything, the statement at left, the portrait (in
     grayscale, so the amber and phosphor stay the only colour) in a CH 2 bezel at right. -->
<section
	class="scope relative isolate flex overflow-hidden md:min-h-[min(44rem,calc(100svh-4.5rem))]"
>
	<div
		class="pointer-events-none absolute inset-0 -z-20 graticule [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
		aria-hidden="true"
	></div>
	<ScopeField />

	<div
		class="mx-auto grid w-full max-w-6xl content-center gap-8 px-4 py-10 md:grid-cols-12 md:gap-10 md:px-6 md:py-14"
	>
		<div class="flex flex-col justify-between gap-10 md:col-span-8 md:min-h-[24rem]">
			<div class="flex items-center gap-4">
				<div class="w-14 shrink-0 overflow-hidden rounded-sm bezel md:hidden">
					<Figure
						image={profile.photo}
						width={480}
						height={480}
						label="Portrait — {profile.name}"
						class="aspect-square h-auto w-full object-cover grayscale"
						loading="eager"
					/>
				</div>
				<div>
					<p class="text-body font-medium text-text">{profile.name}</p>
					<p class="mt-0.5 text-small text-text-muted">{profile.title}</p>
				</div>
			</div>
			<h1
				class="font-display text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.95] font-semibold tracking-tight text-balance text-text uppercase"
			>
				<SplitReveal delay={0.1}>{profile.tagline}</SplitReveal>
			</h1>
			<div class="flex flex-col gap-3 sm:flex-row">
				<Button href="/contact" variant="primary">
					<LiveIcon class="live-keep mr-2.5"><IconCalendar size={18} /></LiveIcon>
					{copy.heroCtaPrimaryLabel}
				</Button>
				<Button href="/work" variant="secondary">
					{copy.heroCtaSecondaryLabel}
					<LiveIcon class="live-keep ml-2.5"><IconArrowRight size={18} /></LiveIcon>
				</Button>
			</div>
		</div>

		<figure
			class="relative hidden self-center overflow-hidden rounded-sm bezel md:col-span-4 md:block"
		>
			<Figure
				image={profile.photo}
				width={480}
				height={600}
				label="Portrait — {profile.name}"
				class="aspect-[4/5] h-auto w-full object-cover contrast-105 grayscale"
				loading="eager"
			/>
			<figcaption
				class="absolute top-3 left-3 rounded-sm bg-bg/85 px-2 py-0.5 instrument text-small text-accent"
			>
				{copy.portraitChannelLabel}
			</figcaption>
		</figure>
	</div>
</section>
