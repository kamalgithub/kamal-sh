<script lang="ts">
	/** The live graticule behind the hero: a phosphor spotlight that reveals the grid under the
	 *  pointer, drifts on its own when nobody is pointing (so phones get it too), and a slow scan band.
	 *  Decorative: aria-hidden, no layout effect, final state with reduced motion. */
	let node = $state<HTMLDivElement>();

	$effect(() => {
		const el = node;
		const host = el?.parentElement;
		if (!el || !host) return;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let x = 0.7;
		let y = 0.4;
		let targetX = x;
		let targetY = y;
		let lastPointer = -Infinity;
		let raf = 0;
		let visible = true;

		const apply = () => {
			el.style.setProperty('--x', `${(x * 100).toFixed(2)}%`);
			el.style.setProperty('--y', `${(y * 100).toFixed(2)}%`);
		};

		const onPointer = (event: PointerEvent) => {
			const rect = host.getBoundingClientRect();
			targetX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
			targetY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
			lastPointer = performance.now();
		};

		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible || document.hidden) return;
			if (now - lastPointer > 2500) {
				// Idle: a slow figure-eight so the grid never sits dead.
				targetX = 0.5 + Math.sin(now / 5200) * 0.32;
				targetY = 0.45 + Math.sin(now / 3300) * 0.28;
			}
			x += (targetX - x) * 0.07;
			y += (targetY - y) * 0.07;
			apply();
		};

		apply();
		if (!reduced) {
			host.addEventListener('pointermove', onPointer);
			host.addEventListener('pointerdown', onPointer);
			const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
			io.observe(host);
			raf = requestAnimationFrame(frame);
			return () => {
				cancelAnimationFrame(raf);
				host.removeEventListener('pointermove', onPointer);
				host.removeEventListener('pointerdown', onPointer);
				io.disconnect();
			};
		}
	});
</script>

<div
	bind:this={node}
	class="field pointer-events-none absolute inset-0 -z-10 overflow-hidden"
	aria-hidden="true"
>
	<div class="lit absolute inset-0"></div>
	<div class="scan absolute inset-x-0 top-0"></div>
</div>

<style>
	.lit {
		background-image:
			linear-gradient(to right, rgb(225 232 245 / 0.34) 1px, transparent 1px),
			linear-gradient(to bottom, rgb(225 232 245 / 0.34) 1px, transparent 1px);
		background-size: 10% 12.5%;
		background-position: -0.5px -0.5px;
		mask-image: radial-gradient(
			circle 300px at var(--x, 70%) var(--y, 40%),
			#000 0%,
			rgb(0 0 0 / 0.35) 45%,
			transparent 100%
		);
	}
	.scan {
		height: 9rem;
		background: linear-gradient(to bottom, transparent, rgb(225 232 245 / 0.05), transparent);
		animation: scan 11s linear infinite;
	}
	@keyframes scan {
		from {
			transform: translateY(-100%);
		}
		to {
			transform: translateY(900%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scan {
			animation: none;
			display: none;
		}
	}
</style>
