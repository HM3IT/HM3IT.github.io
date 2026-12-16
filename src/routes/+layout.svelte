<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { page } from '$app/stores';
	import { beforeNavigate, afterNavigate, goto } from '$app/navigation';
	import SiteNavigation from '$lib/components/SiteNavigation.svelte';
	import { motionOverride } from '$lib/stores/siteMotion';
	import './journey.css';
	import './site-navigation.css';

	let active: 'home' | 'journey' = 'home';
	let systemReduced = false;
	let progress = 0;
	let covered = false;
	let switching = false;
	let coverStarted = 0;
	let entryTimer = 0;
	let revealTimer = 0;
	let progressFrame = 0;
	const coverDuration = 220;

	$: active = $page.route.id === '/journey' ? 'journey' : 'home';
	$: showNavigation = $page.route.id === '/' || $page.route.id === '/journey';
	$: motionDisabled = $motionOverride ?? systemReduced;

	function toggleMotion() {
		motionOverride.set(!motionDisabled);
	}

	function measureProgress() {
		progressFrame = 0;
		const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
		progress = Math.max(0, Math.min(1, window.scrollY / total));
	}

	function scheduleProgress() {
		if (!progressFrame) progressFrame = window.requestAnimationFrame(measureProgress);
	}

	function cover() {
		window.clearTimeout(revealTimer);
		covered = true;
		coverStarted = performance.now();
	}

	async function reveal() {
		await tick();
		window.clearTimeout(revealTimer);
		revealTimer = window.setTimeout(() => {
			covered = false;
		}, Math.max(0, coverDuration - (performance.now() - coverStarted)));
	}

	function isMainRoute(id: string | null | undefined) {
		return id === '/' || id === '/journey';
	}

	// Only transitions between the portfolio and its archive use the curtain.
	// Native history navigation, external links and same-page anchors are retained.
	beforeNavigate(({ from, to, type, cancel }) => {
		if (!to || !isMainRoute(from?.route.id) || !isMainRoute(to.route.id) || from?.route.id === to.route.id) return;
		if (motionDisabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (switching) {
			if (type === 'link') cancel();
			// A browser-history action takes precedence over a pending link.
			if (type === 'popstate') {
				window.clearTimeout(entryTimer);
				switching = false;
			}
			return;
		}
		cover();
		if (type !== 'link') return;

		const destination = to.url.pathname + to.url.search + to.url.hash;
		cancel();
		switching = true;
		entryTimer = window.setTimeout(async () => {
			try {
				await goto(destination);
			} catch (error) {
				console.error('Route transition could not complete:', error);
			} finally {
				switching = false;
				await reveal();
			}
		}, coverDuration);
	});

	afterNavigate(() => {
		scheduleProgress();
		if (covered && !switching) void reveal();
	});

	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updatePreference = () => { systemReduced = media.matches; };
		updatePreference();
		media.addEventListener('change', updatePreference);
		window.addEventListener('scroll', scheduleProgress, { passive: true });
		window.addEventListener('resize', scheduleProgress);
		const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleProgress);
		observer?.observe(document.documentElement);
		measureProgress();
		return () => {
			media.removeEventListener('change', updatePreference);
			window.removeEventListener('scroll', scheduleProgress);
			window.removeEventListener('resize', scheduleProgress);
			observer?.disconnect();
			window.clearTimeout(entryTimer);
			window.clearTimeout(revealTimer);
			if (progressFrame) window.cancelAnimationFrame(progressFrame);
		};
	});
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<div class="site-shell" class:motion-disabled={motionDisabled}>
	{#if showNavigation}
		<SiteNavigation {active} reduced={motionDisabled} {progress} {toggleMotion} />
	{/if}
	<main>
		<slot />
	</main>
</div>

<div class="route-curtain" class:covered={covered} aria-hidden="true"></div>
