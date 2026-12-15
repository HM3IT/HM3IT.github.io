<script lang="ts">
	import { fade } from 'svelte/transition';

	const base = '/images/journey/2025';
	type Kind = 'creator' | 'engineering' | 'personal' | 'unrecorded';
	type Segment = { start: number; end: number; kind: Kind; detail: string };
	type Routine = { title: string; subtitle: string; segments: Segment[]; note: string };
	const legend: { kind: Kind; label: string }[] = [
		{ kind: 'creator', label: 'Content creation' },
		{ kind: 'engineering', label: 'Engineering' },
		{ kind: 'personal', label: 'Meals / personal time' },
		{ kind: 'unrecorded', label: 'Rest / unspecified' }
	];
	const routines: Routine[] = [
		{
			title: 'A day when I found content',
			subtitle: '04:00 start · 12:30 clock-in',
			segments: [
				{ start: 0, end: 4, kind: 'unrecorded', detail: 'Before waking up' },
				{ start: 4, end: 4.5, kind: 'personal', detail: 'Breakfast and coffee (approx.)' },
				{ start: 4.5, end: 10, kind: 'creator', detail: 'Research, script, voiceover, edit and thumbnail' },
				{ start: 10, end: 12.5, kind: 'personal', detail: 'Cook lunch and dinner, prepare for work' },
				{ start: 12.5, end: 21, kind: 'engineering', detail: 'Software work' },
				{ start: 21, end: 24, kind: 'unrecorded', detail: 'After work' }
			],
			note: 'Usually the Short was ready by 10 AM. Some days it took until 2 PM, and I scheduled it for 9 AM the next morning. Work often ended around 8–9 PM, sometimes 11 PM.'
		},
		{
			title: 'A day without morning content',
			subtitle: '10:00 clock-in · edit after work',
			segments: [
				{ start: 0, end: 10, kind: 'unrecorded', detail: 'Morning before work' },
				{ start: 10, end: 18, kind: 'engineering', detail: 'Start work early' },
				{ start: 18, end: 23, kind: 'creator', detail: 'Evening editing and upload window' },
				{ start: 23, end: 24, kind: 'unrecorded', detail: 'After the upload window' }
			],
			note: 'If I could not find a story in the morning, I would work from 10 AM to 6 PM, then edit and try to upload before 11 PM.'
		},
		{
			title: 'When the hackathon took over',
			subtitle: '09:00–20:00 · engineering first',
			segments: [
				{ start: 0, end: 9, kind: 'unrecorded', detail: 'Before work' },
				{ start: 9, end: 20, kind: 'engineering', detail: 'Hackathon and engineering work' },
				{ start: 20, end: 24, kind: 'unrecorded', detail: 'After work' }
			],
			note: 'Work was taking up more of the day. I still posted occasionally, but the regular creator routine was becoming harder to maintain.'
		}
	];
	const uploads = [
		{ date: 'Oct 22', views: 175858 },
		{ date: 'Oct 24', views: 1172682 },
		{ date: 'Oct 28', views: 714944 },
		{ date: 'Oct 31', views: 867413 },
		{ date: 'Nov 21', views: 287405 }
	];
	const maxViews = Math.max(...uploads.map((upload) => upload.views));
	let active = 0;
	function clock(hour: number) {
		const h = Math.floor(hour);
		return String(h).padStart(2, '0') + ':' + (hour % 1 === 0 ? '00' : '30');
	}
</script>

<div class="chapter chapter--crossroad" in:fade={{ duration: 320 }}>
	<header class="chapter-intro">
		<p class="chapter-kicker">CHAPTER 09 · 2025</p>
		<h3>The<br />Crossroad.</h3>
		<p>I was a content creator before work and a software engineer for the rest of the day. For a while, I managed to be both.</p>
	</header>

	<section class="crossroad-section">
		<div class="crossroad-copy">
			<p class="story-label">TWO LIVES · ONE DAY</p>
			<h4>My day started at 4 AM.</h4>
			<p>On a good morning, I'd wake up, have instant noodles or eggs and bread with coffee, then look for a story. Gathering resources took about 30 minutes, writing the script an hour, ElevenLabs another 30–45 minutes, and editing roughly an hour. The thumbnail and background took another ten minutes.</p>
			<p>Usually I finished by 10 AM. Then I cooked my own lunch and dinner before clocking in at 12:30 PM. Depending on the task, I might finish work at 8, 9, or sometimes 11 PM.</p>
			<p>And if I had managed to get a good Short out that morning? I was happy. :&gt;</p>
		</div>
		<figure class="story-photo crossroad-photo">
			<img src={base + '/youtube-editing.png'} alt="My reconstructed creator setup with a thumbs-up beside the CapCut editing timeline" loading="lazy" decoding="async" />
			<figcaption>A reconstruction of those editing days. A familiar timeline, another Short to finish.</figcaption>
		</figure>
	</section>

	<section class="crossroad-section">
		<div class="crossroad-copy">
			<p class="story-label">24 HOURS · THREE DIFFERENT ROUTINES</p>
			<h4>Same day. Less room for creating.</h4>
			<p>There wasn't one perfect schedule. If I didn't find content in the morning, I started work earlier and edited at night. Then came the hackathon.</p>
		</div>
		<div class="routine-panel">
			<div class="routine-axis" aria-hidden="true">
				{#each ['12 AM', '6 AM', '12 PM', '6 PM', '12 AM'] as label}
					<span>{label}</span>
				{/each}
			</div>
			{#each routines as routine, index}
				<button type="button" class="routine-choice" class:chosen={active === index} aria-pressed={active === index} aria-controls="crossroad-routine-detail" on:click={() => (active = index)}>
					<span class="routine-label"><strong>{routine.title}</strong><small>{routine.subtitle}</small></span>
					<span class="routine-track" aria-hidden="true">
						{#each routine.segments as segment}
							<span class={'segment ' + segment.kind} style={'width:' + ((segment.end - segment.start) / 24 * 100) + '%'}></span>
						{/each}
					</span>
				</button>
			{/each}
			<div class="routine-legend">
				{#each legend as item}
					<span><i class={'segment ' + item.kind} aria-hidden="true"></i>{item.label}</span>
				{/each}
			</div>
			<div class="routine-detail" id="crossroad-routine-detail" aria-live="polite">
				<p class="story-label">SELECTED ROUTINE</p>
				<h5>{routines[active].title}</h5>
				<ul>
					{#each routines[active].segments as segment}
						<li><span>{clock(segment.start)}–{clock(segment.end)}</span><span>{segment.detail}</span></li>
					{/each}
				</ul>
				<p>{routines[active].note}</p>
			</div>
			<p class="routine-disclaimer">Illustrative days, not time logs. Editing windows include breaks and variable tasks. Unspecified hours do not represent measured sleep.</p>
		</div>
	</section>

	<section class="crossroad-section storm">
		<figure class="story-photo crossroad-photo">
			<img src={base + '/bangkok-go-whole-sales.jpg'} alt="Deep blue storm clouds over the illuminated GO Wholesale shops in Bangkok" loading="lazy" decoding="async" />
			<figcaption>Bangkok, an ordinary evening.</figcaption>
		</figure>
		<div class="crossroad-copy storm-copy">
			<p class="story-label">A CHANGE IN THE ROUTINE</p>
			<h4>And then the hackathon arrived.</h4>
			<p>Engineering began to take up more of my day. I was working from around 9 AM to 8 PM during the hackathon period. The time I used to set aside for making videos was getting harder to protect.</p>
		</div>
		<figure class="story-photo crossroad-photo event-photo">
			<img src={base + '/agentricAI.jpg'} alt="AgentricAI exhibition banner under blue event lighting" loading="lazy" decoding="async" />
			<figcaption>AgentricAI — a different kind of creative work.</figcaption>
		</figure>
	</section>

	<section class="crossroad-section">
		<div class="crossroad-copy">
			<p class="story-label">OCTOBER–NOVEMBER 2025</p>
			<h4>The channel wasn't failing.</h4>
			<p>I still managed to upload a few Shorts. Some reached hundreds of thousands of views; one even crossed a million. I hadn't lost my audience or my interest. But keeping up with both jobs was no longer sustainable for me.</p>
		</div>
		<div class="upload-chart" aria-label="Views on five late 2025 Shorts">
			{#each uploads as upload, index}
				<div class="upload-row" class:last-upload={index === uploads.length - 1}>
					<span>{upload.date}</span>
					<div class="upload-track" aria-hidden="true"><span style={'width:' + (upload.views / maxViews * 100) + '%'}></span></div>
					<strong>{upload.views.toLocaleString('en-US')}</strong>
				</div>
			{/each}
			<p>Views from my saved upload history, not live counts.</p>
		</div>
	</section>

	<section class="crossroad-section silence">
		<p class="story-label">NOVEMBER 21, 2025 · THE LAST SHORT</p>
		<h4>I didn't run out of ideas.<br /><em>I ran out of hours in the day.</em></h4>
		<div class="crossroad-copy">
			<p>November 21 was the last time I uploaded a Short in that routine. It wasn't one dramatic goodbye. I was making a choice, and at the same time the routine was slipping away.</p>
			<p>I still miss creating videos. But I needed to give engineering more of my time.</p>
		</div>
		<figure class="story-photo crossroad-photo">
			<img src={base + '/youtube-last-posted-short.png'} alt="Saved YouTube Studio upload history showing my November 21, 2025 Short" loading="lazy" decoding="async" />
			<figcaption>November 21, 2025 — the last Short in this chapter, with 287,405 views in the saved history.</figcaption>
		</figure>
	</section>

	<section class="crossroad-section award">
		<div class="crossroad-copy">
			<p class="story-label">A DIFFERENT DIRECTION</p>
			<h4>Something new was beginning.</h4>
			<p>AgentricAI was announced as the Claims category winner in Zurich's hackathon. The engineering side of my life was taking me somewhere new, toward a role with more responsibility than just writing my own code.</p>
		</div>
		<figure class="story-photo crossroad-photo">
			<img src={base + '/hackathon-award-annocement.png'} alt="Zurich's hackathon announcement listing AgentricAI as the Claims category winner" loading="lazy" decoding="async" />
			<figcaption>The award announcement. The next chapter was already taking shape.</figcaption>
		</figure>
	</section>

	<footer class="chapter-outro">
		<p>One routine ended. Another journey began.</p>
		<span>END OF CHAPTER</span>
	</footer>
</div>

<style>
	.crossroad-section {
		max-width: 1050px;
		margin: 0 auto;
		padding: clamp(3.5rem, 8vw, 8rem) 0;
	}
	.crossroad-copy { max-width: 690px; }
	.crossroad-section h4 {
		font-family: var(--display);
		font-size: clamp(2.5rem, 5.5vw, 5.4rem);
		letter-spacing: -.045em;
		line-height: 1.02;
		color: #eef8ff;
		margin: 1rem 0 2rem;
	}
	.crossroad-copy p:not(.story-label) {
		font-size: clamp(1rem, 1.35vw, 1.13rem);
		line-height: 1.82;
		color: #aab9c9;
		margin: 1.2rem 0;
	}
	.crossroad-photo { margin: 3rem 0 0; }
	.crossroad-photo img { height: auto; min-height: 0; object-fit: contain; }
	.routine-panel, .upload-chart {
		margin-top: 3rem;
		padding: clamp(1rem, 3vw, 2rem);
		border: 1px solid rgba(159, 222, 255, .19);
		background: rgba(9, 20, 39, .72);
		border-radius: .7rem;
	}
	.routine-axis { display: flex; justify-content: space-between; color: #aab9c9; font-size: clamp(.62rem, 1.5vw, .8rem); padding: 0 .65rem; margin-bottom: .65rem; }
	.routine-choice {
		display: block; width: 100%; text-align: left; padding: .7rem;
		margin-bottom: .55rem; border: 1px solid transparent; border-radius: .4rem;
		background: transparent; color: #eef8ff; cursor: pointer;
	}
	.routine-choice.chosen { border-color: #659dd0; background: #132740; }
	.routine-choice:focus-visible { outline: 2px solid #b1e1ff; outline-offset: 3px; }
	.routine-label { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: .3rem 1rem; margin-bottom: .65rem; }
	.routine-label strong { font-size: .95rem; }
	.routine-label small { color: #aab9c9; font-size: .76rem; }
	.routine-track { display: flex; height: 1.4rem; border-radius: .25rem; overflow: hidden; background: #26354c; }
	.segment { display: block; height: 100%; }
	.segment.creator { background: #8bdcff; }
	.segment.engineering { background: #567aca; }
	.segment.personal { background: #d3b788; }
	.segment.unrecorded { background: #344158; }
	.routine-legend { display: flex; flex-wrap: wrap; gap: .7rem 1.1rem; margin: 1rem .65rem 1.5rem; color: #b9c8d8; font-size: .76rem; }
	.routine-legend > span { display: flex; align-items: center; gap: .4rem; }
	.routine-legend i { width: .7rem; height: .7rem; border-radius: 2px; }
	.routine-detail { border-top: 1px solid rgba(159, 222, 255, .16); padding: 1.3rem .65rem 0; color: #b9c8d8; }
	.routine-detail h5 { color: #eef8ff; font-size: 1.2rem; margin: .65rem 0; }
	.routine-detail ul { list-style: none; padding: 0; margin: 1rem 0; }
	.routine-detail li { display: grid; grid-template-columns: 7.3rem minmax(0, 1fr); gap: .5rem; border-bottom: 1px solid rgba(159, 222, 255, .08); padding: .55rem 0; font-size: .86rem; }
	.routine-detail li span:first-child { color: #a9d9f6; font-variant-numeric: tabular-nums; }
	.routine-detail > p:not(.story-label) { line-height: 1.65; font-size: .9rem; }
	.routine-disclaimer, .upload-chart > p { color: #9aaec3; font-size: .76rem; line-height: 1.6; margin: 1.2rem .65rem 0; }
	.storm { max-width: 1050px; }
	.storm > .crossroad-photo:first-child { margin-top: 0; }
	.storm-copy { margin: clamp(3rem, 7vw, 7rem) auto 0; }
	.event-photo { max-width: 760px; margin-left: auto; }
	.upload-row { display: grid; grid-template-columns: 3.8rem minmax(0, 1fr) auto; align-items: center; gap: .65rem; padding: .65rem 0; color: #b9c8d8; font-size: .86rem; font-variant-numeric: tabular-nums; }
	.upload-track { height: .75rem; background: #1a2b43; border-radius: 2px; overflow: hidden; }
	.upload-track > span { height: 100%; display: block; background: #638dcf; }
	.upload-row strong { min-width: 5.3rem; text-align: right; color: #e4f1ff; }
	.last-upload .upload-track > span { background: #8bdcff; }
	.last-upload > span, .last-upload strong { color: #a8e4ff; }
	.silence { text-align: center; padding: clamp(5rem, 12vw, 12rem) 0; }
	.silence h4 { font-size: clamp(2.6rem, 6.2vw, 6.2rem); line-height: 1.1; margin: 2rem auto 3rem; }
	.silence h4 em { color: #8bdcff; font-style: normal; }
	.silence .crossroad-copy { margin: auto; text-align: left; }
	.silence figcaption { text-align: left; }
	.award .crossroad-photo { max-width: 850px; }
	@media (max-width: 560px) {
		.routine-panel, .upload-chart { padding: .7rem; }
		.routine-detail li { grid-template-columns: 6.5rem minmax(0, 1fr); font-size: .8rem; }
		.upload-row { font-size: .75rem; gap: .4rem; grid-template-columns: 3rem minmax(0, 1fr) auto; }
		.upload-row strong { min-width: 4.5rem; }
	}
</style>
