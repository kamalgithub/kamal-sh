export interface HomeCopy {
	heroCtaPrimaryLabel: string;
	heroCtaSecondaryLabel: string;
	testimonialsHeading: string;
	testimonialsViewAllLabel: string;
	/** Shown on the recommendation in place of a star row; every one on file is a real 5-star. */
	recommendedLabel: string;
	/** Link caption under the pipeline mock (the case study it was drawn from). */
	pipelineLinkLabel: string;
	/** Template with a `{count}` placeholder, e.g. "{count} certifications". */
	checksWindowTitleTemplate: string;
	/** Template with a `{count}` placeholder, e.g. "{count} more". */
	checksMoreTemplate: string;
	terminalWindowTitle: string;
	portraitChannelLabel: string;
	/** Accessible name for the product channel selector. */
	channelsLabel: string;
	/** Template with a `{name}` placeholder, e.g. "Open {name}". */
	channelOpenTemplate: string;
}
