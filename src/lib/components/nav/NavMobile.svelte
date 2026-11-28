<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { NavLink } from '$lib/content/nav.types';
	import { requestCommandPaletteOpen } from '$lib/utils/commandPaletteEvent';
	import { isNavLinkActive } from '$lib/utils/isNavLinkActive';
	import { commandPaletteCopy } from '$lib/content/copy/commandPalette';
	import { navCopy } from '$lib/content/copy/nav';
	import ThemeToggle from './ThemeToggle.svelte';
	import IconSearch from '$lib/components/icons/IconSearch.svelte';

	let { links, name }: { links: NavLink[]; name: string } = $props();
	let dialogEl: HTMLDialogElement | undefined = $state();

	function openMenu() {
		dialogEl?.showModal();
	}

	function closeMenu() {
		dialogEl?.close();
	}
</script>

<div
	class="scope sticky top-0 z-40 flex items-center justify-between border-b border-border bg-bg px-4 py-3 md:hidden"
>
	<a
		href={resolve('/')}
		class="flex items-center gap-1.5 font-mono text-lg font-semibold text-text"
	>
		<span class="text-accent" aria-hidden="true">$</span>
		{name}
	</a>
	<div class="flex items-center gap-1">
		<button
			type="button"
			onclick={requestCommandPaletteOpen}
			aria-label={commandPaletteCopy.triggerLabel}
			class="flex min-h-11 min-w-11 items-center justify-center rounded-full text-text-muted transition-theme hover:text-text"
		>
			<IconSearch size={18} />
		</button>
		<ThemeToggle />
		<button
			type="button"
			onclick={openMenu}
			aria-label={navCopy.openMenuLabel}
			class="flex min-h-11 min-w-11 items-center justify-center rounded-full text-text transition-theme hover:bg-surface"
		>
			<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
				<path
					d="M2 5h16M2 10h16M2 15h16"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
				/>
			</svg>
		</button>
	</div>
</div>

<dialog
	bind:this={dialogEl}
	class="scope m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-text backdrop:bg-bg/80"
>
	<div class="flex h-full flex-col">
		<div class="flex items-center justify-between px-4 py-3">
			<span class="flex items-center gap-1.5 font-mono text-lg font-semibold text-text">
				<span class="text-accent" aria-hidden="true">$</span>
				{name}
			</span>
			<button
				type="button"
				onclick={closeMenu}
				aria-label={navCopy.closeMenuLabel}
				class="flex min-h-11 min-w-11 items-center justify-center rounded-full text-text transition-theme hover:bg-surface"
			>
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
					<path
						d="M4 4l12 12M16 4L4 16"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
					/>
				</svg>
			</button>
		</div>
		<nav class="flex flex-1 flex-col items-start justify-center gap-2 px-6" aria-label="Primary">
			{#each links as link (link.href)}
				{@const active = isNavLinkActive(page.url.pathname, link.href)}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- content-authored href, not a compile-time literal -->
				<a
					href={link.href}
					onclick={closeMenu}
					aria-current={active ? 'page' : undefined}
					class="py-3 font-display text-5xl leading-none font-semibold uppercase {active
						? 'text-accent'
						: 'text-text'}"
				>
					{link.label}
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			{/each}
		</nav>
	</div>
</dialog>
