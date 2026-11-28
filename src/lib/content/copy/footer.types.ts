export interface FooterCopy {
	/** Accessible names for the two link groups. */
	socialsNavLabel: string;
	pagesNavLabel: string;
	/** Template with `{date}`/`{sha}` placeholders, e.g. "Built {date} from commit {sha}". */
	buildInfoTemplate: string;
}
