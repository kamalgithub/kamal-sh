<script lang="ts">
	import type { Profile } from '$lib/content/profile.types';
	import type { NavLink } from '$lib/content/nav.types';
	import { buildInfo } from '$lib/utils/buildInfo';
	import { formatDate } from '$lib/utils/formatDate';
	import { footerCopy } from '$lib/content/copy/footer';
	import Container from '$lib/components/primitives/Container.svelte';
	import IconArrowUpRight from '$lib/components/icons/IconArrowUpRight.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let { profile, footerLinks }: { profile: Profile; footerLinks: NavLink[] } = $props();

	const buildInfoText = $derived(
		footerCopy.buildInfoTemplate
			.replace('{date}', formatDate(buildInfo.date))
			.replace('{sha}', buildInfo.sha)
	);

	const LINK =
		'inline-flex min-h-11 items-center text-body text-text-muted transition-theme hover:text-text';
</script>

<footer class="scope mt-auto border-t border-border bg-bg pt-12 pb-8">
	<Container>
		<div class="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
			<div>
				<p class="font-display text-h1 leading-none font-semibold text-text uppercase">
					{profile.name}
				</p>
				<p class="mt-2 max-w-xs text-small text-text-muted">{profile.title}</p>
			</div>
			<nav aria-label={footerCopy.socialsNavLabel}>
				<ul class="flex flex-row flex-wrap gap-x-6 md:flex-col">
					{#each profile.socials as social (social.label)}
						<li>
							<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL, not an internal route -->
							<a href={social.url} target="_blank" rel="noopener" class="{LINK} gap-1.5">
								{social.label}
								<LiveIcon class="text-accent"><IconArrowUpRight size={14} /></LiveIcon>
							</a>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
						</li>
					{/each}
				</ul>
			</nav>
			<nav aria-label={footerCopy.pagesNavLabel}>
				<ul class="grid grid-cols-2 gap-x-6">
					{#each footerLinks as link (link.href)}
						<li>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- content-authored href, not a compile-time literal -->
							<a href={link.href} class={LINK}>{link.label}</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
		<!-- getFullYear() runs at prerender time, not per-visit — this page is fully static, so
		     the year freezes at the last build. Acceptable: every deploy refreshes it. -->
		<div
			class="mt-12 flex flex-col gap-1 font-mono text-small text-text-muted md:flex-row md:justify-between"
		>
			<p>© {new Date().getFullYear()} {profile.name}</p>
			<p>{buildInfoText}</p>
		</div>
	</Container>
</footer>
