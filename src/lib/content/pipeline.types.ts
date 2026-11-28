export interface PipelineJob {
	name: string;
	/** A short real outcome shown at the right of the row, e.g. "99.99%". */
	result?: string;
}

export interface PipelineStage {
	label: string;
	jobs: PipelineJob[];
}

/** A case study re-told as CI-style stages for the Home page's pipeline tile. */
export interface Pipeline {
	slug: string;
	title: string;
	summary: string;
	stages: PipelineStage[];
}
