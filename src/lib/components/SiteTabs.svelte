<script lang="ts">
	import { base } from '$app/paths';
	import { portfolioLanguage, translate } from '$lib/i18n/portfolio';
	export let active: 'home' | 'journey';
	$: language = active === 'home' ? $portfolioLanguage : 'en';
</script>

<span class="route-tabs">
	<a href={base + '/'} aria-current={active === 'home' ? 'page' : undefined}>{translate(language, 'Home')}</a>
	<a href={base + '/journey/'} aria-current={active === 'journey' ? 'page' : undefined}>{translate(language, 'Journey')}</a>
</span>

<style>
	.route-tabs { display: inline-flex; align-items: center; gap: clamp(10px, 1.4vw, 22px); white-space: nowrap; }
	.route-tabs a { font-size: 0.78rem; font-weight: 600; text-decoration: none; color: inherit; opacity: 0.72; padding-block: 6px; border-bottom: 1px solid transparent; transition: opacity 180ms ease, border-color 180ms ease; }
	.route-tabs a[aria-current='page'], .route-tabs a:hover { opacity: 1; border-bottom-color: currentColor; }
	@media (prefers-reduced-motion: reduce) { .route-tabs a { transition: none; } }
@media (max-width: 480px) { .route-tabs { gap: 7px; } .route-tabs a { font-size: 10px; } }
</style>
