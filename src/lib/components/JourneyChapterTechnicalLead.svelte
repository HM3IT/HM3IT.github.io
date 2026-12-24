<script lang="ts">
	import { onMount } from 'svelte';
	import { portfolioLanguage, translate, type PortfolioLanguage } from '$lib/i18n/portfolio';
	import { base } from '$app/paths';
	import { motionOverride } from '$lib/stores/siteMotion';
	import MonoPortfolioProjects from './MonoPortfolioProjects.svelte';

	export let home = false;
	import './journey-mono.css';

	let root: HTMLDivElement;
	let language: PortfolioLanguage = 'en';
	$: language = home ? $portfolioLanguage : 'en';
	type Exhibit = { el: HTMLElement; sticky: HTMLElement; last: number; reduced?: boolean; pointer: { x: number; y: number } };
	const creatorData = [
		['THE CREATIVE PROCESS', '40–90s', 'A short video', 'Every frame matters.', 'CREATOR ARCHIVE'],
		['OCT 24, 2025', '1.17M', 'Views on one Short', 'One more upload.', 'VIDEO MILESTONE'],
		['STILL DREAMING', 'Every week', 'Thinking of returning', 'Not the end.', 'WHAT COMES NEXT']
	];
	const portfolioCreatorData = [
		['SAVED CHANNEL ANALYTICS', '52.3M', 'Lifetime channel views', 'Stories worth sharing.', 'CHANNEL / NOV 2026'],
		['SAVED CHANNEL ANALYTICS', '14,789', 'Subscribers', 'One frame at a time.', 'CHANNEL / NOV 2026'],
		['VIRAL SHORT / JULY 2025', '2.3M', 'Views on one Short', 'Every frame matters.', 'VIDEO MILESTONE']
	];
	const clamp = (x: number) => Math.max(0, Math.min(1, x));
	const mix = (a: number, b: number, p: number) => a + (b - a) * p;

	onMount(() => {
		// The original MONO motion is local to this chapter; closing it releases all listeners.
		const scope = (s: string) => s.replace(/([.#])([a-zA-Z_][\w-]*)/g, '$1mono-$2');
		const q = <T extends HTMLElement = HTMLElement>(s: string, p: ParentNode = root) =>
			p.querySelector<T>(scope(s))!;
		const qa = <T extends HTMLElement = HTMLElement>(s: string, p: ParentNode = root) =>
			Array.from(p.querySelectorAll<T>(scope(s)));
		const motion = root.querySelector<HTMLButtonElement>('#mono-motion');
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const controller = new AbortController();
		const signal = controller.signal;
		let reduced = media.matches, override: boolean | null = null, raf = 0;
		const navHeight = () => (document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0) + (root.querySelector<HTMLElement>('.mono-top')?.offsetHeight ?? 0);
		const progress = (el: HTMLElement, sticky: HTMLElement) =>
			clamp((navHeight() - el.getBoundingClientRect().top) / Math.max(1, el.offsetHeight - sticky.offsetHeight));
		const exhibits: Exhibit[] = qa('[data-exhibit]').map(el => ({ el, sticky: q('.sticky', el), last: -1, pointer: { x: 0, y: 0 } }));
		qa('.keyboard').forEach(k => { for (let i = 0; i < 48; i++) k.append(document.createElement('i')); });
		qa('.filmstrip').forEach((f, j) => {
			for (let i = 0; i < 9; i++) {
				const d = document.createElement('div');
				d.className = 'mono-filmframe';
				d.dataset.no = String(j * 9 + i + 1).padStart(2, '0');
				f.append(d);
			}
		});
		function stage(o: Exhibit, i: number) {
			if (i === o.last && o.reduced === reduced) return;
			o.reduced = reduced; o.last = i;
			qa('.stage', o.el).forEach((n, j) => {
				n.classList.toggle('mono-active', j === i);
				n.setAttribute('aria-hidden', String(!reduced && j !== i));
			});
			qa('.stepper button', o.el).forEach((n, j) => {
				n.classList.toggle('mono-active', j === i);
				n.setAttribute('aria-current', j === i ? 'step' : 'false');
			});
			q('.stage-count', o.el).textContent = '0' + (i + 1) + ' / 03';
			if (o.el.dataset.exhibit === 'ai') {
				qa('.screen-stage', o.el).forEach((n, j) => n.classList.toggle('mono-active', j === i));
				q('#tech-label').textContent = translate(language, ['01 / INPUTS', '02 / BUSINESS RULES', '03 / EVALUATION'][i]);
			} else {
				const d = (home ? portfolioCreatorData : creatorData)[i].map(value => translate(language, value));
				['creator-kicker', 'creator-value', 'creator-sub', 'short-title', 'short-note'].forEach((id, j) => q('#' + id).textContent = d[j]);
			}
		}
		function update() {
			raf = 0;
			const max = Math.max(1, root.offsetHeight - window.innerHeight);
			root.style.setProperty('--p', String(clamp(-root.getBoundingClientRect().top / max)));
			const hero = q('#hero');
			const hp = clamp(-hero.getBoundingClientRect().top / hero.offsetHeight);
			hero.style.setProperty('--hero-y', (reduced ? 0 : hp * 130) + 'px');
			for (const o of exhibits) {
				const p = reduced ? 0 : progress(o.el, o.sticky);
				o.el.style.setProperty('--scene', String(p));
				stage(o, Math.min(2, Math.floor(p * 3)));
				const set = (name: string, value: number, unit = 'px') => o.el.style.setProperty(name, value + unit);
				if (o.el.dataset.exhibit === 'ai') {
					const ry = p < .5 ? mix(-48, 7, p * 2) : mix(7, 38, (p - .5) * 2);
					set('--ry', ry + o.pointer.x * 7, 'deg'); set('--rx', mix(12, -7, p) + o.pointer.y * 5, 'deg');
					set('--rz', mix(-7, 4, p), 'deg'); set('--ty', mix(10, -26, p)); set('--float-y', mix(18, -30, p));
				} else {
					set('--phy', mix(-42, 42, p) + o.pointer.x * 6, 'deg'); set('--phx', mix(12, -8, p) + o.pointer.y * 4, 'deg');
					set('--phz', mix(-12, 8, p), 'deg'); set('--phypos', mix(18, -20, p));
					set('--film-x', mix(100, -190, p)); set('--film2-x', mix(-130, 120, p));
					set('--edit-x', mix(36, -18, p)); set('--edit-y', mix(55, -30, p)); set('--metric-y', mix(25, -30, p));
				}
			}
			const future = q('#future'), gallery = q('.gallery', future), sticky = q('.future-sticky', future);
			const fp = reduced ? 0 : progress(future, sticky);
			gallery.style.setProperty('--gallery-x', -fp * Math.max(0, gallery.scrollWidth - sticky.clientWidth) + 'px');
			const tr = root.querySelector<HTMLElement>('.mono-time-track');
			tr?.style.setProperty('--time', String(reduced ? 1 : clamp((window.innerHeight - tr.getBoundingClientRect().top) / Math.min(window.innerHeight * .6, 400))));
			const end = q('.closing');
			end.style.setProperty('--end-y', (reduced ? 0 : clamp((window.innerHeight - end.getBoundingClientRect().top) / window.innerHeight) * -70) + 'px');
		}
		function schedule() { if (!raf) raf = window.requestAnimationFrame(update); }
		function setMotion() {
			root.classList.toggle('mono-reduced', reduced);
			if (motion) {
				motion.textContent = 'Motion: ' + (reduced ? 'off' : 'on');
				motion.setAttribute('aria-pressed', String(reduced));
			}
			schedule();
		}
		const unsubscribeLanguage = portfolioLanguage.subscribe(value => {
			if (home) {
				language = value;
				exhibits.forEach(exhibit => { exhibit.last = -1; });
				schedule();
			}
		});
		const unsubscribe = motionOverride.subscribe(value => { override = value; reduced = value ?? media.matches; setMotion(); });
		motion?.addEventListener('click', () => motionOverride.set(!reduced), { signal });
		media.addEventListener('change', e => { if (override === null) { reduced = e.matches; setMotion(); } }, { signal });
		window.addEventListener('scroll', schedule, { passive: true, signal });
		window.addEventListener('resize', schedule, { signal });
		root.addEventListener('click', e => {
			const target = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#mono-"]') : null;
			if (!target) return;
			const destination = root.querySelector<HTMLElement>(target.hash);
			if (!destination) return;
			e.preventDefault();
			window.scrollTo({ top: window.scrollY + destination.getBoundingClientRect().top - navHeight(), behavior: reduced ? ('instant' as ScrollBehavior) : 'smooth' });
		}, { signal });
		for (const o of exhibits) {
			qa<HTMLButtonElement>('.stepper button', o.el).forEach(b => b.addEventListener('click', () => {
				const i = Number(b.dataset.step);
				const start = window.scrollY + o.el.getBoundingClientRect().top - navHeight();
				const span = o.el.offsetHeight - o.sticky.offsetHeight;
				window.scrollTo({ top: start + span * ((i + .2) / 3), behavior: reduced ? ('instant' as ScrollBehavior) : 'smooth' });
			}, { signal }));
			o.sticky.addEventListener('pointermove', e => {
				if (reduced || e.pointerType === 'touch') return;
				const r = o.sticky.getBoundingClientRect();
				o.pointer.x = (e.clientX - r.left) / r.width * 2 - 1;
				o.pointer.y = (e.clientY - r.top) / r.height * 2 - 1;
				schedule();
			}, { signal });
			o.sticky.addEventListener('pointerleave', () => { o.pointer.x = o.pointer.y = 0; schedule(); }, { signal });
		}
		const hero = q('#hero');
		hero.addEventListener('pointermove', e => {
			if (reduced || e.pointerType === 'touch') return;
			const r = hero.getBoundingClientRect();
			hero.style.setProperty('--hx', (e.clientY - r.top - r.height / 2) / r.height * -13 + 'deg');
			hero.style.setProperty('--hy', (e.clientX - r.left - r.width / 2) / r.width * 21 + 'deg');
		}, { signal });
		hero.addEventListener('pointerleave', () => { hero.style.setProperty('--hx', '0deg'); hero.style.setProperty('--hy', '0deg'); }, { signal });
		qa('.future-card').forEach(c => {
			c.addEventListener('pointermove', e => {
				if (reduced || e.pointerType === 'touch') return;
				const r = c.getBoundingClientRect();
				c.style.setProperty('--card-x', (e.clientY - r.top - r.height / 2) / r.height * -9 + 'deg');
				c.style.setProperty('--card-y', (e.clientX - r.left - r.width / 2) / r.width * 12 + 'deg');
			}, { signal });
			c.addEventListener('pointerleave', () => { c.style.setProperty('--card-x', '0deg'); c.style.setProperty('--card-y', '0deg'); }, { signal });
		});
		setMotion();
		return () => { unsubscribeLanguage(); unsubscribe(); controller.abort(); if (raf) window.cancelAnimationFrame(raf); };
	});
</script>

<div class="chapter-mono" class:mono-home={home} lang={language} bind:this={root}>
{#if !home}
	<header class="mono-top">
		<a href="#mono-top" class="mono-brand">H3IN<span> / CH.10</span></a>
		<nav class="mono-nav" aria-label="Chapter 10 sections">
			<a href="#mono-ai">AI</a>
			<a href="#mono-creator">{translate(language, "Creator")}</a>
			<a href="#mono-lead">Leadership</a>
			<a href="#mono-future">Future</a>
		</nav>
		<button type="button" class="mono-motion" id="mono-motion" aria-pressed="false">{translate(language, "Motion: on")}</button>
		<div class="mono-progress"></div>
	</header>
{/if}
<div id="mono-top">
	<section class="mono-hero mono-pad" id="mono-hero">
	<div class="mono-hero-grid">
	</div>
	<div class="mono-hero-copy">
	<div class="mono-eyebrow">{home ? translate(language, "Hein Min Min Maw / Developer · Creator") : 'Chapter 10 / 2025–2026'}</div>
	<h1>Beyond<br>my own<br><span>code.</span></h1>
	<p>{home ? translate(language, "Software engineer, AI engineer, technical lead and content creator. I build software, explore applied AI and turn complex ideas into useful digital experiences.") : 'A developer, a creator, a technical lead. And a person still trying to decide what kind of life to build.'}</p>
	{#if home}<div class="portfolio-hero-links"><a href="#mono-projects">{translate(language, "Explore my work ↘")}</a><a href="https://github.com/HM3IT" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>{/if}
	</div>
	<div class="mono-hero-art" aria-hidden="true">
	<div class="mono-hero-orbit">
	</div>
	<div class="mono-hero-slabs">
	<div class="mono-slab mono-s3"><small>{translate(language, "03 / NEXT")}</small><strong>?</strong>
	<div class="mono-ruler">
	</div>
	</div>
	<div class="mono-slab mono-s2"><small>{translate(language, "02 / ENGINEER")}</small><strong>AI</strong>
	<div class="mono-ruler">
	</div>
	</div>
	<div class="mono-slab mono-s1"><small>{translate(language, "01 / CREATOR")}</small><strong>{home ? 'ME.' : '10.'}</strong>
	<div class="mono-ruler">
	</div>
	</div>
	</div>
	<span class="mono-micro mono-art-label">{translate(language, "An archive in motion / 001")}</span>
	</div>
	<div class="mono-hero-bottom">
	<span class="mono-micro">{home ? translate(language, "A life in layers — personal portfolio") : 'A life in layers — interactive chapter'}</span>
	<a class="mono-arrow" href="#mono-ai" aria-label={translate(language, "Scroll to the AI exhibit")}>↓</a>
	<span class="mono-micro">{translate(language, "Scroll to explore")}</span>
	</div>
	</section>
<section id="mono-ai" class="mono-exhibit mono-tech" data-exhibit="ai">
	<div class="mono-sticky mono-pad">
	<span class="mono-micro mono-exhibit-index">{translate(language, "Exhibit 01 — AI / Engineering")}</span>
	<div class="mono-story">
	<div class="mono-eyebrow">{home ? translate(language, "01 / Technical expertise") : '01 / A different kind of engineering'}</div>
	<div class="mono-stage mono-active">
	{#if home}<h2>Engineering<br />with purpose.</h2>{:else}<h2>From code<br>to claims.</h2>{/if}
	<p>{home ? translate(language, "Full-stack software engineering and applied AI, connecting user interfaces, backend systems and real business requirements.") : 'Six weeks of a hackathon felt like an entire year. I joined as a full-stack developer, then found myself learning how insurance actually works.'}</p>
	</div>
	<div class="mono-stage">
	{#if home}<h2>From rules<br />to systems.</h2>{:else}<h2>What is the<br>right answer?</h2>{/if}
	<p>{home ? translate(language, "I translate ambiguous requirements into clear business rules and technical workflows, connecting domain knowledge with software design.") : 'Policy wording could be broad. Before tuning the AI, we had to clarify the intended business rules and understand the evidence.'}</p>
	</div>
	<div class="mono-stage">
	<h2>Test.<br>Learn.<br>Repeat.</h2>
	<p>{home ? translate(language, "Prompt chaining, few-shot examples, directional guidance and evaluation: practical techniques for improving consistency in AI systems.") : 'Prompt chaining, few-shot examples and directional guidance helped us aim for more consistent outputs. Evaluation was never just about the model.'}</p>
	</div>
	<div class="mono-stepper" aria-label={translate(language, "AI story steps")}>
	<button class="mono-active" data-step="0" aria-label={translate(language, "Step 1: Hackathon")}>
	</button>
	<button data-step="1" aria-label={translate(language, "Step 2: Rules")}>
	</button>
	<button data-step="2" aria-label={translate(language, "Step 3: Evaluation")}>
	</button>
	</div>
	<span class="mono-micro mono-stage-count">01 / 03</span>
	</div>
	<div class="mono-visual">
	<div class="mono-technical-grid">
	</div>
	<div class="mono-scene-no" aria-hidden="true">01</div>
	<div class="mono-computer" aria-label={translate(language, "Rotating 3D desktop computer with illustrative insurance workflow")}>
	<div class="mono-monitor">
	<div class="mono-back">MONO.</div>
	<div class="mono-edge mono-l">
	</div>
	<div class="mono-edge mono-r">
	</div>
	<div class="mono-edge mono-t">
	</div>
	<div class="mono-edge mono-b">
	</div>
	<div class="mono-face">
	<div class="mono-screen">
	<div class="mono-screenbar">
	<span>● ● ● &nbsp; CLAIM LAB</span>
	<span>{translate(language, "CONCEPT / 01")}</span>
	</div>
	<div class="mono-screenbody">
	<div class="mono-screen-stage mono-active">
	<div class="mono-terminal-title">{translate(language, "01 / Input layer")}</div>
	<div class="mono-code">const claim = &#123;<br>&nbsp; evidence: <b>documents</b>,<br>&nbsp; policy: <b>conditions</b><br>&#125;;</div>
	<div class="mono-nodes">
	<div class="mono-node">{translate(language, "Evidence")}</div>
	<div class="mono-node">{translate(language, "Policy")}</div>
	</div>
	<div class="mono-status">{translate(language, "Assess the claim against its coverage.")}</div>
	</div>
	<div class="mono-screen-stage">
	<div class="mono-terminal-title">{translate(language, "02 / Interpret rules")}</div>
	<div class="mono-nodes">
	<div class="mono-node">{translate(language, "Read")}</div>
	<div class="mono-node">{translate(language, "Clarify")}</div>
	<div class="mono-node mono-main">{translate(language, "Assess")}</div>
	</div>
	<div class="mono-code">if (evidence_missing) &#123;<br>&nbsp; request_more_information();<br>&#125;</div>
	<div class="mono-status">{translate(language, "Define intended outcomes first.")}</div>
	</div>
	<div class="mono-screen-stage">
	<div class="mono-terminal-title">{translate(language, "03 / Evaluation")}</div>
	<div class="mono-nodes">
	<div class="mono-node">{translate(language, "Approve")}</div>
	<div class="mono-node">{translate(language, "More info")}</div>
	<div class="mono-node">{translate(language, "Decline")}</div>
	</div>
	<div class="mono-code">{translate(language, "evaluate → compare → refine")}</div>
	<div class="mono-status">{translate(language, "Consistency through iteration.")}</div>
	</div>
	</div>
	<div class="mono-screen-footer">
	<span>{translate(language, "Illustrative / no client data")}</span>
	<span>{translate(language, "● READY")}</span>
	</div>
	</div>
	</div>
	</div>
	<div class="mono-stand">
	</div>
	<div class="mono-foot">
	</div>
	<div class="mono-keyboard" aria-hidden="true">
	</div>
	</div>
	<div class="mono-float-label mono-micro" id="mono-tech-label">{translate(language, "01 / INPUTS")}</div>
	</div>
	<div class="mono-scene-meter">
	</div>
	<div class="mono-micro mono-scene-caption">{translate(language, "Scroll to rotate / conceptual architecture")}</div>
	</div>
	</section>
<section class="mono-chapter-break mono-pad">
	<div class="mono-eyebrow">{home ? translate(language, "Technical leadership") : 'The promotion'}</div>
	<div>
	<h2>{translate(language, "More than writing code.")}</h2>
	<p>{home ? translate(language, "Technical lead on a multidisciplinary project involving 10+ team members, with responsibilities spanning architecture, requirements, code reviews and delivery.") : "Our five-person hackathon team grew into a project involving more than twenty people. My boss offered me the Technical Lead role, with a salary increase. The job changed in ways I hadn't anticipated."}</p>
	</div>
	</section>
<section class="mono-lead mono-pad" id="mono-lead">
	<div class="mono-lead-intro">
	<div>
	<div class="mono-eyebrow">{home ? translate(language, "02 / Leadership experience") : '02 / Responsibilities'}</div>
	{#if home}<h2>Beyond<br />individual code.</h2>{:else}<h2>Things<br>started piling up.</h2>{/if}
	</div>
	<p>{home ? translate(language, "Engineering is also about helping teams build the right systems. Explore the four layers of my technical leadership.") : "It wasn't just about my own code anymore. Scroll through the layers of responsibility."}</p>
	</div>
	<div class="mono-lead-stack">
	<article class="mono-lead-card" style="--i:0;--card:#f2f2ef;--fg:#191b1c">
	<span class="mono-num">01</span>
	<h3>{translate(language, "Build.")}</h3>
	<p>{translate(language, "Architecture, code reviews, AI systems and technical decisions.")}</p>
	</article>
	<article class="mono-lead-card" style="--i:1;--card:#c2c5c5;--fg:#191b1c">
	<span class="mono-num">02</span>
	<h3>{translate(language, "Interpret.")}</h3>
	<p>{translate(language, "Understand business rules, clarify requirements and translate ambiguity into something the team can build.")}</p>
	</article>
	<article class="mono-lead-card" style="--i:2;--card:#85898b;--fg:#111">
	<span class="mono-num">03</span>
	<h3>{translate(language, "Lead.")}</h3>
	<p>{home ? translate(language, "Coordinate tasks, align engineers, review results and support technical delivery.") : 'Assign tasks, align people, evaluate results and learn that not everyone works the same way I do.'}</p>
	</article>
	<article class="mono-lead-card" style="--i:3;--card:#303336;--fg:#eee">
	<span class="mono-num">04</span>
	<h3>{home ? translate(language, "Deliver.") : 'Carry.'}</h3>
	<p>{home ? translate(language, "Manage changing priorities, communicate progress and take ownership of technical decisions.") : 'Changing priorities, night meetings, delivery pressure. Sometimes the work followed me even into sleep.'}</p>
	</article>
	</div>
	</section>
{#if home}
	<section class="portfolio-achievements mono-pad" id="mono-achievements">
		<div class="mono-eyebrow">{translate(language, "03 / Selected achievements")}</div>
		<h2>Built. Tested.<br />Achieved.</h2>
		<div class="portfolio-awards">
			<article class="portfolio-award">
				<div class="award-visual" aria-hidden="true"><svg viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M53 22h54v27c0 24-12 38-27 38S53 73 53 49zM53 29H34v18c0 15 12 24 25 24M107 29h19v18c0 15-12 24-25 24M80 87v15M60 103h40v9H60z"/><path d="m80 37 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/></svg></div>
				<div class="mono-micro">{translate(language, "2025 / Claims category")}</div><h3>{translate(language, "Hackathon winner.")}</h3><p>{translate(language, "Won the claims category of an international AI hackathon. Client identity withheld under NDA.")}</p>
				<div class="award-evidence">
					<a class="award-media" href={base + '/images/journey/2025/hackathon-award-annocement.png'} target="_blank" rel="noopener noreferrer">				<img src={base + '/images/journey/2025/hackathon-award-annocement.png'} alt={translate(language, "Official hackathon award announcement")} loading="lazy" decoding="async" /></a>
					<div class="award-footer">
				<a class="award-source" href="https://www.zurich.com/campaigns/zic/agenticai-hyperchallenge" target="_blank" rel="noopener noreferrer">{translate(language, "View official challenge results ↗")}</a></div>
				</div>
			</article>
			<article class="portfolio-award">
				<div class="award-visual" aria-hidden="true"><svg viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M56 70l-12 41 19-8 10 10 7-27 7 27 10-10 19 8-12-41"/><circle cx="80" cy="50" r="32"/><circle cx="80" cy="50" r="24"/><path d="m80 34 5 10 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z"/></svg></div>
				<div class="mono-micro">{translate(language, "2023 / Diploma showcase")}</div><h3>{translate(language, "Excellence Award.")}</h3><p>{translate(language, "Recognized for my Automatic Room Temperature Regulator project.")}</p>
				<div class="award-evidence">
					<a class="award-media" href={base + '/images/journey/2023/execellent-award.jpg'} target="_blank" rel="noopener noreferrer">				<img src={base + '/images/journey/2023/execellent-award.jpg'} alt={translate(language, "Archived university Excellence Award envelope")} loading="lazy" decoding="async" /></a>
					<div class="award-footer"><a class="award-source" href={base + '/images/journey/2023/execellent-award.jpg'} target="_blank" rel="noopener noreferrer">{translate(language, "View award ↗")}</a></div>
				</div>
			</article>
			<article class="portfolio-award portfolio-award-team">
				<div class="award-number">10+</div><div class="mono-micro">{translate(language, "Project team members")}</div><h3>{translate(language, "Technical leadership.")}</h3><p>{translate(language, "Architecture, code reviews, requirements and delivery across a multidisciplinary team.")}</p>
				<div class="award-evidence">
					<div class="award-team-panel">
						{#each ["Architecture", "Code reviews", "Requirements", "Delivery"] as role, index}
							<div class="award-role"><span class="award-role-index">{String(index + 1).padStart(2, '0')}</span><span>{translate(language, role)}</span><span aria-hidden="true">↗</span></div>
						{/each}
					</div>
					<div class="award-footer"><span class="award-source">{translate(language, "Technical leadership.")}</span></div>
				</div>
			</article>
		</div>
	</section>
	<MonoPortfolioProjects />
{:else}
<section class="mono-quiet mono-pad">
	<div class="mono-eyebrow">03 / A quiet moment</div>
	<h2>We won.<span>I didn't really feel anything.</span>
	</h2>
	<p>Professionally, I was moving forward. Personally, I was still thinking about the YouTube channel I could no longer keep up with.</p>
	</section>
{/if}
<section id="mono-creator" class="mono-exhibit mono-creator" data-exhibit="creator">
	<div class="mono-sticky mono-pad">
	<span class="mono-micro mono-exhibit-index">{translate(language, "Exhibit 02 — Creator / YouTube")}</span>
	<div class="mono-story">
	<div class="mono-eyebrow">{home ? translate(language, "05 / Content creation") : '04 / The other side of my life'}</div>
	<div class="mono-stage mono-active">
	{#if home}<h2>More than<br />an engineer.</h2>{:else}<h2>I used to<br>make things<br>for myself.</h2>{/if}
	<p>{home ? translate(language, "I create short-form gaming stories and lore, from research and scriptwriting to voice-over and video editing.") : 'Research, writing, voice-over, editing. I could spend hours making a short video and genuinely enjoy the process.'}</p>
	</div>
	<div class="mono-stage">
	{#if home}<h2>Reach.<br />Connection.</h2>{:else}<h2>One more<br>video.</h2>{/if}
	<p>{home ? translate(language, "Building an audience through research, storytelling and editing. Channel statistics are from saved November 2026 analytics.") : 'Even as the hackathon consumed my routine, I kept uploading when I could. The channel was still reaching people.'}</p>
	</div>
	<div class="mono-stage">
	{#if home}<h2>Stories<br />that travel.</h2>{:else}<h2>Still<br>dreaming.</h2>{/if}
	<p>{home ? translate(language, "One Short published on July 6, 2025 reached one million views within six days and later reached 2.3 million, according to the saved analytics.") : "I think about returning to content creation almost every week. I didn't lose the desire to create. I lost the time."}</p>
	</div>
	<div class="mono-stepper" aria-label={translate(language, "Creator story steps")}>
	<button class="mono-active" data-step="0" aria-label={translate(language, "Step 1: Creating")}>
	</button>
	<button data-step="1" aria-label={translate(language, "Step 2: Uploads")}>
	</button>
	<button data-step="2" aria-label={translate(language, "Step 3: Dreaming")}>
	</button>
	</div>
	<span class="mono-micro mono-stage-count">01 / 03</span>
	</div>
	<div class="mono-visual">
	<div class="mono-filmstrip">
	</div>
	<div class="mono-filmstrip mono-bottom">
	</div>
	<div class="mono-creator-metric">
	<span class="mono-micro" id="mono-creator-kicker">{home ? translate(language, 'SAVED CHANNEL ANALYTICS') : 'THE CREATIVE PROCESS'}</span><strong id="mono-creator-value">{home ? '52.3M' : '40–90s'}</strong>
	<span class="mono-micro" id="mono-creator-sub">{home ? translate(language, 'Lifetime channel views') : 'A short video'}</span>
	</div>
	<div class="mono-phone" aria-label={translate(language, "3D phone showing a conceptual YouTube Short")}>
	<div class="mono-phone-back">
	</div>
	<div class="mono-phone-side">
	</div>
	<div class="mono-phone-side mono-right">
	</div>
	<div class="mono-phone-front">
	<div class="mono-phone-screen">
	<div class="mono-short-scene">
	</div>
	<div class="mono-play-mark">▷</div>
	<div class="mono-short-copy">
	<span>H3IN / SHORTS</span><b id="mono-short-title">{home ? translate(language, 'Stories worth sharing.') : 'Every frame matters.'}</b>
	<span id="mono-short-note">{home ? translate(language, 'CHANNEL / NOV 2026') : 'CREATOR ARCHIVE'}</span>
	</div>
	<div class="mono-short-meta">
	<span>{translate(language, "Shorts / concept")}</span>
	<span>01:12</span>
	</div>
	</div>
	</div>
	</div>
	<div class="mono-editor-panel">
	<header>
	<span>{translate(language, "EDITING TIMELINE")}</span>
	<span>00:01:12</span>
	</header>
	<div class="mono-tracks">
	<div class="mono-track">
	<div class="mono-clip" style="flex:3">
	</div>
	<div class="mono-clip">
	</div>
	<div class="mono-clip" style="flex:2">
	</div>
	</div>
	<div class="mono-track">
	<div class="mono-clip">
	</div>
	<div class="mono-clip" style="flex:4">
	</div>
	</div>
	<div class="mono-track">
	<div class="mono-clip">
	</div>
	</div>
	<div class="mono-playhead">
	</div>
	</div>
	</div>
	</div>
	<div class="mono-scene-meter">
	</div>
	<span class="mono-micro mono-scene-caption">{translate(language, "Scroll to scrub / illustrative media")}</span>
	</div>
	</section>
{#if !home}
<section class="mono-time mono-pad" id="mono-time">
	<div class="mono-eyebrow">05 / The cost of responsibility</div>
	<h2>I just wanted to go to the gym.</h2>
	<div class="mono-time-grid">
	<p>Night meetings sometimes pushed my gym sessions to 9 PM. I'd get home at 11:30 PM. Even when I finally slept, I was still thinking about work.</p>
	<div class="mono-time-track">
	<div class="mono-micro" style="margin-bottom:18px">An illustrative late-meeting evening</div>
	<div class="mono-timescale">
	<span>6 PM</span>
	<span>9 PM</span>
	<span>12 AM</span>
	</div>
	<div class="mono-time-bars">
	<div>{translate(language, "Work")}</div>
	<div>Gym + travel</div>
	<div>
	</div>
	</div>
	<div class="mono-time-legend">
	<span>Work / meetings <b>Until ~9 PM</b>
	</span>
	<span>Gym + travel <b>9–11:30 PM</b>
	</span>
	<span>Back home <b>11:30 PM</b>
	</span>
	</div>
	</div>
	</div>
	</section>
{/if}
<section class="mono-future" id="mono-future">
	<div class="mono-future-sticky">
	<div class="mono-future-head mono-pad">
	<div>
	<div class="mono-eyebrow">{home ? translate(language, "06 / Technology stack") : '06 / A different kind of ambition'}</div>
	<h2>{home ? translate(language, "My toolkit.") : 'What comes next.'}</h2>
	</div>
	<p>{home ? translate(language, "Languages, frameworks and methods I have used across software, applied AI and creative projects.") : "I don't want to stop building. I want to build something of my own."}</p>
	</div>
	{#if home}
	<div class="mono-gallery">
		{#each [
			{ n: '01 / LANGUAGES', title: 'Languages.', tags: ['JavaScript', 'TypeScript', 'Python', 'Java', 'PHP'], detail: 'From web fundamentals to backend and AI development.' },
			{ n: '02 / WEB', title: 'Full-stack.', tags: ['HTML', 'CSS', 'Svelte', 'SvelteKit', 'REST APIs'], detail: 'User interfaces, backend services and web applications.' },
			{ n: '03 / AI + DATA', title: 'Applied AI.', tags: ['Text embeddings', 'Prompt engineering', 'Typesense', 'Evaluation'], detail: 'Domain requirements, retrieval and data visualization.' },
			{ n: '04 / DELIVERY', title: 'Leadership.', tags: ['Git', 'Code review', 'Architecture', 'Requirements'], detail: 'Technical ownership and collaborative engineering.' }
		] as skill}
			<article class="mono-future-card portfolio-skill-card"><div class="mono-micro">{translate(language, skill.n)}</div><h3>{translate(language, skill.title)}</h3><div class="portfolio-skill-tags">{#each skill.tags as tag}<span>{translate(language, tag)}</span>{/each}</div><p>{translate(language, skill.detail)}</p></article>
		{/each}
	</div>
{:else}
<div class="mono-gallery">
	<article class="mono-future-card">
	<div class="mono-micro">01 / ENGINEER</div>
	<div class="mono-abstract"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="2"><path d="M28 46h104v76H28zM20 128h120M42 59h75M42 72h40M42 85h61M42 98h35"/><path d="M52 40v-8h78v67"/></svg>
	</div>
	<h3>Software<br>& AI.</h3>
	<p>Build websites, apps and systems for the things I care about.</p>
	</article>
	<article class="mono-future-card">
	<div class="mono-micro">02 / CREATOR</div>
	<div class="mono-abstract"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="2"><rect x="35" y="19" width="90" height="122" rx="10"/><path d="m70 56 29 19-29 19zM48 31h63M48 129h63"/></svg>
	</div>
	<h3>Content<br>again.</h3>
	<p>Make videos because I enjoy creating, not because I have to.</p>
	</article>
	<article class="mono-future-card">
	<div class="mono-micro">03 / FAMILY</div>
	<div class="mono-abstract"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 128 60 57 108 128ZM77 128l34-47 37 47M60 57v71M35 128l25-40 26 40M6 138h148"/><circle cx="116" cy="39" r="18"/></svg>
	</div>
	<h3>{translate(language, "Home")}<br>& family.</h3>
	<p>An outdoor retreat, café and hospitality business back home.</p>
	</article>
	<article class="mono-future-card">
	<div class="mono-micro">04 / FREEDOM</div>
	<div class="mono-abstract"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="2"><circle cx="80" cy="80" r="57"/><path d="M80 20v120M20 80h120M35 35l90 90M125 35l-90 90"/><circle cx="80" cy="80" r="25"/></svg>
	</div>
	<h3>My own<br>time.</h3>
	<p>Family, health, relationships, personal projects. A life I choose.</p>
	</article>
	</div>
	{/if}
<div class="mono-pad mono-micro">{translate(language, "Scroll to explore the exhibition →")}</div>
	</div>
	</section>
<section class="mono-closing mono-pad">
	<div>
	<div class="mono-eyebrow">{home ? translate(language, "07 / About & contact") : 'End of chapter 10 / Still figuring it out'}</div>
	<h2>{home ? translate(language, "Always building something.") : 'The freedom to choose what I build next.'}</h2>
	<p>{home ? translate(language, "Software, applied AI, creative media and interactive digital experiences.") : "Everything I've learned has somewhere to go."}</p>
	{#if home}<div class="portfolio-contact"><a href="https://github.com/HM3IT" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={base + '/journey/'}>{translate(language, "Personal Journey ↗")}</a></div>{/if}
	</div>
	</section>
	</div>
	<footer class="mono-footer">
	<span>{home ? 'H3IN / MONO' : 'H3IN JOURNEY / MONO 10'}</span>
	{#if home}<a href={base + '/journey/'}>{translate(language, "Explore the journey ↗")}</a>{:else}<span>A life in layers</span>{/if}
	<a href="#mono-top">{translate(language, "Back to top ↑")}</a>
	</footer>
</div>
