<script lang="ts">
	import { base } from '$app/paths';
	import SiteTabs from './SiteTabs.svelte';
	import { portfolioLanguage, languageOptions, translate, isPortfolioLanguage } from '$lib/i18n/portfolio';
	$: language = active === 'home' ? $portfolioLanguage : 'en';
	function changeLanguage(event: Event) {
		const value = (event.currentTarget as HTMLSelectElement).value;
		if (isPortfolioLanguage(value)) portfolioLanguage.set(value);
	}

	export let active: 'home' | 'journey';
	export let reduced = false;
	export let progress = 0;
	export let toggleMotion: () => void;
</script>

<header class="site-header" class:archive={active === 'journey'} lang={language}>
	<a class="site-brand" href={base + '/'} aria-label={translate(language, "H3IN home")}>
		<img src={base + '/favicon-mono.svg'} alt="" width="30" height="30" />
		<span>H3IN <small>/ {active === 'home' ? 'MONO' : 'JOURNEY'}</small></span>
	</a>
	<nav class="site-primary" aria-label={translate(language, "Primary navigation")}>
		<SiteTabs {active} />
	</nav>
	<div class="site-actions">
		{#if active === 'home'}
			<nav class="site-section-links" aria-label={translate(language, "Portfolio sections")}>
				<a href="#mono-ai">{translate(language, "Expertise")}</a>
				<a href="#mono-projects">{translate(language, "Work")}</a>
				<a href="#mono-creator">{translate(language, "Creator")}</a>
				<a href="#mono-future">{translate(language, "Toolkit")}</a>
			</nav>
			<select class="language-select" aria-label={translate(language, 'Language')} value={$portfolioLanguage} on:change={changeLanguage}>
				{#each languageOptions as option}<option value={option.value} lang={option.value}>{option.label}</option>{/each}
			</select>
			<button type="button" class="motion-toggle" aria-pressed={reduced} aria-label={translate(language, reduced ? 'Motion: off' : 'Motion: on')} on:click={toggleMotion}><span class="motion-full">{translate(language, reduced ? 'Motion: off' : 'Motion: on')}</span><span class="motion-short" aria-hidden="true">{reduced ? 'Ⅱ' : '▶'}</span></button>
		{:else}
			<a class="motion-toggle" href="https://github.com/HM3IT" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
		{/if}
	</div>
	<div class="site-progress" style:width={Math.max(0, Math.min(100, progress * 100)) + '%'} aria-hidden="true"></div>
</header>

<style>
	.site-header { position: sticky; top: 0; z-index: 200; height: var(--site-nav-height); display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); align-items: center; gap: 20px; padding-inline: clamp(16px,4vw,64px); background: rgba(232,232,229,.96); color: #171819; border-bottom: 1px solid #b9b9b8; backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); font-family: Arial,Helvetica,sans-serif; }
	.site-header.archive { background: rgba(13,19,32,.94); color: #f5f7fb; border-color: #354454; }
	.site-brand { display: inline-flex; align-items: center; gap: 9px; width: max-content; font-size: 18px; font-weight: 800; letter-spacing: -.055em; text-decoration: none; white-space: nowrap; }
	.site-brand img { display: block; border-radius: 6px; flex-shrink: 0; }
	.site-brand small { font-size: 15px; font-weight: 400; color: #66696b; }
	.archive .site-brand small { color: #9ca8b8; }
	.site-primary { display: flex; align-items: center; justify-content: center; }
	.site-section-links { display: flex; gap: clamp(12px,1.6vw,24px); align-items: center; padding-right: 16px; border-right: 1px solid #b9b9b8; }
	.site-section-links a { font-size: 12px; font-weight: 600; text-decoration: none; color: #55595b; }
	.site-section-links a:hover { text-decoration: underline; }
	.site-actions { display: flex; align-items: center; justify-content: flex-end; gap: 12px; min-width: 0; }
	.motion-toggle { background: transparent; color: inherit; border: 1px solid #999; padding: 9px 12px; border-radius: 30px; font-size: 11px; text-decoration: none; white-space: nowrap; cursor: pointer; }
	.archive .motion-toggle { border-color: #5c6a7a; }
	.site-progress { position: absolute; bottom: -1px; left: 0; height: 2px; background: #252525; pointer-events: none; }
	.archive .site-progress { background: #8fdcff; }
	a:focus-visible, button:focus-visible { outline: 2px solid #555; outline-offset: 4px; }
	.archive a:focus-visible { outline-color: #8fdcff; }
	/* Keep both route tabs and the language selector available on phones. */
	.language-select { font: inherit; font-size: 12px; max-width: 105px; border: 1px solid #999; border-radius: 6px; padding: 7px 5px; background: #f2f2ef; color: #171819; }
	.motion-short { display: none; }
	.site-header[lang="my"], .site-header[lang="my"] .language-select { font-family: "Noto Sans Myanmar", "Myanmar Text", "Pyidaungsu", sans-serif; }
	.site-header[lang="zh-CN"] { font-family: "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif; }
	@media (max-width: 1500px) { .site-header:not(.archive) .site-section-links { display: none; } }
	@media (max-width: 1100px) { .site-section-links { display: none; } }
	@media (max-width: 850px) { .site-header { gap: 10px; padding-inline: 12px; } .site-section-links { display: none; } .site-brand { font-size: 15px; gap: 6px; } .site-brand small { display: none; } .site-brand img { width: 25px; height: 25px; } .motion-toggle { padding: 7px 9px; font-size: 10px; } }
	@media (max-width: 380px) { .site-brand img { width: 23px; height: 23px; } .site-brand { font-size: 13px; gap: 4px; } .site-header { gap: 6px; padding-inline: 8px; } .motion-toggle { padding: 6px 7px; } }
	@media (max-width: 850px) {
		.site-header:not(.archive) { grid-template-columns: auto minmax(0,1fr) auto; }
		.site-header:not(.archive) .site-brand > span { display: none; }
		.site-actions { gap: 5px; }
		.language-select { font-size: 11px; max-width: 81px; padding: 6px 3px; }
		.motion-full { display: none; }
		.motion-short { display: inline; }
	}
	@media (max-width: 380px) { .site-header:not(.archive) { gap: 5px; padding-inline: 6px; } .language-select { max-width: 72px; } }
</style>
