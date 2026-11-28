<script lang="ts">
	import type { StatIcon } from '$lib/content/stats.types';
	import IconUsers from '$lib/components/icons/IconUsers.svelte';
	import IconPlay from '$lib/components/icons/IconPlay.svelte';
	import IconCalendar from '$lib/components/icons/IconCalendar.svelte';
	import IconGraduationCap from '$lib/components/icons/IconGraduationCap.svelte';
	import IconTrendingUp from '$lib/components/icons/IconTrendingUp.svelte';
	import IconCheckCircle from '$lib/components/icons/IconCheckCircle.svelte';
	import LiveIcon from '$lib/components/motion/LiveIcon.svelte';

	let { icon, size = 22 }: { icon: StatIcon; size?: number } = $props();
</script>

<LiveIcon>
	{#if icon === 'users'}
		<IconUsers {size} />
	{:else if icon === 'play'}
		<IconPlay {size} />
	{:else if icon === 'calendar'}
		<IconCalendar {size} />
	{:else if icon === 'graduationCap'}
		<IconGraduationCap {size} />
	{:else if icon === 'trendingUp'}
		<IconTrendingUp {size} />
	{:else}
		<IconCheckCircle {size} />
	{/if}
</LiveIcon>
