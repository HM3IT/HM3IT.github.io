<script lang="ts">
	import { fade } from 'svelte/transition';
	import { viewportVideo } from '$lib/actions/viewportVideo';
</script>

<div class="chapter chapter--moving" in:fade={{ duration: 320 }}>
	<header class="chapter-intro moving-intro">
		<p class="chapter-kicker">CHAPTER 06 · LATE 2023 — 2024</p>
		<h3>I came home.<br />Then I had to leave again.</h3>
		<p>
			From the outside, a lot was moving forward: graduating, working, moving countries, finishing university.
			But on the inside, 2024 didn't feel like a year of growth.
		</p>
	</header>

	<section class="moving-section moving-graduation">
		<div class="moving-heading">
			<p class="story-label">OCTOBER 2023 · THE DIPLOMA</p>
			<h4>Something finally finished.</h4>
			<div class="moving-prose">
				<p>
					I completed my Higher National Diploma in Computing (Software Engineering), then had the graduation ceremony with my friends.
					I was already working by then, so university and work were happening at the same time.
				</p>
				<p>
					It was a real achievement. But getting a certificate didn't mean I suddenly had the rest of my life figured out.
				</p>
			</div>
		</div>
		<figure class="story-photo moving-graduation-photo">
			<img src="/images/journey/2024/imu-diploma-graduation.jpg" alt="My classmates and me at the 2023 IMU diploma graduation ceremony" loading="lazy" />
			<figcaption>Diploma graduation, with the people I spent those university years with.</figcaption>
		</figure>
		<figure class="story-photo moving-diploma-artifact">
			<img src="/images/journey/2024/diploma-certificate.jpg" alt="My Higher National Diploma completion certificate, issued in October 2023" loading="lazy" />
			<figcaption>One chapter of university was complete. The BSc question was still open.</figcaption>
		</figure>
	</section>

	<section class="moving-section moving-home">
		<div class="moving-heading">
			<p class="story-label">LATE 2023 · TAUNGGYI</p>
			<h4>Finally, home again.</h4>
			<div class="moving-prose">
				<p>
					After all that time away for university, I went back to my hometown, Taunggyi.
					I missed the cool weather, the fresh air, and most of all the people.
				</p>
				<p>
					My grandmother had ten children — four daughters and six sons.
					So you can imagine how many cousins I have. :&gt;
				</p>
				<p>
					Her house could be full of family. It was the kind of place that felt alive just because people were there.
				</p>
			</div>
		</div>
		<figure class="story-photo moving-taunggyi-view">
			<img src="/images/journey/2024/taunggyi-landscape.jpg" alt="Taunggyi town and its surrounding mountains beneath a wide bank of clouds" loading="lazy" />
			<figcaption>Taunggyi. This is the weather and the view I kept missing later.</figcaption>
		</figure>
		<div class="moving-family-photos">
			<figure class="story-photo">
				<img src="/images/journey/2024/grandmother.jpg" alt="Sitting together at home with my grandmother and family" loading="lazy" />
				<figcaption>With my grandmother.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/taunggyi-cousins.jpg" alt="A large family gathering with cousins and relatives at home" loading="lazy" />
				<figcaption>Just one of the many family gatherings. :&gt;</figcaption>
			</figure>
		</div>
	</section>

	<section class="moving-section moving-haipa">
		<div class="moving-heading">
			<p class="story-label">A MEMORY FROM HOME · HAIPA</p>
			<h4>Tents, the river, and nowhere I needed to rush.</h4>
			<div class="moving-prose">
				<p>
					We also went to Haipa Waterfall. We camped overnight by the river, went fishing, and spent time together.
					Not a project. Not an assignment. Just a memory I wanted to keep.
				</p>
				<p>
					I had been away from home for so long that even ordinary time with family felt special.
				</p>
			</div>
		</div>
		<div class="moving-haipa-photos">
			<figure class="story-photo">
				<img src="/images/journey/2024/haipa-camping.jpg" alt="A yellow and gray camping tent beneath trees beside the water" loading="lazy" />
				<figcaption>Our tent by the river.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/haipa-river.jpg" alt="Clear turquoise river water flowing over a small waterfall beneath trees" loading="lazy" />
				<figcaption>The river at Haipa.</figcaption>
			</figure>
		</div>
		<figure class="story-video moving-haipa-video">
			<!-- svelte-ignore a11y-media-has-caption -->
			<video use:viewportVideo muted loop src="/images/journey/2024/haipa-river-boat.mp4" poster="/images/journey/2024/haipa-river.jpg" controls playsinline preload="none" aria-label="Riverboat video from the Haipa trip"></video>
			<figcaption>A short video from the trip. Some memories make more sense in motion.</figcaption>
		</figure>
	</section>

	<section class="moving-section moving-crossroads">
		<div class="moving-crossroads__head">
			<p class="story-label">LATE 2023 — FEBRUARY 2024</p>
			<h4>Should I stop with the Diploma?</h4>
		</div>
		<div class="moving-crossroads__story moving-prose">
			<p>
				I had started working, and I seriously thought about stopping university instead of continuing the BSc.
				For me, another certificate didn't feel as important as gaining experience. But money was also a big reason.
			</p>
			<p>
				My twin sister wanted to continue her studies in Beijing and become a doctor. It was her dream.
				I helped her practise for the IELTS speaking test by asking her questions.
				When her result came back — 7.5 overall, including a 9 in Listening — she cried.
				Seeing her reaction, I understood how much it meant to her.
			</p>
			<p>
				Meanwhile, my mom was busy with property and business work. I knew she was under pressure, and I felt guilty that I couldn't help much while studying and working.
				As the oldest sibling and only son, I kept thinking about whether I should be doing more.
			</p>
			<p>
				Then, around February, my father called and told me to continue my BSc and not worry about the money.
				My mom wanted me to continue too.
				So I did.
			</p>
		</div>
		<p class="moving-crossroads__line">I kept studying. I wasn't completely sure it was the right choice yet.</p>
	</section>

	<section class="moving-section moving-departure">
		<div class="moving-heading">
			<p class="story-label">MAY 2, 2024 · LEAVING MYANMAR</p>
			<h4>Back home.<br />Not for very long.</h4>
			<div class="moving-prose">
				<p>
					The situation in Myanmar kept getting more frightening, especially for young men facing the risk of being taken into military service.
					My mom wanted me somewhere safer.
				</p>
				<p>
					With help from my work connections, I was able to move to Bangkok on May 2.
					My mom and my older cousin — more like a big sister to us — came with me to make sure I arrived safely.
				</p>
				<p>
					I had finally returned to Taunggyi. And now I was leaving again.
				</p>
			</div>
		</div>
		<div class="moving-farewell">
			<figure class="story-photo">
				<img src="/images/journey/2024/imu-fri-last-trip.jpg" alt="Walking through a Yangon street with university friends" loading="lazy" />
				<figcaption>One of the memories with university friends before everything changed again.</figcaption>
			</figure>
			<figure class="story-video">
				<!-- svelte-ignore a11y-media-has-caption -->
				<video use:viewportVideo muted loop src="/images/journey/2024/imu-fri-last-trip.mp4" poster="/images/journey/2024/imu-fri-last-trip.jpg" controls playsinline preload="none" aria-label="Video memory with university friends"></video>
				<figcaption>A short video from that university-friends period.</figcaption>
			</figure>
		</div>
		<div class="moving-flight-pair">
			<figure class="story-video">
				<!-- svelte-ignore a11y-media-has-caption -->
				<video use:viewportVideo muted loop src="/images/journey/2024/leaving-myanmar-airport-seat.mp4" controls playsinline preload="none" aria-label="Video filmed from an airplane seat while leaving Myanmar"></video>
				<figcaption>The journey out of Myanmar.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/bangkok-arrival.jpg" alt="Suvarnabhumi Airport road sign photographed upon arriving in Bangkok on May 2, 2024" loading="lazy" />
				<figcaption>Bangkok, May 2, 2024. A new place to live.</figcaption>
			</figure>
		</div>
	</section>

	<section class="moving-section moving-room">
		<div class="moving-heading">
			<p class="story-label">BANGKOK · HOSTEL LIFE, SEASON TWO</p>
			<h4>I thought I'd graduated from sharing a room. :&gt;</h4>
			<div class="moving-prose">
				<p>
					I stayed with new friends I met through work. We shared a room, and it reminded me of my VEC hostel days back in Grades 8–10.
				</p>
				<p>
					My roommates were night bats. I was an early owl. Worse, I'm a light sleeper.
					A door opening somewhere could wake me up. Sudden noise? Awake again.
				</p>
				<p>
					At least this wasn't the old hostel. I could use my phone and buy things freely.
					So I bought a sleep mask with built-in speakers and played rain sounds or brown noise from YouTube.
				</p>
				<p class="moving-aside">Hostel life 2.0. Now with a soundtrack. :&gt;</p>
			</div>
		</div>
		<figure class="story-video moving-shared-room">
			<!-- svelte-ignore a11y-media-has-caption -->
			<video use:viewportVideo muted loop src="/images/journey/2024/bangkok-shared-room.mp4" controls playsinline preload="none" aria-label="Video of the shared room in Bangkok"></video>
			<figcaption>The room-sharing chapter. Sleep was a different challenge here.</figcaption>
		</figure>
	</section>

	<section class="moving-section moving-city">
		<div class="moving-heading">
			<p class="story-label">LEARNING A NEW CITY</p>
			<h4>Bangkok was easier to live in. Not easier to call home.</h4>
			<div class="moving-prose">
				<p>
					I'd visited Bangkok once before during the VEC trip, but visiting and actually living somewhere are different things.
					At first, communication wasn't always easy. I had assumed basic English would get me further than it did.
				</p>
				<p>
					But with maps, translation apps, the BTS, and the MRT, travelling around became much easier.
					I liked that I could move around without the same fear of curfews or military trouble I had felt in Myanmar.
				</p>
				<p>
					And I made new friends through work.
					Still, Bangkok was hot. Taunggyi had cool weather, fresh air, and my family.
					I missed that.
				</p>
			</div>
		</div>
		<div class="moving-city-gallery">
			<figure class="story-photo">
				<img src="/images/journey/2024/bangkok-city.jpg" alt="A busy Bangkok street with traffic and elevated transport tracks under a cloudy sky" loading="lazy" />
				<figcaption>Learning to move around Bangkok.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/hexcode-new-friends.jpg" alt="A group photo with new friends and colleagues in Bangkok" loading="lazy" />
				<figcaption>Some of the people who made the new city less unfamiliar.</figcaption>
			</figure>
		</div>
	</section>

	<section class="moving-section moving-work">
		<div class="moving-heading">
			<p class="story-label">2024 · UNI IN THE MORNING, WORK AFTER</p>
			<h4>Two lives. One laptop. Too many tabs.</h4>
			<div class="moving-prose">
				<p>
					I was working as a junior full-stack developer while finishing my BSc online.
					One of my early work projects was Fedfunl, a portal for U.S. federal contracting information.
					The more technical story of that project deserves its own chapter later.
				</p>
				<p>
					My usual routine was university from morning to midday, then work from afternoon into the evening.
					My boss knew I was studying, but sometimes I think he forgot and assigned something while I was in class. 🤣
				</p>
				<p>
					So I'd keep switching between lessons, assignments, and work tasks.
					Like a student secretly switching tabs to play games.
					Except the game was my actual job. :&gt;
				</p>
			</div>
		</div>
		<div class="moving-work-photos">
			<figure class="story-photo">
				<img src="/images/journey/2024/my-office-desk.jpg" alt="My coding workstation in Bangkok with a monitor, laptop, and mechanical keyboard" loading="lazy" />
				<figcaption>At my desk, doing developer things while still being a student.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/my-office-flow.jpg" alt="An office room with desks and laptops laid out near a bright window" loading="lazy" />
				<figcaption>One of the working spaces from this period.</figcaption>
			</figure>
		</div>
	</section>

	<section class="moving-section moving-hanoi">
		<div class="moving-heading">
			<p class="story-label">SEPTEMBER 2024 · HANOI, VIETNAM</p>
			<h4>A three-day trip I definitely didn't plan like this.</h4>
			<div class="moving-prose">
				<p>
					I was trying to sort out an education visa to stay in Thailand, but my permitted-stay timing meant the plan wasn't working.
					So I ended up travelling alone to Hanoi for three days.
				</p>
				<p>
					And naturally, I picked the same period that Super Typhoon Yagi hit northern Vietnam.
					My flight was delayed, and I ended up sleeping at the airport.
				</p>
				<p class="moving-aside">Excellent trip planning. :&gt;</p>
				<p>
					Even after the storm, Hanoi felt bustling to me — people, motorbikes, streets full of life.
					I still went out and explored the city.
				</p>
			</div>
		</div>
		<figure class="story-video moving-hanoi-arrival">
			<!-- svelte-ignore a11y-media-has-caption -->
			<video use:viewportVideo muted loop src="/images/journey/2024/vietnam-arrival.mp4" controls playsinline preload="none" aria-label="View from the airplane window arriving in Vietnam"></video>
			<figcaption>Arriving in Vietnam. The timing was… memorable.</figcaption>
		</figure>
		<div class="moving-hanoi-streets">
			<figure class="story-photo">
				<img src="/images/journey/2024/hanoi-city.jpg" alt="A wet but lively Hanoi intersection with motorbikes, pedestrians, and shops" loading="lazy" />
				<figcaption>Hanoi was still moving, even with the storm's aftermath.</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/hanoi-steet-night.jpg" alt="Busy Hanoi street at night with illuminated shops and the Vietnamese flag" loading="lazy" />
				<figcaption>The city at night.</figcaption>
			</figure>
		</div>
		<div class="moving-hanoi-portraits">
			<figure class="story-photo">
				<img src="/images/journey/2024/vietnam-solo-trip-01.jpg" alt="My selfie in a traditional conical hat on a busy lantern-lined street in Hanoi" loading="lazy" />
				<figcaption>I still made time to explore. :&gt;</figcaption>
			</figure>
			<figure class="story-photo">
				<img src="/images/journey/2024/vietnam-solo-trip-02.jpg" alt="My selfie in front of a red wall with a large yellow star in Hanoi" loading="lazy" />
				<figcaption>Solo traveller, accidentally.</figcaption>
			</figure>
		</div>
		<div class="moving-hanoi-return moving-prose">
			<p>
				Coming back to Bangkok made me nervous too.
				As a Myanmar passport holder, I wasn't sure how smoothly re-entry would go, especially with the way I'd arranged the trip.
			</p>
			<p>
				But I made it back without problems.
			</p>
			<p class="moving-hanoi-last">Three days. One typhoon. One airport sleepover. Back to Bangkok. :&gt;</p>
		</div>
	</section>

	<section class="moving-section moving-ending">
		<p class="story-label">LATE 2024 · WHAT PROGRESS FELT LIKE</p>
		<h4>Moving, but not growing.</h4>
		<div class="moving-prose">
			<p>
				I finished my BSc coursework in October 2024, even though the certificate came later.
				I was working. I had moved to another country. I had learned to get around a new city.
				On paper, all of that looked like progress.
			</p>
			<p>
				But personally, I didn't feel proud of how I handled everything.
				Stress sometimes turned into anger, and I didn't always treat the people close to me as well as I should have.
				Those moments stayed with me.
			</p>
			<p>
				Bangkok was safer, and I was grateful for that.
				But I still missed home. I was doing things, finishing things, moving places — and still figuring out how to grow as a person.
			</p>
		</div>
	</section>

	<footer class="chapter-outro">
		<p>A lot had changed around me. I still had work to do on myself.</p>
		<span>END OF CHAPTER</span>
	</footer>
</div>
