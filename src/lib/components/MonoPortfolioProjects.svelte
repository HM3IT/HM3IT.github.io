<script lang="ts">
	import { base } from '$app/paths';
	import { onMount } from 'svelte';

	type Project = {
		title: string; category: string; description: string; contribution: string;
		tags: string[]; kind: 'graph' | 'image' | 'soap' | 'claim';
		image?: string; alt?: string; link?: string; linkLabel?: string;
	};
	const projects: Project[] = [
		{ title: 'Customer Complaint Plotter', category: 'Data visualization / 2025',
			description: 'An interactive map of similar customer complaints, using text embeddings and dimensionality reduction to organize feedback into clusters.',
			contribution: 'Built both frontend and backend: complaint ingestion, embedding, 3D coordinates, clustering, Typesense storage and graph exploration.',
			tags: ['Text embeddings', 'Typesense', '2D / 3D', 'Full-stack'], kind: 'graph',
			link: base + '/projects/graph', linkLabel: 'Open interactive demo' },
		{ title: 'Tech Hive', category: 'E-commerce / University project',
			description: 'An online store for computer accessories, exploring web-based product catalogs and e-commerce development.',
			contribution: 'University software project, with an existing backend repository and archived application screenshot.',
			tags: ['Web development', 'E-commerce'], kind: 'image', image: '/images/journey/2025/tech-hive-ecommerce.png', alt: 'Archived Tech Hive storefront',
			link: 'https://github.com/HM3IT/tech-hive-backend', linkLabel: 'View backend repository' },
		{ title: 'EZMednote — SOAP Report', category: 'Healthcare technology / 2023',
			description: 'A hackathon application that helps turn consultation audio into structured medical notes using the Subjective, Objective, Assessment and Plan format.',
			contribution: 'Full-stack application development in a four-person team. The team lead handled AI and report generation.',
			tags: ['Full-stack', 'Medical documentation', 'SOAP'], kind: 'soap' },
		{ title: 'Keyboard E-commerce', category: 'Web development / University project',
			description: 'A mechanical keyboard e-commerce website, combining an interest in keyboards with web development.',
			contribution: 'Built a university web project with a product catalog and storefront.',
			tags: ['Web development', 'E-commerce'], kind: 'image', image: '/images/journey/2025/keyboard-ecommerce.png', alt: 'Archived mechanical keyboard storefront',
			link: 'https://github.com/HM3IT/Keyboard-E-commerce-website', linkLabel: 'View repository' },
		{ title: 'AI Insurance Solution', category: 'Applied AI / Hackathon winner',
			description: 'A claims assessment concept that interprets evidence and policy conditions to support consistent claim decisions.',
			contribution: 'Full-stack engineering, business-rule interpretation and later technical leadership. Client-specific details are intentionally omitted.',
			tags: ['Applied AI', 'Business rules', 'Evaluation'], kind: 'claim' },
		{ title: 'H3IN Journey', category: 'Interactive storytelling / Personal project',
			description: 'A personal archive combining a chronological timeline, photography, interactive chapters and motion design.',
			contribution: 'Design and development of this personal website and its interactive archive.',
			tags: ['Svelte', 'TypeScript', 'Motion design'], kind: 'image', link: base + '/journey/', linkLabel: 'Explore Journey' }
	];
	let active = 0;
	let loadedGraph = false;
	let tiltX = 0;
	let tiltY = 0;
	let reduced = false;
	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => { reduced = media.matches; };
		update(); media.addEventListener('change', update);
		return () => media.removeEventListener('change', update);
	});
	function select(index: number) {
		active = index; loadedGraph = false; tiltX = 0; tiltY = 0;
	}
	function move(event: PointerEvent) {
		if (reduced || event.pointerType === 'touch' || loadedGraph || (event.currentTarget as HTMLElement).closest('.mono-reduced')) return;
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
		tiltX = -(event.clientY - box.top - box.height / 2) / box.height * 7;
		tiltY = (event.clientX - box.left - box.width / 2) / box.width * 9;
	}
	$: project = projects[active];
	const dots = Array.from({length: 80}, (_, i) => {
		const group = i % 4;
		const angle = i * 2.39996;
		const radius = 7 + ((i * 17) % 37);
		return { x: [94, 225, 143, 277][group] + Math.cos(angle) * radius, y: [83, 65, 178, 157][group] + Math.sin(angle) * radius * .72, r: 1.8 + (i % 3) * .55, fill: ['#d9dcdd','#a4a9ac','#777d80','#f1f1ef'][group] };
	});
</script>

<section class="portfolio-projects mono-pad" id="mono-projects" aria-labelledby="portfolio-project-title">
	<div class="project-heading">
		<div><div class="mono-eyebrow">04 / Selected work</div><h2 id="portfolio-project-title">Ideas into<br />systems.</h2></div>
		<p>A selection of software, AI and web projects. Explore the exhibits to see the problems, my contributions and available demos.</p>
	</div>
	<div class="project-exhibit">
		<div class="project-index" aria-label="Select a project">
			{#each projects as item, i}
				<button type="button" class:chosen={active === i} aria-pressed={active === i} aria-controls="portfolio-project-detail" on:click={() => select(i)}>
					<small>{String(i + 1).padStart(2, '0')}</small><span>{item.title}</span><span aria-hidden="true">↗</span>
				</button>
			{/each}
		</div>
		<div class="project-detail" id="portfolio-project-detail">
			<div class="project-preview" role="group" aria-label="Project preview" on:pointermove={move} on:pointerleave={() => { tiltX = 0; tiltY = 0; }}>
				<div class="project-device" style:--tilt-x={tiltX + 'deg'} style:--tilt-y={tiltY + 'deg'}>
					<div class="device-top"><span>● ● ●</span><span>PROJECT / {String(active + 1).padStart(2,'0')}</span><span>H3IN</span></div>
					{#if project.kind === 'graph'}
						{#if loadedGraph}
							<iframe title="Interactive Complaint Plotter" src={base + '/projects/graph'} loading="lazy"></iframe>
						{:else}
							<div class="concept graph-concept">
								<svg viewBox="0 0 360 240" role="img" aria-label="Illustrative clustered complaint data, not real records">
									<defs><pattern id="portfolio-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#35393b" stroke-width=".7"/></pattern></defs>
									<rect width="360" height="240" fill="url(#portfolio-grid)"/>
									{#each dots as dot}<circle cx={dot.x} cy={dot.y} r={dot.r} fill={dot.fill} opacity=".88"/>{/each}
								</svg>
								<div class="preview-note">Concept preview · open the real 2D/3D demo</div>
							</div>
						{/if}
					{:else if project.kind === 'soap'}
						<div class="concept soap-concept">
							<div class="soap-source"><small>CONSULTATION AUDIO</small><div class="wave" aria-hidden="true">{#each Array.from({length: 22}, (_, i) => 12 + ((i * 19) % 37)) as height}<i style:height={height + 'px'}></i>{/each}</div><span>Transcript → structured report</span></div>
							<div class="soap-sheet"><small>SOAP / STRUCTURE</small>{#each ['Subjective','Objective','Assessment','Plan'] as label}<div><b>{label}</b><i></i><i></i></div>{/each}</div>
							<div class="preview-note">Illustrative report layout · no patient data</div>
						</div>
					{:else if project.kind === 'claim'}
						<div class="concept claim-concept">
							<span>EVIDENCE + POLICY</span><b>↓</b><strong>Assessment</strong><b>↓</b><div><span>Approve</span><span>More info</span><span>Decline</span></div><div class="preview-note">Conceptual workflow · no client data</div>
						</div>
					{:else if project.image}
						<img class="project-image" src={base + project.image} alt={project.alt || project.title} loading="lazy" decoding="async" />
					{:else}
						<div class="concept archive-concept"><small>H3IN / ARCHIVE</small><strong>Not every year<br />moves forward.</strong><div class="archive-line"></div><div class="preview-note">Interactive timeline · open Journey</div></div>
					{/if}
				</div>
			</div>
			<div class="project-info" aria-live="polite">
				<div class="mono-micro">{project.category}</div>
				<h3>{project.title}</h3><p>{project.description}</p>
				<p class="contribution"><strong>My contribution.</strong> {project.contribution}</p>
				<div class="project-tags">{#each project.tags as tag}<span>{tag}</span>{/each}</div>
				<div class="project-actions">
					{#if project.kind === 'graph'}<button type="button" aria-pressed={loadedGraph} on:click={() => { loadedGraph = !loadedGraph; tiltX = tiltY = 0; }}>{loadedGraph ? 'Close embedded demo ↑' : 'Load interactive demo ↓'}</button>{/if}
					{#if project.link}<a href={project.link} target={project.link.startsWith('https:') || project.kind === 'graph' ? '_blank' : undefined} rel="noopener noreferrer">{project.linkLabel} ↗</a>{/if}
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.portfolio-projects { background: #e8e8e5; padding-block: clamp(64px, 9vw, 130px); color: #171819; }
	.project-heading { display: grid; grid-template-columns: 1.2fr .8fr; align-items: end; gap: 30px; margin-bottom: 48px; }
	.project-heading h2 { margin-top: 18px; }
	.project-heading p { max-width: 35ch; color: #45494b; }
	.project-exhibit { display: grid; grid-template-columns: minmax(190px, .34fr) minmax(0, 1fr); gap: clamp(16px, 4vw, 55px); align-items: start; }
	.project-index { display: grid; gap: 1px; background: #b6b8b8; border: 1px solid #b6b8b8; }
	.project-index button { display: grid; grid-template-columns: 25px 1fr auto; align-items: center; gap: 8px; padding: 17px 12px; text-align: left; background: #efefec; border: 0; min-height: 64px; font-size: 14px; }
	.project-index button.chosen { background: #303336; color: #f7f7f4; }
	.project-index button:not(.chosen):hover { background: #d4d5d3; }
	.project-index small { font: 10px monospace; opacity: .8; }
	.project-detail { min-width: 0; }
	.project-preview { perspective: 1000px; padding: 9px 5px 24px; }
	.project-device { background: #202224; border: 1px solid #777; border-radius: 8px; overflow: hidden; color: #f2f2ef; box-shadow: 0 16px 30px #0002; transform: rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg)); transition: transform 150ms ease-out; }
	.device-top { padding: 11px 13px; display: flex; justify-content: space-between; gap: 8px; background: #35383a; color: #e2e4e4; font: 10px monospace; }
	.project-image { width: 100%; height: clamp(230px, 32vw, 410px); object-fit: contain; background: #171819; display: block; }
	.concept { position: relative; min-height: 245px; height: clamp(245px, 32vw, 410px); background: #17191b; display: grid; place-items: center; padding: 24px 18px 42px; }
	.graph-concept svg { width: 100%; height: 100%; max-height: 300px; }
	.preview-note { position: absolute; bottom: 10px; left: 14px; right: 14px; color: #bfc3c5; font: 10px/1.4 monospace; text-align: center; }
	.soap-concept { grid-template-columns: 1fr 1fr; gap: 15px; align-items: stretch; }
	.soap-source,.soap-sheet { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: clamp(10px, 2vw, 20px); background: #303336; }
	.soap-source { justify-content: center; }
	.soap-source small,.soap-sheet small { font: 10px monospace; }
	.soap-source span { font-size: 12px; color: #d2d4d4; }
	.wave { display: flex; align-items: center; justify-content: center; gap: 3px; height: 60px; overflow: hidden; }
	.wave i { flex: 1; max-width: 4px; background: #a8adb1; border-radius: 2px; }
	.soap-sheet { background: #efefec; color: #171819; justify-content: center; gap: 8px; }
	.soap-sheet div { border-top: 1px solid #b6b8b8; padding-top: 5px; }
	.soap-sheet b { font-size: 10px; }
	.soap-sheet i { display: block; height: 3px; width: 90%; background: #b6b8b8; margin-top: 4px; }
	.soap-sheet i:last-child { width: 65%; }
	.claim-concept { align-content: center; gap: 9px; font: 12px monospace; }
	.claim-concept strong { font-size: 22px; border: 1px solid #a8adb1; padding: 10px 20px; }
	.claim-concept > div:not(.preview-note) { display: flex; gap: 5px; flex-wrap: wrap; justify-content: center; }
	.claim-concept > div span { padding: 7px; border: 1px solid #777; }
	.archive-concept { align-content: center; gap: 16px; text-align: center; }
	.archive-concept strong { font-size: clamp(24px, 4vw, 46px); font-family: Georgia, serif; line-height: 1; }
	.archive-line { width: 1px; height: 65px; background: #bfc3c5; box-shadow: 0 0 15px #aaa; }
	iframe { display: block; width: 100%; height: clamp(340px, 55vw, 560px); border: 0; background: white; }
	.project-info { display: grid; gap: 12px; }
	.project-info h3 { font-size: clamp(28px, 4vw, 52px); }
	.project-info p { font-size: 15px; color: #414549; max-width: 65ch; }
	.project-info .contribution { border-left: 2px solid #85898b; padding-left: 12px; }
	.project-tags, .project-actions { display: flex; flex-wrap: wrap; gap: 8px; }
	.project-tags span { border: 1px solid #a8adb1; padding: 6px 9px; font: 11px monospace; }
	.project-actions a,.project-actions button { font-size: 13px; padding: 10px 14px; border: 1px solid #414549; background: #303336; color: white; text-decoration: none; }
	.project-actions a:hover,.project-actions button:hover { background: #55595b; }
	@media(max-width:800px) { .project-heading,.project-exhibit { grid-template-columns: 1fr; gap: 20px; } .project-index { grid-template-columns: repeat(2,minmax(0,1fr)); } .project-index button { padding: 10px 7px; font-size: 12px; grid-template-columns: 17px 1fr auto; gap: 5px; } .soap-concept { padding-inline: 10px; gap: 8px; } }
	@media(prefers-reduced-motion:reduce) { .project-device { transform: none; transition: none; } }
	:global(.mono-reduced) .project-device { transform: none; transition: none; }
</style>
