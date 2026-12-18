<script lang="ts">
	import { fade } from 'svelte/transition';
	import { base } from '$app/paths';

	const images = base + '/images/journey/2025';
	const memories = base + '/images/journey/2026';
	let showCampingVideo = false;
	let videoFailed = false;
	const stages = [
		{
			label: '01 · Evidence',
			title: 'Understand the claim.',
			detail: 'What information was available? What did the policy cover? Sometimes the evidence was incomplete, and the system needed to ask for more information.',
			items: ['Claim documents', 'Policy conditions', 'Missing information']
		},
		{
			label: '02 · Business rules',
			title: 'Agree on the right answer.',
			detail: 'A policy could be interpreted in more than one way. I had to understand the intended business rules and turn them into something the team could implement and evaluate.',
			items: ['Interpret the policy', 'Clarify ambiguous rules', 'Define expected outcomes']
		},
		{
			label: '03 · Evaluation',
			title: 'Test, learn, repeat.',
			detail: 'Prompt chaining, few-shot examples and directional guidance were some of the techniques we explored. We evaluated the results against the intended rules, then refined the system.',
			items: ['Evaluate', 'Compare', 'Refine']
		}
	];
	const responsibilities = [
		{ number: '01', title: 'Build.', detail: 'Architecture, code reviews, AI systems and technical decisions.' },
		{ number: '02', title: 'Interpret.', detail: 'Clarify requirements and translate ambiguous business rules into something the team could actually build.' },
		{ number: '03', title: 'Lead.', detail: 'Assign tasks, coordinate people, review results and help the team move forward.' },
		{ number: '04', title: 'Carry.', detail: 'Changing requirements, meetings, delivery pressure and the responsibility of making decisions.' }
	];
	const ambitions = [
		{ number: '01', title: 'Software & AI.', detail: 'Build websites, apps and systems for things that matter to me.' },
		{ number: '02', title: 'Creating again.', detail: 'Make videos because I enjoy making them, not because I have to.' },
		{ number: '03', title: 'Home & family.', detail: 'Help with the family business and explore ideas for an outdoor retreat, a café and hospitality.' },
		{ number: '04', title: 'My own time.', detail: 'Have room for family, health, relationships and personal projects.' }
	];
	let active = 0;
	$: stage = stages[active];
</script>

<div class="chapter chapter--technical-lead" in:fade={{ duration: 320 }}>
	<header class="chapter-intro">
		<p class="chapter-kicker">CHAPTER 10 · 2025–26</p>
		<h3>Beyond my<br />own code.</h3>
		<p>A developer, a creator, a technical lead. And a person still trying to decide what kind of life to build.</p>
	</header>

	<section class="lead-beat">
		<div class="lead-copy">
			<p class="story-label">A DIFFERENT KIND OF ENGINEERING</p>
			<h4>Six weeks.<br /><em>Felt like a year.</em> :3</h4>
			<p>My boss put me on a five-person hackathon team working on AI for insurance claims. I joined as the full-stack developer. Before long, I was learning about insurance, not just software.</p>
			<p>The idea was to help assess a claim against the evidence and policy conditions, and decide whether to approve it, decline it, or ask for more information.</p>
		</div>
		<figure class="story-photo lead-photo lead-photo--right">
			<img src={images + '/agentricAI.jpg'} alt="AgentricAI exhibition banner at the hackathon" loading="lazy" decoding="async" />
			<figcaption>AgentricAI — the hackathon that led to a very different kind of work.</figcaption>
		</figure>
	</section>

	<section class="lead-beat">
		<div class="lead-copy">
			<p class="story-label">THE PART I DIDN'T EXPECT</p>
			<h4>Before asking why the AI was wrong, we had to agree on what was right.</h4>
			<p>I found myself doing some of the business analysis too. When the policy wording was broad, it wasn't enough to change a prompt. We needed to clarify what the correct outcome should be in the first place.</p>
			<p>That changed how I thought about AI engineering. Understanding the problem was just as important as building the system.</p>
		</div>
		<div class="claim-panel">
			<p class="story-label">A CONCEPTUAL CLAIM WORKFLOW</p>
			<div class="claim-steps" role="group" aria-label="Explore the claim workflow">
				{#each stages as item, index}
					<button type="button" class:chosen={active === index} aria-pressed={active === index} aria-controls="lead-claim-detail" on:click={() => (active = index)}>
						{item.label}
					</button>
				{/each}
			</div>
			<div class="claim-detail" id="lead-claim-detail" aria-live="polite">
				<h5>{stage.title}</h5>
				<p>{stage.detail}</p>
				<div class="claim-items">
					{#each stage.items as item}<span>{item}</span>{/each}
				</div>
			</div>
			<div class="claim-outcomes">
				<span>Approve</span><span>Request more information</span><span>Decline</span>
			</div>
			<p class="lead-note">An illustrative explanation, not the project's production architecture. No client data, policy details or internal performance figures are shown.</p>
		</div>
	</section>

	<section class="lead-beat lead-beat--quiet">
		<p class="story-label">THE RESULT</p>
		<h4>We won.<br /><em>I didn't really feel anything.</em></h4>
		<div class="lead-copy">
			<p>AgentricAI was announced as the Claims category winner in Zurich's hackathon. Professionally, I was moving forward. Personally, I was still thinking about the YouTube channel I could no longer keep up with.</p>
			<p>I hadn't stopped enjoying creating. I just didn't have the time for it anymore.</p>
		</div>
		<figure class="story-photo lead-photo">
			<img src={images + '/hackathon-award-annocement.png'} alt="Zurich hackathon announcement naming AgentricAI as the Claims category winner" loading="lazy" decoding="async" />
			<figcaption>The original award announcement, also recorded in the previous chapter.</figcaption>
		</figure>
	</section>

	<section class="lead-beat">
		<div class="lead-copy">
			<p class="story-label">THE PROMOTION</p>
			<h4>It wasn't just about my own code anymore.</h4>
			<p>Our original hackathon team grew into a much larger project involving more than twenty people. My boss offered me the Technical Lead role and a salary increase. I became one of the two technical leads.</p>
			<p>I still enjoyed solving engineering problems, but my work now included the decisions, requirements and people around those problems.</p>
		</div>
		<div class="team-growth" aria-label="From five hackathon team members to more than twenty project participants">
			<div><strong>5</strong><span>Original hackathon team</span></div>
			<div class="growth-thread" aria-hidden="true"></div>
			<div><strong>20+</strong><span>People involved in the larger project</span></div>
		</div>
		<p class="lead-note">This is the broader project team, not the number of my direct reports.</p>
		<div class="responsibility-list">
			{#each responsibilities as item}
				<article>
					<span class="lead-number">{item.number}</span>
					<h5>{item.title}</h5>
					<p>{item.detail}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="lead-beat">
		<div class="lead-copy">
			<p class="story-label">THE COST OF RESPONSIBILITY</p>
			<h4>I just wanted to go to the gym.</h4>
			<p>Production brought new requirements, more questions about accuracy, and meetings across time zones. Some nights I didn't get to the gym until around 9 PM. By the time I got home, it was 11:30 PM.</p>
			<p>Even when I slept, I was still thinking about work. I found myself getting frustrated. Eventually, I had to remember that not everyone works the same way I do, and that expecting them to was not a fair way to lead.</p>
		</div>
		<div class="late-evening">
		<figure class="story-photo gym-memory">
			<img src={memories + '/gym-locker-room.jpg'} alt="A personal photograph taken in the gym locker room" loading="lazy" decoding="async" />
			<figcaption>Made it to the gym. :&gt;</figcaption>
		</figure>
		<div class="evening-panel" aria-label="Illustrative evening when meetings ran late">
			<p class="story-label">ONE OF THOSE EVENINGS</p>
			<div class="evening-axis"><span>6 PM</span><span>9 PM</span><span>12 AM</span></div>
			<div class="evening-bar" aria-hidden="true"><span></span><span></span><i></i></div>
			<div class="evening-legend"><div><i></i><span>Work / meetings</span><strong>Until ~9 PM</strong></div><div><i></i><span>Gym + travel</span><strong>9–11:30 PM</strong></div><div><i></i><span>Back home</span><strong>11:30 PM</strong></div></div>
			<p class="lead-note">An illustrative late-meeting evening, not a measured daily schedule.</p>
		</div>
		</div>
	</section>

	<section class="lead-beat lead-beat--split">
		<div class="lead-copy">
			<p class="story-label">THE OTHER SIDE OF MY LIFE</p>
			<h4>I used to make things for myself.</h4>
			<p>Research, scriptwriting, voice-over, editing. I could spend hours making a Short and genuinely enjoy the process.</p>
			<p>I think about returning to content creation almost every week. I didn't lose the desire to create. I lost the time.</p>
			<p><a href="https://www.youtube.com/@kurohein" target="_blank" rel="noopener noreferrer">Visit Kuro Hein ↗</a> · <a href="https://youtube.com/shorts/QZGzkR1dw7s" target="_blank" rel="noopener noreferrer">Watch the viral Short ↗</a></p>
		</div>
		<figure class="story-photo lead-photo">
			<img src={images + '/youtube-editing.png'} alt="A reconstruction of my YouTube editing setup and CapCut timeline" loading="lazy" decoding="async" />
			<figcaption>From the creator days. A small reminder of the kind of work I used to do for myself.</figcaption>
		</figure>
	</section>

	<section class="lead-beat lead-future">
		<div class="lead-copy">
			<p class="story-label">A DIFFERENT KIND OF AMBITION</p>
			<h4>I don't want to stop building.<br /><em>I want to build something of my own.</em></h4>
			<p>I still love software. But I also want to be able to use what I've learned for myself and my family. My mother runs a hotel, and I've thought about ways technology could help with our own business, as well as new ideas for hospitality back home.</p>
			<p>There are plenty of practical problems to figure out first. I don't have it all planned out. I just want the freedom to spend my time on things I care about.</p>
		</div>
		<div class="future-memory">
			<div class="lead-copy">
				<p class="story-label">BACK HOME · TAUNGGYI</p>
				<h5 class="future-heading">Some plans are already taking shape.</h5>
				<p>My mother bought a new piece of land and sent me a video showing the area. She wants to turn it into an outdoor camping space. I love that there is something real behind these ideas now, even if there is still a lot to figure out.</p>
			</div>
			<figure class="camping-film">
				<div class="camping-frame">
					{#if showCampingVideo}
						<video src={memories + '/outdoor-camping-site.mp4'} controls playsinline preload="metadata" aria-label="My mother showing the newly purchased camping site" on:error={() => (videoFailed = true)}>
							Your browser does not support embedded video.
						</video>
						{#if videoFailed}
							<p class="lead-note">The embedded video could not be played. <a href={memories + '/outdoor-camping-site.mp4'} target="_blank" rel="noopener noreferrer">Open the original video ↗</a></p>
						{/if}
					{:else}
						<button type="button" class="camping-play" on:click={() => { videoFailed = false; showCampingVideo = true; }}>
							<span class="camping-orbit" aria-hidden="true">▶</span>
							<span class="story-label">A VIDEO FROM MOM</span>
							<strong>See the land with her.</strong>
							<small>Load video · original recording</small>
						</button>
					{/if}
				</div>
				<figcaption>My mother showing me the land where she hopes to create an outdoor camping retreat. {#if showCampingVideo}<button class="film-close" type="button" on:click={() => (showCampingVideo = false)}>Close video ↑</button>{/if}</figcaption>
			</figure>
			<div class="future-plans">
				<figure class="plan-sheet">
					<div class="plan-header"><span>PLAN / 01</span><span>OUTDOOR RETREAT</span></div>
					<a href={memories + '/outdoor-camping-layout.jpg'} target="_blank" rel="noopener noreferrer" aria-label="Open the original camping land layout">
						<img src={memories + '/outdoor-camping-layout.jpg'} alt="The layout of the newly purchased land intended for an outdoor camping project" loading="lazy" decoding="async" />
					</a>
					<figcaption><strong>A place to begin.</strong><span>The layout of the newly purchased land. Still a plan, with practical questions to solve.</span><a href={memories + '/outdoor-camping-layout.jpg'} target="_blank" rel="noopener noreferrer">View full layout ↗</a></figcaption>
				</figure>
				<figure class="plan-sheet">
					<div class="plan-header"><span>PLAN / 02</span><span>FIVE-STOREY HOSTEL</span></div>
					<a href={memories + '/hostel-architectural-design.jpg'} target="_blank" rel="noopener noreferrer" aria-label="Open the original hostel architectural design">
						<img src={memories + '/hostel-architectural-design.jpg'} alt="Architectural rendering of the planned five-storey hostel near Taunggyi University" loading="lazy" decoding="async" />
					</a>
					<figcaption><strong>Another kind of project.</strong><span>A five-storey hostel near Taunggyi University, now beginning construction. This is the architect's proposed design, not a photograph of the completed building.</span><a href={memories + '/hostel-architectural-design.jpg'} target="_blank" rel="noopener noreferrer">View architectural design ↗</a></figcaption>
				</figure>
			</div>
			<div class="lead-copy future-reflection">
				<p>Maybe one day, the things I've learned about building software, designing systems and creating content will be useful for our own business too. That is the kind of future I want to work toward.</p>
			</div>
		</div>
		<div class="ambition-grid">
			{#each ambitions as item}
				<article><span class="lead-number">{item.number}</span><h5>{item.title}</h5><p>{item.detail}</p></article>
			{/each}
		</div>
	</section>

	<footer class="chapter-outro">
		<p>The freedom to choose what I build next.</p>
		<span>END OF CHAPTER · STILL FIGURING IT OUT</span>
	</footer>
</div>

<style>
	.lead-beat { max-width: 1050px; margin: 0 auto; padding: clamp(3.5rem, 8vw, 8rem) 0; }
	.lead-copy { max-width: 710px; min-width: 0; }
	.lead-beat h4 { font-family: var(--display); font-weight: 400; font-size: clamp(2.5rem, 5.5vw, 5.4rem); letter-spacing: -.045em; line-height: 1.05; color: #eef8ff; margin: 1rem 0 2rem; }
	.lead-beat h4 em { color: #8fdcff; font-style: normal; }
	.lead-copy p:not(.story-label) { font-size: clamp(1rem, 1.35vw, 1.13rem); line-height: 1.82; color: #aab9c9; margin: 1.2rem 0; }
	.lead-photo { margin-top: 3rem; }
	.lead-photo img { height: auto; min-height: 0; object-fit: contain; }
	.lead-photo--right { max-width: 800px; margin-left: auto; }
	.lead-beat--quiet { text-align: center; padding-block: clamp(5rem, 12vw, 12rem); }
	.lead-beat--quiet h4 { font-size: clamp(2.8rem, 6.2vw, 6.1rem); max-width: 20ch; margin-inline: auto; }
	.lead-beat--quiet .lead-copy { text-align: left; margin-inline: auto; }
	.lead-beat--quiet .lead-photo { max-width: 850px; margin-inline: auto; text-align: left; }
	.claim-panel, .evening-panel { margin-top: 2.7rem; padding: clamp(1rem, 3vw, 2rem); background: rgba(9,20,39,.72); border: 1px solid rgba(159,222,255,.19); border-radius: .7rem; }
	.claim-steps { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .55rem; margin-block: 1.4rem; }
	.claim-steps button { min-width: 0; background: #0b1628; color: #b9c8d8; padding: .85rem .7rem; font-size: .82rem; text-align: left; border: 1px solid #34465d; border-radius: .35rem; cursor: pointer; }
	.claim-steps button.chosen { color: #d9f3ff; border-color: #8fdcff; background: #152b42; }
	.claim-steps button:focus-visible { outline: 2px solid #8fdcff; outline-offset: 3px; }
	.claim-detail { border-top: 1px solid #253750; border-bottom: 1px solid #253750; padding-block: 1.5rem; }
	.claim-detail h5 { font-family: var(--display); font-size: clamp(1.5rem, 3vw, 2.4rem); font-weight: 400; color: #eef8ff; margin: 0 0 .7rem; }
	.claim-detail p, .lead-note { color: #aab9c9; line-height: 1.7; font-size: .9rem; }
	.claim-items { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; }
	.claim-items span { font-size: .75rem; color: #c9e6f8; border: 1px solid #344b61; padding: .4rem .7rem; border-radius: 2px; }
	.claim-outcomes { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: .65rem; padding-top: 1.4rem; }
	.claim-outcomes span { font-size: .8rem; color: #b9d5e8; text-align: center; background: #101e30; border: 1px solid #314359; padding: .75rem .3rem; }
	.lead-note { font-size: .76rem; margin-top: 1rem; color: #96a9bf; }
	.team-growth { margin-top: 3rem; display: grid; grid-template-columns: minmax(0,1fr) minmax(2rem,.7fr) minmax(0,1fr); align-items: center; gap: 1rem; padding: clamp(1.3rem,4vw,3rem); border-block: 1px solid rgba(159,222,255,.19); }
	.team-growth strong { display: block; font-family: var(--display); font-weight: 400; font-size: clamp(3.5rem,9vw,7.5rem); line-height: 1; color: #8fdcff; }
	.team-growth span { display: block; color: #b9c8d8; font-size: .8rem; line-height: 1.5; margin-top: .8rem; }
	.growth-thread { height: 1px; background: linear-gradient(90deg,#33495e,#8fdcff); position: relative; }
	.growth-thread::after { content: ""; position: absolute; right: 0; top: -3px; width: 7px; height: 7px; border-radius: 50%; background: #8fdcff; box-shadow: 0 0 12px #8fdcff; }
	.responsibility-list { margin-top: 2.8rem; }
	.responsibility-list article { display: grid; grid-template-columns: 2.6rem minmax(0,.7fr) minmax(0,1.3fr); align-items: baseline; gap: 1rem; padding: 1.8rem 0; border-bottom: 1px solid rgba(159,222,255,.13); }
	.lead-number { font-size: .75rem; letter-spacing: .15em; color: #8fdcff; }
	.responsibility-list h5, .ambition-grid h5 { font-family: var(--display); font-size: clamp(1.7rem,3vw,2.7rem); font-weight: 400; line-height: 1.12; color: #eef8ff; margin: 0; }
	.responsibility-list p, .ambition-grid p { color: #aab9c9; line-height: 1.75; font-size: .98rem; margin: 0; }
	.evening-axis { display: flex; justify-content: space-between; color: #b9c8d8; font-size: .8rem; margin-block: 1.5rem .7rem; }
	.evening-bar { display: flex; height: 1.15rem; overflow: hidden; border-radius: 3px; background: #253349; }
	.evening-bar span:first-child { width: 50%; background: #567aca; }
	.evening-bar span:nth-child(2) { width: 41.6667%; background: #d3b788; }
	.evening-bar i { width: 8.3333%; background: #344158; }
	.evening-legend { display: grid; gap: .8rem; margin-top: 1.3rem; color: #b9c8d8; font-size: .85rem; }
	.evening-legend > div { display: grid; grid-template-columns: .65rem minmax(0,1fr) auto; align-items: center; gap: .65rem; }
	.evening-legend i { width: .65rem; height: .65rem; background: #567aca; border-radius: 2px; }
	.evening-legend > div:nth-child(2) i { background: #d3b788; }
	.evening-legend > div:nth-child(3) i { background: #8fdcff; }
	.evening-legend strong { color: #e3edf5; font-size: .8rem; font-weight: 500; }
	.lead-beat--split { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,.85fr); align-items: center; gap: clamp(2rem,5vw,5rem); }
	.lead-beat--split .lead-photo { margin-top: 0; }
	.ambition-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1rem; margin-top: 3rem; }
	.ambition-grid article { min-width: 0; padding: clamp(1.2rem,3vw,2rem); background: linear-gradient(145deg,rgba(27,52,79,.34),rgba(7,15,30,.72)); border: 1px solid rgba(159,222,255,.15); }
	.ambition-grid h5 { margin-block: 1rem .9rem; }
	/* Personal photographs and original plans, in the archive's celestial palette. */
	.late-evening { display: grid; grid-template-columns: minmax(0,.8fr) minmax(0,1.2fr); align-items: center; gap: clamp(1.2rem,4vw,3rem); margin-top: 3rem; }
	.late-evening .evening-panel { margin-top: 0; min-width: 0; }
	.gym-memory { margin: 0; }
	.gym-memory img { display: block; width: 100%; height: auto; min-height: 0; max-height: 34rem; object-fit: contain; }
	.future-memory { margin-top: clamp(3rem,7vw,6rem); padding-top: 2rem; border-top: 1px solid rgba(159,222,255,.18); }
	.future-heading { font-family: var(--display); font-weight: 400; font-size: clamp(2rem,4vw,3.6rem); line-height: 1.12; color: #eef8ff; margin: 1rem 0; }
	.camping-film { margin: 2.5rem 0 3.5rem; }
	.camping-frame { border: 1px solid rgba(159,222,255,.24); background: #07101f; }
	.camping-play { display: grid; justify-items: center; align-content: center; gap: .9rem; width: 100%; min-height: clamp(230px,38vw,390px); padding: 2rem 1rem; border: 0; color: #eef8ff; cursor: pointer; background: radial-gradient(ellipse at 50% 50%,rgba(66,128,178,.19),transparent 62%), repeating-linear-gradient(0deg,transparent 0 39px,rgba(143,220,255,.035) 39px 40px), repeating-linear-gradient(90deg,transparent 0 39px,rgba(143,220,255,.035) 39px 40px), #081322; }
	.camping-play strong { font-family: var(--display); font-size: clamp(1.7rem,3.5vw,2.7rem); font-weight: 400; }
	.camping-play small { color: #9cb6ca; font-size: .78rem; }
	.camping-orbit { width: 4rem; height: 4rem; display: grid; place-items: center; border: 1px solid #8fdcff; border-radius: 50%; color: #8fdcff; box-shadow: 0 0 35px #8fdcff25; transition: transform .25s; }
	.camping-play:hover .camping-orbit { transform: scale(1.12); }
	.camping-play:focus-visible, .film-close:focus-visible, .plan-sheet a:focus-visible { outline: 2px solid #8fdcff; outline-offset: 4px; }
	.camping-frame video { display: block; width: 100%; height: auto; max-height: 70svh; object-fit: contain; background: #03060c; }
	.camping-frame > .lead-note { padding: 0 1rem 1rem; }
	.camping-film figcaption { color: #9aadc1; font-size: .82rem; line-height: 1.65; margin-top: .8rem; }
	.film-close { display: inline-block; color: #8fdcff; border: 0; background: transparent; text-decoration: underline; cursor: pointer; margin-left: .5rem; font-size: inherit; }
	.future-plans { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: clamp(1rem,3vw,2rem); align-items: start; }
	.plan-sheet { margin: 0; min-width: 0; border: 1px solid rgba(159,222,255,.19); padding: clamp(.75rem,2vw,1.2rem); background: repeating-linear-gradient(90deg,transparent 0 29px,rgba(143,220,255,.028) 29px 30px), repeating-linear-gradient(0deg,transparent 0 29px,rgba(143,220,255,.028) 29px 30px), #0a1627; }
	.plan-header { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .4rem; color: #8fdcff; font-size: .65rem; letter-spacing: .1em; margin-bottom: .8rem; }
	.plan-sheet > a { display: block; }
	.plan-sheet img { display: block; width: 100%; height: auto; max-height: 32rem; object-fit: contain; background: #08101e; border: 1px solid #293e52; }
	.plan-sheet figcaption { display: grid; gap: .7rem; padding-top: 1rem; color: #aab9c9; line-height: 1.65; font-size: .86rem; }
	.plan-sheet figcaption strong { font-family: var(--display); font-size: clamp(1.4rem,2.5vw,2rem); font-weight: 400; color: #eef8ff; line-height: 1.15; }
	.plan-sheet figcaption a { color: #8fdcff; font-size: .78rem; text-decoration: underline; }
	.future-reflection { margin-top: 2.2rem; }
	@media (max-width: 760px) {
		.late-evening, .future-plans { grid-template-columns: 1fr; }
		.gym-memory { width: 100%; max-width: 420px; margin-inline: auto; }
		.camping-film { margin-bottom: 2rem; }
		.lead-beat--split { grid-template-columns: 1fr; }
		.responsibility-list article { grid-template-columns: 2rem minmax(0,1fr); gap: .6rem; }
		.responsibility-list p { grid-column: 2; }
		.claim-steps { grid-template-columns: 1fr; }
		.ambition-grid { grid-template-columns: 1fr; }
		.claim-outcomes { gap: .35rem; }
		.claim-outcomes span { font-size: .7rem; }
		.team-growth { gap: .65rem; padding-inline: .5rem; }
	}
	@media (prefers-reduced-motion: reduce) {
		.growth-thread::after { box-shadow: none; }
		.camping-orbit { transition: none; }
		.camping-play:hover .camping-orbit { transform: none; }
	}
</style>
