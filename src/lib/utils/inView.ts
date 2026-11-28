/**
 * Svelte action: flips `data-state` from "pending" to "done" the first time the element is
 * mostly on screen. CSS owns the animation (see layout.css: .job-done, .type-line).
 *
 * With no JS the attribute never exists, so the CSS shows the final state; with reduced motion
 * or no IntersectionObserver this sets "done" straight away. Content never depends on it.
 */
export function inView(node: HTMLElement) {
	if (
		typeof IntersectionObserver === 'undefined' ||
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		node.dataset.state = 'done';
		return {};
	}

	node.dataset.state = 'pending';
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.dataset.state = 'done';
			observer.disconnect();
		},
		{ threshold: 0.35 }
	);
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
}
