<script lang="ts">
	import { base } from '$app/paths';
	import SiteTabs from './SiteTabs.svelte';

	export let active: 'home' | 'journey';
	export let reduced = false;
	export let progress = 0;
	export let toggleMotion: () => void;
</script>

<header class="site-header" class:archive={active === 'journey'}>
	<a class="site-brand" href={base + '/'} aria-label="H3IN home">
		<img src={base + '/favicon-mono.svg'} alt="" width="30" height="30" />
		<span>H3IN <small>/ {active === 'home' ? 'MONO' : 'JOURNEY'}</small></span>
	</a>
	<nav class="site-primary" aria-label="Primary navigation">
		<SiteTabs {active} />
	</nav>
	<div class="site-actions">
		{#if active === 'home'}
			<nav class="site-section-links" aria-label="Portfolio sections">
				<a href="#mono-ai">Expertise</a>
				<a href="#mono-projects">Work</a>
				<a href="#mono-creator">Creator</a>
				<a href="#mono-future">Toolkit</a>
			</nav>
			<button type="button" class="motion-toggle" aria-pressed={reduced} on:click={toggleMotion}>Motion: {reduced ? 'off' : 'on'}</button>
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
	@media (max-width: 1100px) { .site-section-links { display: none; } }
	@media (max-width: 850px) { .site-header { gap: 10px; padding-inline: 12px; } .site-section-links { display: none; } .site-brand { font-size: 15px; gap: 6px; } .site-brand small { display: none; } .site-brand img { width: 25px; height: 25px; } .motion-toggle { padding: 7px 9px; font-size: 10px; } }
	@media (max-width: 380px) { .site-brand img { width: 23px; height: 23px; } .site-brand { font-size: 13px; gap: 4px; } .site-header { gap: 6px; padding-inline: 8px; } .motion-toggle { padding: 6px 7px; } }
</style>
