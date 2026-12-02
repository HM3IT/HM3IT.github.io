<script lang="ts">
	import { fade } from 'svelte/transition';

	const base = '/images/journey/2025';
	let showFakeMoon = false;
	let showViral = false;
</script>

<div class="chapter chapter--creator" in:fade={{ duration: 320 }}>
	<header class="chapter-intro creator-intro">
		<p class="chapter-kicker">CHAPTER 08 · 2025</p>
		<h3>The Creator<br />Detour.</h3>
		<p>
			I started making YouTube Shorts for a little extra money.
			Somehow, I ended up racing other creators at 4 AM, reading game lore like homework,
			and having one of the happiest times of my life. :&gt;
		</p>
	</header>

	<section class="creator-section creator-beginning">
		<div class="creator-heading">
			<p class="story-label">MAY 2025 · THE FIRST EXPERIMENTS</p>
			<h4>Ten views. Twenty views. Fifteen were probably mine.</h4>
			<div class="creator-prose">
				<p>
					I started making Shorts on my channel, Kuro Hein, mainly about the game
					<em>Wuthering Waves</em>: lore theories, funny moments, community news, and sometimes drama.
					I was hoping to earn a bit of extra money.
				</p>
				<p>
					My early attempts went nowhere. I'd open them with different accounts and even ask friends to watch.
					I was basically my own fan club. :&gt;
				</p>
				<p>
					Then I found Kallaway's videos about writing hooks and scripts.
					I started paying attention to what makes someone stop scrolling and actually watch.
					By June, things finally started changing.
				</p>
			</div>
		</div>
		<figure class="story-photo creator-low-views">
			<img src={base + '/youtube-early-views.png'} alt="An older YouTube Studio video-insights screenshot showing just 23 views" loading="lazy" />
			<figcaption>An older experiment from my archive with 23 views. Not exactly a viral hit. :&gt;</figcaption>
		</figure>
		<p class="creator-reference-link">
			I learned about hooks from
			<a href="https://www.youtube.com/@kallawaymarketing" target="_blank" rel="noopener noreferrer">Kallaway's YouTube channel ↗</a>.
		</p>
	</section>

	<section class="creator-section creator-process">
		<div class="creator-heading">
			<p class="story-label">THE PRODUCTION FACTORY</p>
			<h4>How to spend six hours making a 40-second video. 👍</h4>
			<div class="creator-prose">
				<p>
					I didn't just record a clip and upload it. I hunted for stories on Reddit, X, Bilibili,
					and fan communities. For lore videos, I read fan-made Notion guides, in-game books,
					and theories for hours.
				</p>
				<p>
					I also built a reusable folder of sound effects, memes, transitions, Wuwa emojis,
					backgrounds, and thumbnail materials. It kept growing as I made more Shorts.
					At least I was trying to make the process faster.
				</p>
				<p>
					I got into the habit of starting scripts with <strong>“So, Alright…”</strong>
					It felt like talking to a friend. And I wanted every video to have at least one joke.
				</p>
			</div>
		</div>

		<div class="creator-workflow" aria-label="My seven-stage YouTube Shorts production workflow">
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">01</span>
				<div>
					<h5>Find a story + collect resources</h5>
					<p>Community posts, trending topics, reactions, lore, memes, sound effects, reference clips. Research could take hours.</p>
				</div>
				<span class="creator-workflow__time">Variable</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">02</span>
				<div>
					<h5>Write the script</h5>
					<p>Make a hook, explain the story, and sneak in the jokes. “So, Alright…” :&gt;</p>
				</div>
				<span class="creator-workflow__time">20–30 min</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">03</span>
				<div>
					<h5>Generate voiceover</h5>
					<p>ElevenLabs free tier. I generated phrases separately to get the pace and emotion right.</p>
				</div>
				<span class="creator-workflow__time">Up to 45 min</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">04</span>
				<div>
					<h5>Edit the Short</h5>
					<p>I started with DaVinci Resolve, then moved to CapCut because I needed automatic captions.</p>
				</div>
				<span class="creator-workflow__time">60–90 min</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">05</span>
				<div>
					<h5>Pick a background theme</h5>
					<p>Choose the visual atmosphere from my growing asset library.</p>
				</div>
				<span class="creator-workflow__time">~10 min</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">06</span>
				<div>
					<h5>Thumbnail, title + hashtags</h5>
					<p>Make the first frame count. I used vidIQ to help with titles and hashtags.</p>
				</div>
				<span class="creator-workflow__time">~10 min</span>
			</div>
			<div class="creator-workflow__step">
				<span class="creator-workflow__number">07</span>
				<div>
					<h5>Schedule the upload</h5>
					<p>Aim for the audience's active hours: 11 AM–1 PM or 5–8 PM, Bangkok time.</p>
				</div>
				<span class="creator-workflow__time">~1 min</span>
			</div>
		</div>
		<div class="creator-workflow__footer">
			<p>Sometimes the entire process took around <strong>six hours for one Short</strong>. Research-heavy lore videos could take even longer.</p>
			<figure class="story-photo">
				<img src={base + '/youtube-template.png'} alt="My reusable creator asset folders for audio, background themes, graphics, memes, sound effects, thumbnails, and transitions" loading="lazy" />
				<figcaption>The little content factory: reusable memes, sounds, graphics, backgrounds and templates.</figcaption>
			</figure>
		</div>
	</section>

	<section class="creator-section creator-engineer">
		<div class="creator-heading">
			<p class="story-label">OLD HABITS DIE HARD</p>
			<h4>Of course I built tools for making videos.</h4>
			<div class="creator-prose">
				<p>
					Before choosing an international audience, I tried working with Myanmar-language
					transcription and local text-to-speech ideas. I experimented with my
					<em>transcript-to-text</em> project and Kokoro audio generation.
					The voice quality wasn't good enough for what I wanted.
				</p>
				<p>
					I eventually focused on a global audience and used ElevenLabs for English voiceovers —
					the free tier, naturally. :&gt;
				</p>
				<p>
					At the same time, I wrote my own agentic tools to collect community posts,
					find trending media, and download useful resources.
					The engineering part of me followed me straight into this hobby.
				</p>
			</div>
		</div>
		<div class="creator-repos">
			<a href="https://github.com/HM3IT/transcript-to-text" target="_blank" rel="noopener noreferrer">
				<span>EXPERIMENT 01</span>
				<strong>transcript-to-text</strong>
				<p>Transcription and a local Kokoro voice-generation experiment before I settled on ElevenLabs.</p>
				<span class="creator-repos__arrow">Explore repository ↗</span>
			</a>
			<a href="https://github.com/HM3IT/hm3-agentic" target="_blank" rel="noopener noreferrer">
				<span>EXPERIMENT 02</span>
				<strong>hm3-agentic</strong>
				<p>A personal toolset for Reddit media discovery, downloads, and chat-driven social uploads.</p>
				<span class="creator-repos__arrow">Explore repository ↗</span>
			</a>
		</div>
	</section>

	<section class="creator-section creator-fake-moon">
		<div class="creator-fake-moon__copy">
			<p class="story-label">THE LORE ERA · ONE OF MY FAVORITE EDITS</p>
			<h4>Wuthering Waves has a fake moon?!</h4>
			<div class="creator-prose">
				<p>
					Of everything I made, I still love my <strong>Fake Moon theory</strong> Short.
					It involved reading fan theories, community lore pages, and actual in-game books,
					then trying to turn all that into something funny and interesting.
				</p>
				<p>
					The editing was completely unhinged. In the best possible way.
					I was laughing at my own jokes while putting the video together.
				</p>
				<p class="creator-punch">The edit? Chef's kiss. 🤣</p>
				<p>
					This was the part I loved most: finding a weird idea, connecting the clues,
					writing an interesting hook, and somehow making people curious enough to watch.
				</p>
			</div>
		</div>
		<div class="creator-short-feature">
			{#if showFakeMoon}
				<iframe
					src="https://www.youtube-nocookie.com/embed/UZnUZ_0F0rE"
					title="Kuro Hein — Wuthering Waves Fake Moon theory Short"
					loading="lazy"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowfullscreen
				></iframe>
				<button type="button" class="creator-short__stop" on:click={() => (showFakeMoon = false)}>Close video ✕</button>
			{:else}
				<img src={base + '/youtube-fake-moon-thumbnail.jpg'} alt="Thumbnail of my Wuthering Waves Fake Moon theory Short" loading="lazy" />
				<button type="button" class="creator-short__play" on:click={() => (showFakeMoon = true)}>Play the Fake Moon Short <span aria-hidden="true">▶</span></button>
			{/if}
			<a href="https://youtube.com/shorts/UZnUZ_0F0rE" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
		</div>
	</section>

	<section class="creator-section creator-race">
		<div class="creator-heading">
			<p class="story-label">THE 4 AM CONTENT RACE</p>
			<h4>Finish before 11 AM. Beat everyone else.</h4>
			<div class="creator-prose">
				<p>
					There were several other creators covering the same game.
					We often found topics from the same places, so publishing first could matter a lot.
					I watched what my competitors were doing, especially creators with much bigger channels.
				</p>
				<p>
					My viewers were mostly in the US, the Philippines, and Indonesia.
					From Bangkok, 11 AM was an important upload window. Sometimes I woke up at 4 or 5 AM to finish a Short in time.
				</p>
				<p>
					And if I managed to publish at 11 AM and get ahead that day?
				</p>
				<p class="creator-punch">Even a long day at my software job couldn't ruin my mood. :&gt;</p>
				<p>
					I could work overtime and still feel happy, because I'd made something I loved
					and got it out before the competition. I really miss those mornings. 😮‍💨
				</p>
			</div>
		</div>
		<div class="creator-race-clock" aria-label="A creator's early-morning routine">
			<div><span>04:00</span><strong>Wake up + edit</strong><small>Before the regular workday</small></div>
			<div><span>10:00</span><strong>Sometimes, publish early</strong><small>Race the other channels</small></div>
			<div><span>11:00</span><strong>Target upload window</strong><small>Best feeling when I made it</small></div>
		</div>
	</section>

	<section class="creator-section creator-million">
		<div class="creator-heading">
			<p class="story-label">JULY 6, 2025 · THE FIRST MILLION</p>
			<h4>I knew this one was going to take off.</h4>
			<div class="creator-prose">
				<p>
					One morning I found a topic that felt like it could go viral.
					I got up around 4 AM, edited the video, and uploaded it around 10 AM,
					earlier than my competitors.
				</p>
				<p>
					This time, the feeling was right. It crossed a million views in days.
					That was one of the happiest moments of my creator days.
				</p>
				<p>
					Other creators covered the same story too, and the race didn't last forever.
					But for that moment, my much smaller channel had held its own.
				</p>
			</div>
		</div>
		<div class="creator-million__stats">
			<div><span>FIRST WEEK</span><strong>1M+</strong><small>views on one Short</small></div>
			<div><span>LATER TOTAL</span><strong>2.3M</strong><small>views on that Short</small></div>
		</div>
		<figure class="story-photo creator-million__analytics">
			<img src={base + '/youtube-viral-short.png'} alt="YouTube Studio analytics showing the viral Short reaching 1,010,568 views by July 12, 2025 and 2.3 million views overall" loading="lazy" />
			<figcaption>The saved analytics. By July 12, it had passed a million — six days after publication.</figcaption>
		</figure>
		<div class="creator-viral-video">
			<div class="creator-viral-video__description">
				<p class="story-label">THE SHORT THAT DID IT</p>
				<h5>The most hardcore VA.</h5>
				<p>Sometimes the story, the timing, and the edit all come together.</p>
				<a href="https://youtube.com/shorts/QZGzkR1dw7s" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
			</div>
			<div class="creator-short-feature creator-short-feature--secondary">
				{#if showViral}
					<iframe
						src="https://www.youtube-nocookie.com/embed/QZGzkR1dw7s"
						title="Kuro Hein — The Most Hardcore VA viral Short"
						loading="lazy"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						allowfullscreen
					></iframe>
					<button type="button" class="creator-short__stop" on:click={() => (showViral = false)}>Close video ✕</button>
				{:else}
					<img src={base + '/youtube-viral-short-thumbnail.jpg'} alt="Thumbnail for the viral Wuthering Waves Short about a voice actor" loading="lazy" />
					<button type="button" class="creator-short__play" on:click={() => (showViral = true)}>Play the viral Short <span aria-hidden="true">▶</span></button>
				{/if}
			</div>
		</div>
	</section>

	<section class="creator-section creator-real">
		<div class="creator-heading">
			<p class="story-label">WHEN THE CHANNEL BECAME REAL</p>
			<h4>Wait. YouTube is actually paying me?</h4>
			<div class="creator-prose">
				<p>
					I still remember receiving my first physical letter from Google.
					For someone who had started by watching his own videos on extra accounts,
					that was a ridiculous moment.
				</p>
				<p>
					Getting paid was its own adventure. I struggled to submit the banking and SWIFT details.
					Even asking customer service at the bank turned into a back-and-forth conversation.
				</p>
				<p>
					Eventually it worked. My first payout covered about four months and was
					<strong>over US$2,000</strong>, received in Thai baht.
					Not exactly effortless side income, but I was proud of it.
				</p>
			</div>
		</div>
		<div class="creator-lifetime">
			<div class="creator-lifetime__figure">
				<span>LIFETIME CHANNEL VIEWS</span>
				<strong>52.3M</strong>
				<small>Mostly Shorts · archived November 2026</small>
			</div>
			<figure class="story-photo">
				<img src={base + '/youtube-million-analysis.png'} alt="YouTube Studio lifetime channel analytics showing 52.3 million total views and 14,789 subscribers in November 2026" loading="lazy" />
				<figcaption>Kuro Hein's lifetime analytics, saved in late November 2026. Most of the views came from Shorts.</figcaption>
			</figure>
		</div>
		<figure class="story-photo creator-google-letter">
			<img src={base + '/youtube-google-letter.jpg'} alt="The first physical Google letter I received for my YouTube channel, with the street address obscured" loading="lazy" />
			<figcaption>My first physical letter from Google. Suddenly the channel felt real. :&gt;</figcaption>
		</figure>
	</section>

	<section class="creator-section creator-ending">
		<p class="story-label">THE PART I MISS</p>
		<h4>I was tired on paper.<br />Not when I was creating.</h4>
		<div class="creator-prose">
			<p>
				It wasn't an easy hobby to keep alive. I was always afraid I'd run out of ideas,
				miss an upload window, or lose a story to one of the other creators.
				And I still had a full-time software job.
			</p>
			<p>
				But I remember waking up before sunrise, laughing at my own edits,
				researching absurd lore theories, and feeling completely happy when a Short did well.
				Even now, I miss those days.
			</p>
			<p>
				Eventually, my work demanded more of me, and I couldn't keep going at the same pace.
				That decision deserves its own chapter.
			</p>
			<p class="creator-ending__aside">Maybe Kuro Hein isn't finished yet. :&gt;</p>
		</div>
		<a class="creator-channel-link" href="https://www.youtube.com/@kurohein" target="_blank" rel="noopener noreferrer">
			Still curious? Visit Kuro Hein on YouTube ↗
		</a>
		<p class="creator-ending__invite">If you're into lore, videos, or collaboration, I'd be happy to talk.</p>
	</section>

	<footer class="chapter-outro">
		<p>For a while, I found something I loved enough to wake up at 4 AM for.</p>
		<span>END OF CHAPTER</span>
	</footer>
</div>
