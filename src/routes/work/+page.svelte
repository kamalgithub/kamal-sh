<script lang="ts">
	import SectionHeading from '$lib/components/primitives/SectionHeading.svelte';
	import IconLayers from '$lib/components/icons/IconLayers.svelte';
	import { experience } from '$lib/content/experience';
	import { caseStudies } from '$lib/content/case-studies';
	import { workCopy } from '$lib/content/copy/work';
	import { ctaCopy } from '$lib/content/copy/cta';
	import Container from '$lib/components/primitives/Container.svelte';
	import Section from '$lib/components/primitives/Section.svelte';
	import PageHeading from '$lib/components/primitives/PageHeading.svelte';
	import SeoHead from '$lib/components/seo/SeoHead.svelte';
	import IconBriefcase from '$lib/components/icons/IconBriefcase.svelte';
	import CaseStudyLinks from '$lib/components/case-studies/CaseStudyLinks.svelte';
	import ExperienceTimeline from '$lib/components/experience/ExperienceTimeline.svelte';
	import ClosingCta from '$lib/components/cta/ClosingCta.svelte';
</script>

<SeoHead title="Work" description={workCopy.intro} />

<Section tint={1}>
	<Container>
		<PageHeading icon={IconBriefcase} heading={workCopy.heading} />
		<p class="mt-5 max-w-2xl text-body text-text-muted">{workCopy.intro}</p>
	</Container>
</Section>
<Section>
	<Container>
		<SectionHeading icon={IconLayers}>{workCopy.caseStudiesHeading}</SectionHeading>
		<CaseStudyLinks {caseStudies} />
	</Container>
</Section>
<Section>
	<Container>
		<SectionHeading icon={IconBriefcase}>{workCopy.experienceHeading}</SectionHeading>
		<ExperienceTimeline roles={experience} />
	</Container>
</Section>
<ClosingCta copy={ctaCopy} />
