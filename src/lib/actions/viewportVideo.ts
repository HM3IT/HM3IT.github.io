/**
 * Plays only the most visible journey video. Other clips remain paused.
 * Shared across chapters so opening or closing a chapter also cleans up playback.
 */
type VideoVisibility = {
	coverage: number;
	originalControls: boolean;
};

const MIN_VISIBLE = 0.38;
const videos = new Map<HTMLVideoElement, VideoVisibility>();
let observer: IntersectionObserver | null = null;
let activeVideo: HTMLVideoElement | null = null;
let reducedMotion: MediaQueryList | null = null;

function stop(video: HTMLVideoElement | null) {
	if (video && !video.paused) video.pause();
}

function updatePlayback() {
	if (typeof document === 'undefined') return;

	const motionReduced = reducedMotion?.matches ?? false;
	if (document.hidden) {
		for (const video of videos.keys()) stop(video);
		activeVideo = null;
		return;
	}

	if (motionReduced) {
		// Reduced-motion users can play clips manually with visible controls.
		for (const [video, info] of videos) {
			if (info.coverage < MIN_VISIBLE) stop(video);
		}
		activeVideo = null;
		return;
	}

	let best: HTMLVideoElement | null = null;
	let bestCoverage = MIN_VISIBLE;

	// Keep the existing video on a tie so scrolling doesn't cause flicker.
	if (activeVideo && (videos.get(activeVideo)?.coverage ?? 0) >= MIN_VISIBLE) {
		best = activeVideo;
		bestCoverage = videos.get(activeVideo)!.coverage;
	}

	for (const [video, info] of videos) {
		if (info.coverage > bestCoverage + 0.01) {
			best = video;
			bestCoverage = info.coverage;
		}
	}

	for (const video of videos.keys()) {
		if (video !== best) stop(video);
	}

	activeVideo = best;

	if (best && best.paused) {
		// Muted inline playback is supported by most browsers. A browser may
		// still decline autoplay (e.g., data saver); never surface a rejection.
		const playback = best.play();
		if (playback) void playback.catch(() => {});
	}
}

function onVisibilityChange() {
	updatePlayback();
}

function onMotionChange() {
	for (const [video, info] of videos) {
		video.controls = Boolean(reducedMotion?.matches) || info.originalControls;
	}
	updatePlayback();
}

function ensureObserver() {
	if (observer || typeof window === 'undefined') return;

	reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	reducedMotion.addEventListener('change', onMotionChange);
	document.addEventListener('visibilitychange', onVisibilityChange);

	observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				const video = entry.target as HTMLVideoElement;
				const info = videos.get(video);
				if (!info) continue;

				// Measure visible height against the smaller of the video and
				// viewport. This also works for tall portrait clips.
				const height = Math.min(entry.boundingClientRect.height, window.innerHeight);
				const visibleHeight = entry.isIntersecting ? entry.intersectionRect.height : 0;
				info.coverage = height > 0 ? visibleHeight / height : 0;
			}
			updatePlayback();
		},
		{ threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.9, 1] }
	);
}

/**
 * Svelte action: use:viewportVideo
 *
 * Playback starts once approximately 38% of the video's viewable height
 * is on screen; pauses when it leaves, when another video becomes more
 * visible, when the tab is hidden, or when the component is destroyed.
 */
export function viewportVideo(video: HTMLVideoElement) {
	if (typeof window === 'undefined') return { destroy() {} };

	const originalControls = video.controls;
	video.autoplay = false;
	video.muted = true;
	video.defaultMuted = true;
	video.loop = true;
	video.playsInline = true;
	video.preload = 'none';

	ensureObserver();
	videos.set(video, { coverage: 0, originalControls });
	video.controls = Boolean(reducedMotion?.matches) || originalControls;
	observer?.observe(video);

	return {
		destroy() {
			stop(video);
			observer?.unobserve(video);
			videos.delete(video);
			if (activeVideo === video) activeVideo = null;

			if (videos.size === 0) {
				observer?.disconnect();
				observer = null;
				document.removeEventListener('visibilitychange', onVisibilityChange);
				reducedMotion?.removeEventListener('change', onMotionChange);
				reducedMotion = null;
			} else {
				updatePlayback();
			}
		}
	};
}
