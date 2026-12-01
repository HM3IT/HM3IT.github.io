<script lang="ts">
	import { fade } from 'svelte/transition';

	const base = '/images/journey/2025';
	let showInteractiveGraph = false;
</script>

<div class="chapter chapter--build" in:fade={{ duration: 320 }}>
	<header class="chapter-intro build-intro">
		<p class="chapter-kicker">CHAPTER 07 · 2024–2025</p>
		<h3>Build.<br />Fail.<br />Repeat.</h3>
		<p>
			Some projects launched. Some got cancelled. Some looked cool but never found a clear purpose.
			And I kept building anyway. :&gt;
		</p>
	</header>

	<section class="build-section build-fundamentals">
		<div class="build-heading">
			<p class="story-label">THE WAY I LEARNED</p>
			<h4>Frameworks? Let me understand JavaScript first.</h4>
			<div class="build-prose">
				<p>
					For a long time I had this mindset: learn the fundamentals properly before touching a framework.
					Why jump straight into Laravel if you don't even understand PHP?
				</p>
				<p>
					So a lot of my university projects were built with plain HTML, CSS, and vanilla JavaScript.
					No Bootstrap. No Tailwind. Just me and whatever JavaScript decided to do that day. :&gt;
				</p>
				<p>
					I went deep into prototypes, inheritance, and the strange little details of the language.
					I read books like <em>You Don't Know JS</em> as PDFs online. I really liked JavaScript.
				</p>
				<p>
					I even intentionally avoided Python.
					Funny how that worked out: Python eventually became the language I use the most.
				</p>
			</div>
		</div>
		<figure class="story-photo build-book">
			<img src={`${base}/you-dont-know-js.jpg`} alt="Cover of the You Don't Know JS: Async and Performance book, which I read as a PDF" loading="lazy" />
			<figcaption>One of the books from my online PDF reading days. Yes, I read about JavaScript for fun. :&gt;</figcaption>
		</figure>
	</section>

	<section class="build-section build-university">
		<div class="build-heading">
			<p class="story-label">MY UNIVERSITY PROJECT ARCHIVE · 2023–2024</p>
			<h4>Build it yourself. Spend as little as possible.</h4>
			<div class="build-prose">
				<p>
					University gave me plenty of excuses to build things. A café ordering system, online shops for computer accessories
					and keyboards, and an AI-assisted résumé builder.
				</p>
				<p>
					The café idea came partly from my mom thinking about opening a café bar. The résumé builder used free Cohere API tokens
					and free PythonAnywhere hosting.
				</p>
				<p class="build-punch">Budget: preferably zero. 👍</p>
			</div>
		</div>
		<div class="build-project-gallery">
			<figure class="story-photo build-gallery-item">
				<img src={`${base}/cafe-ordering-system.png`} alt="The SMART Café and Bakery Bar ordering app with its food catalog and order controls" loading="lazy" />
				<figcaption>Café ordering system — a university build inspired by a real family business idea.</figcaption>
				<a href="https://github.com/HM3IT/ordering_system" target="_blank" rel="noreferrer">View the repo ↗</a>
			</figure>
			<figure class="story-photo build-gallery-item">
				<img src={`${base}/tech-hive-ecommerce.png`} alt="Screenshot of my Tech Hive computer-accessories e-commerce project from the old portfolio" loading="lazy" />
				<figcaption>Tech Hive — trying my hand at an e-commerce application.</figcaption>
				<a href="https://github.com/HM3IT/tech-hive-backend" target="_blank" rel="noreferrer">View the repo ↗</a>
			</figure>
			<figure class="story-photo build-gallery-item">
				<img src={`${base}/keyboard-ecommerce.png`} alt="Screenshot of a mechanical keyboard e-commerce website from my old portfolio" loading="lazy" />
				<figcaption>Keyboard e-commerce. Of course I made a project about keyboards too. :&gt;</figcaption>
				<a href="https://github.com/HM3IT/Keyboard-E-commerce-website" target="_blank" rel="noreferrer">View the repo ↗</a>
			</figure>
			<div class="build-gallery-item build-gallery-text">
				<span class="story-label">ALSO IN THE ARCHIVE</span>
				<h5>Online résumé builder</h5>
				<p>
					A résumé-making app with AI assistance, built using free tokens and hosted for free.
					A very satisfying price tag.
				</p>
				<a href="https://github.com/HM3IT/online-resume-builder" target="_blank" rel="noreferrer">View the repo ↗</a>
			</div>
		</div>
	</section>

	<section class="build-section build-fedfunl">
		<div class="build-heading">
			<p class="story-label">2024 · FEDFUNL</p>
			<h4>My first serious crawler. My first serious disappearing act.</h4>
			<div class="build-prose">
				<p>
					One of my early projects at work was Fedfunl, a platform for U.S. federal-contract awards, protests, and related news.
					I built a crawler from scratch to collect information from government sources and different agencies.
				</p>
				<p>
					This is where I started learning much more about crawlers, AWS S3, DynamoDB, and Typesense for fast searching.
					There was a lot more happening behind the screen than I'd understood before.
				</p>
				<p>
					We even launched the website. Then the project was stopped, and I wasn't given a clear reason.
					All that work, and suddenly we weren't working on it anymore.
				</p>
				<p>
					But the crawler knowledge and the systems I learned didn't disappear with the project.
				</p>
			</div>
		</div>
		<figure class="story-photo build-fedfunl-shot">
			<img src={`${base}/fedfunl-portal.png`} alt="Fedfunl website screenshot showing U.S. federal contracting awards and a searchable listing interface" loading="lazy" />
			<figcaption>Fedfunl, as it appeared in the original project portfolio. A real site that didn't get to stick around.</figcaption>
		</figure>
	</section>

	<section class="build-section build-gundam">
		<div class="build-heading">
			<p class="story-label">BANGKOK · AFTER HOURS</p>
			<h4>By day, developers.<br />By night, plastic-robot engineers. :&gt;</h4>
			<div class="build-prose">
				<p>
					After moving to Bangkok, a friend introduced me to collecting and customizing Gundam model kits.
					And just like that, I picked up another hobby.
				</p>
				<p>
					We did color details, painting, and panel lining. There were three of us — me and two teammates —
					spending the day at work and then spending hours working on model kits together.
				</p>
			</div>
		</div>
		<div class="build-day-schedule" aria-label="My schedule during the Bangkok Gundam period">
			<div><span>8 AM – 12 PM</span><strong>BSc classes</strong></div>
			<div><span>1 PM – 6/7 PM</span><strong>Developer work</strong></div>
			<div><span>UNTIL 2 AM, SOMETIMES</span><strong>Gundam painting 🤣</strong></div>
		</div>
		<p class="build-night-note">
			Very responsible sleep schedule. We were painting tiny details while forgetting to check the time.
		</p>
		<div class="build-gundam-gallery">
			<figure class="story-photo">
				<img src={`${base}/gundam-painting-with-fri.jpg`} alt="A friend painting model parts on the floor with brushes and paint" loading="lazy" />
				<figcaption>One of our after-work painting sessions.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src={`${base}/gundam-painting-color-coded.jpg`} alt="A Gundam model on a cutting mat with decals, tools, and a reference picture" loading="lazy" />
				<figcaption>Painting and panel-lining the details.</figcaption>
			</figure>
			<figure class="story-photo build-gundam-tools">
				<img src={`${base}/gundam-painting-tools.jpg`} alt="Paint bottles, brushes, mixing palette, and tools used for Gundam model painting" loading="lazy" />
				<figcaption>Our very professional workshop. :&gt;</figcaption>
			</figure>
		</div>
	</section>

	<section class="build-section build-swparse">
		<div class="build-heading">
			<p class="story-label">JANUARY 2025 · SWPARSE</p>
			<h4>Now let's make every document readable.</h4>
			<div class="build-prose">
				<p>
					By January, I was working on SWParse, a document parser for PDFs, images, spreadsheets, and other files.
					The goal was to turn messy documents into useful structured formats like Markdown, HTML, and JSON.
				</p>
				<p>
					I worked across the system and customized the open-source Marker parser.
					One challenge was producing JSON page by page when the native behavior didn't fit what we needed.
					So I built our own JSON rendering approach.
				</p>
				<p>
					But AI tools were changing quickly. Eventually this project was also stopped in its original form,
					and the code went from private to public.
				</p>
				<p class="build-punch">Another project down. Another collection of things learned.</p>
			</div>
		</div>
		<figure class="story-photo build-swparse-shot">
			<img src={`${base}/swparse-dashboard.png`} alt="SWParse dashboard with a drag-and-drop document upload area and recent extraction history" loading="lazy" />
			<figcaption>The SWParse interface from my old portfolio.</figcaption>
		</figure>
		<p class="build-project-link"><a href="https://github.com/skywarditsolutions/swparse" target="_blank" rel="noreferrer">Explore the SWParse repository ↗</a></p>
	</section>

	<section class="build-section build-complaint">
		<div class="build-heading">
			<p class="story-label">MARCH 2025 · COMPLAINT PLOTTER</p>
			<h4>I became a scientist. 😎<br />Or at least it looked like it.</h4>
			<div class="build-prose">
				<p>
					Then came Complaint Plotter, where I had the honor of building both the frontend <em>and</em> the backend myself.
					The idea was to take customer feedback and turn it into an interactive map of similar complaints.
				</p>
				<p>
					I used a text-embedding model to convert complaints into numbers, reduced them to 3D coordinates,
					grouped similar ones, and stored the results in Typesense so the frontend could explore them.
				</p>
				<p>
					There were colored clusters. You could move around the graph in 2D or 3D.
					Looking at it, I felt like a scientist.
				</p>
				<p class="build-punch">Did I fully understand the business value of that beautiful graph? ...Different question. :&gt;</p>
				<p>
					I could build the system, but the original goal wasn't strong enough to keep it going.
					That taught me a different kind of problem: impressive software is not automatically useful software.
				</p>
			</div>
		</div>
		<div class="build-pipeline" aria-label="Complaint Plotter processing steps">
			<div><span>01</span><strong>Complaint CSV</strong></div>
			<span class="build-pipeline__arrow" aria-hidden="true">→</span>
			<div><span>02</span><strong>Text embeddings</strong></div>
			<span class="build-pipeline__arrow" aria-hidden="true">→</span>
			<div><span>03</span><strong>3D + clusters</strong></div>
			<span class="build-pipeline__arrow" aria-hidden="true">→</span>
			<div><span>04</span><strong>Typesense + graph</strong></div>
		</div>
		<div class="build-demo">
			<div>
				<p class="story-label">THE GRAPH STILL EXISTS</p>
				<p>
					This is the real, interactive Complaint Plotter demo from my old portfolio.
					Try changing the filters, switching between 2D and 3D, or rotating the clusters yourself.
				</p>
			</div>
			<div class="build-demo__actions">
				<button
					class="build-demo__toggle"
					type="button"
					aria-expanded={showInteractiveGraph}
					aria-controls="build-interactive-graph"
					on:click={() => (showInteractiveGraph = !showInteractiveGraph)}
				>
					{showInteractiveGraph ? 'Hide interactive graph ↑' : 'Load interactive graph ↘'}
				</button>
				<a href="/projects/graph" target="_blank" rel="noopener noreferrer">Open full-screen ↗</a>
			</div>
		</div>
		{#if showInteractiveGraph}
			<div class="build-graph-embed" id="build-interactive-graph">
				<iframe
					src="/projects/graph"
					title="Interactive Complaint Plotter — explore 2D and 3D complaint clusters"
					loading="lazy"
				></iframe>
				<p>Live graph from my original portfolio. Close it when you're done to save resources.</p>
			</div>
		{/if}
	</section>

	<section class="build-section build-closing">
		<p class="story-label">THE PATTERN</p>
		<h4>Build. Fail. Repeat.</h4>
		<div class="build-prose">
			<p>
				Fedfunl got stopped. SWParse changed course. Complaint Plotter never found quite the right purpose.
				And somewhere between those projects, I was still building websites for university and painting Gundam models at 2 AM.
			</p>
			<p>
				I was getting better at making software. I was also beginning to understand that finishing a project
				and making something people really need are two different things.
			</p>
			<p>
				Then, in 2025, I got curious about something completely different.
				What if I tried making videos instead?
			</p>
		</div>
	</section>

	<footer class="chapter-outro">
		<p>Some projects didn't survive. The stories and lessons did.</p>
		<span>END OF CHAPTER</span>
	</footer>
</div>
