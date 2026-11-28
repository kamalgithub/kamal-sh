<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconGraduationCap from '$lib/components/icons/IconGraduationCap.svelte';
	import IconBriefcase from '$lib/components/icons/IconBriefcase.svelte';
	import IconShield from '$lib/components/icons/IconShield.svelte';
	import { profile } from '$lib/content/profile';
	import { experience } from '$lib/content/experience';
	import { education } from '$lib/content/education';
	import { certifications } from '$lib/content/certifications';
	import { testimonials } from '$lib/content/testimonials';
	import { aboutCopy } from '$lib/content/copy/about';
	import { buildCareerTimeline } from '$lib/utils/buildCareerTimeline';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import Card from '$lib/components/primitives/Card.svelte';
	import PageHeading from '$lib/components/primitives/PageHeading.svelte';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import IconUser from '$lib/components/icons/IconUser.svelte';
	import CareerTimeline from '$lib/components/about/CareerTimeline.svelte';
	import EducationList from '$lib/components/education/EducationList.svelte';
	import CertificationsGrid from '$lib/components/certifications/CertificationsGrid.svelte';
	import GithubActivity from '$lib/components/github/GithubActivity.svelte';
	import TestimonialsPreview from '$lib/components/testimonials/TestimonialsPreview.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const featuredTestimonials = testimonials.slice(0, 3);
	const careerTimeline = buildCareerTimeline(experience, [], []);
</script>

<SeoHead title="About" description={profile.tagline} />

<Section tint={2}>
	<Container>
		<PageHeading icon={IconUser} heading={aboutCopy.heading} />
		<p class="mt-5 max-w-2xl text-body text-text-muted">{profile.tagline}</p>
	</Container>
</Section>
<Section>
	<Container>
		<div class="grid gap-3 md:grid-cols-3 md:gap-4">
			<Card class="md:col-span-2">
				<SectionHeading icon={IconBriefcase} class="mb-6">
					{aboutCopy.careerTimelineHeading}
				</SectionHeading>
				<CareerTimeline entries={careerTimeline} />
			</Card>
			<Card>
				<SectionHeading icon={IconGraduationCap} class="mb-6">
					{aboutCopy.educationHeading}
				</SectionHeading>
				<EducationList entries={education} />
			</Card>
		</div>
	</Container>
</Section>
<Section>
	<Container>
		<SectionHeading icon={IconShield}>
			{aboutCopy.certificationsHeading} ({certifications.length})
		</SectionHeading>
		<CertificationsGrid {certifications} />
	</Container>
</Section>
<Section>
	<Container>
		<GithubActivity items={data.githubActivity} heading={aboutCopy.githubActivityHeading} />
	</Container>
</Section>
<TestimonialsPreview
	testimonials={featuredTestimonials}
	totalCount={testimonials.length}
	heading={aboutCopy.testimonialsHeading}
	viewAllLabel={aboutCopy.testimonialsViewAllLabel}
/>
