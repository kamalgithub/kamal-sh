import { caseStudies } from './case-studies';
import type { Pipeline } from './pipeline.types';

// Every job and figure below comes from the AKS migration case study (its approach text,
// technologies and stat grid), so nothing here is invented. Results are read from the case
// study's stat-grid at build time rather than retyped, so they cannot drift from it.
const SLUG = 'aks-migration';
const DELIVERY_TECHNOLOGIES = ['Docker', 'ArgoCD', 'Terraform'];

function buildPipeline(): Pipeline | undefined {
	const study = caseStudies.find((c) => c.slug === SLUG);
	if (!study) return undefined;

	const statGrid = study.blocks.find((block) => block.type === 'stat-grid');
	const outcomes = statGrid?.type === 'stat-grid' ? statGrid.stats : [];

	return {
		slug: study.slug,
		title: study.title,
		summary: study.summary,
		stages: [
			{
				label: 'Decompose',
				jobs: [{ name: 'Independent services', result: '30 components' }]
			},
			{
				label: 'Deliver',
				jobs: [
					{ name: 'GitLab CI/CD' },
					...study.technologies
						.filter((tech) => DELIVERY_TECHNOLOGIES.includes(tech))
						.map((tech) => ({ name: tech }))
				]
			},
			{
				label: 'Result',
				jobs: outcomes.map((stat) => ({ name: stat.label, result: stat.value }))
			}
		]
	};
}

export const pipeline = buildPipeline();
