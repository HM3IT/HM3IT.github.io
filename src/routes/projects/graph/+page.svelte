<script lang="ts">
	import { onMount } from 'svelte';
	import type { Point2D, Point3D, PointMetadata } from 'scatter-gl';
	import { ScatterGL, Dataset } from 'scatter-gl';
	import type { ComplaintData } from '$lib/types/app';
	import { distinctColors } from '$lib/utils/constant';
	import complaintDataset from '$lib/data/complaint.json';

	const points: ComplaintData[] = complaintDataset;
	const point2D: Point2D[] = points.map((p) => [p.x, p.y]);
	const point3D: Point3D[] = points.map((p) => [p.x, p.y, p.z]);
	const pointMetadata: PointMetadata[] = points.map((p) => ({
		label: p.COMPLAINT_ID,
		summary: p.COMPLAINT_SUMMARY,
		comment: p.COMMENT_TEXT
	}));

	const clusterCounts = new Map<string, number>();
	const topicSet = new Set<string>();
	const categorySet = new Set<string>();
	for (const point of points) {
		const id = String(point.cluster);
		clusterCounts.set(id, (clusterCounts.get(id) ?? 0) + 1);
		topicSet.add(point.topic);
		categorySet.add(point.CATEGORY);
	}
	const sortedClusters = [...clusterCounts.keys()].sort(
		(a, b) => (clusterCounts.get(b) ?? 0) - (clusterCounts.get(a) ?? 0)
	);
	const topics = ['All', ...[...topicSet].sort()];
	const categories = ['All', ...[...categorySet].sort()];

	let containerElement: HTMLDivElement;
	let tooltip: HTMLDivElement;
	let scatterGL: ScatterGL | null = null;
	let dataset: Dataset | null = null;

	let is3DView = false;
	let showSidebar = false;
	let selectedClusterCount = 0;
	let selectedCategory = 'All';
	let selectedCluster = 'All';
	let precomputedColors: string[] = [];
	let mouseX = 0;
	let mouseY = 0;

	const clusterColors = new Map<string, string>();
	const categoryColors = new Map<string, string>();

	function clusterColor(key: string): string {
		if (!clusterColors.has(key)) {
			clusterColors.set(key, distinctColors[clusterColors.size % distinctColors.length]);
		}
		return clusterColors.get(key) ?? '#64748b';
	}

	function categoryColor(key: string): string {
		if (!categoryColors.has(key)) {
			categoryColors.set(key, distinctColors[categoryColors.size % distinctColors.length]);
		}
		return categoryColors.get(key) ?? '#64748b';
	}

	function updateColors() {
		const top = selectedClusterCount > 0
			? new Set(sortedClusters.slice(0, selectedClusterCount))
			: null;

		precomputedColors = points.map((point) => {
			const clusterId = String(point.cluster);
			if (selectedCluster !== 'All') {
				return point.topic === selectedCluster ? clusterColor(clusterId) : '#cbd5e1';
			}
			if (selectedCategory !== 'All') {
				return point.CATEGORY === selectedCategory ? categoryColor(point.CATEGORY) : '#cbd5e1';
			}
			if (top) {
				return top.has(clusterId) ? clusterColor(clusterId) : '#cbd5e1';
			}
			return categoryColor(point.CATEGORY);
		});
	}

	function refreshGraph() {
		if (!scatterGL || !dataset) return;
		updateColors();
		scatterGL.render(dataset);
	}

	function setView(threeDimensional: boolean) {
		if (is3DView === threeDimensional) return;
		is3DView = threeDimensional;
		dataset = new Dataset(is3DView ? point3D : point2D, pointMetadata);
		refreshGraph();
		scatterGL?.resize();
		if (tooltip) tooltip.hidden = true;
	}

	function handleClusterRange(event: Event) {
		setTopClusters(Number((event.currentTarget as HTMLInputElement).value));
	}

	function handleTopicChange(event: Event) {
		setTopic((event.currentTarget as HTMLSelectElement).value);
	}

	function handleCategoryChange(event: Event) {
		setCategory((event.currentTarget as HTMLSelectElement).value);
	}

	function setTopClusters(value: number) {
		selectedClusterCount = value;
		selectedCluster = 'All';
		selectedCategory = 'All';
		refreshGraph();
	}

	function setTopic(value: string) {
		selectedCluster = value;
		selectedCategory = 'All';
		selectedClusterCount = 0;
		refreshGraph();
	}

	function setCategory(value: string) {
		selectedCategory = value;
		selectedCluster = 'All';
		selectedClusterCount = 0;
		refreshGraph();
	}

	function resetFilters() {
		selectedClusterCount = 0;
		selectedCategory = 'All';
		selectedCluster = 'All';
		refreshGraph();
		scatterGL?.resetZoom();
	}

	function recordPointer(event: MouseEvent) {
		if (!containerElement) return;
		const bounds = containerElement.getBoundingClientRect();
		mouseX = event.clientX - bounds.left;
		mouseY = event.clientY - bounds.top;
	}

	function showTooltip(pointIndex: number | null) {
		if (!tooltip) return;
		if (typeof pointIndex !== 'number' || pointIndex < 0 || pointIndex >= points.length) {
			tooltip.hidden = true;
			return;
		}

		const point = points[pointIndex];
		// textContent keeps user-provided complaint text from becoming HTML.
		tooltip.textContent =
			`Complaint: ${point.COMPLAINT_ID}\nCategory: ${point.CATEGORY}\nTopic: ${point.topic}\n${point.COMPLAINT_SUMMARY}`;
		tooltip.style.left = `${Math.max(12, Math.min(mouseX + 14, containerElement.clientWidth - 290))}px`;
		tooltip.style.top = `${Math.max(12, Math.min(mouseY + 14, containerElement.clientHeight - 130))}px`;
		tooltip.hidden = false;
	}

	onMount(() => {
		dataset = new Dataset(point2D, pointMetadata);
		updateColors();
		scatterGL = new ScatterGL(containerElement, {
			pointColorer: (index: number) => precomputedColors[index] ?? '#64748b',
			showLabelsOnHover: false,
			onHover: showTooltip,
			onClick: showTooltip,
			rotateOnStart: false,
			styles: { axesVisible: true },
			orbitControls: { zoomSpeed: 1.75 }
		});
		scatterGL.render(dataset);

		// ScatterGL only knows the dimensions of its host when rendering.
		// This is essential when the demo is inside the journey iframe.
		const resizeObserver = new ResizeObserver(() => {
			if (containerElement.clientWidth && containerElement.clientHeight) {
				scatterGL?.resize();
			}
		});
		resizeObserver.observe(containerElement);
		const onResize = () => scatterGL?.resize();
		window.addEventListener('resize', onResize);

		return () => {
			resizeObserver.disconnect();
			window.removeEventListener('resize', onResize);
			scatterGL?.stopOrbitAnimation();
			scatterGL = null;
		};
	});
</script>

<svelte:head>
	<title>Complaint Plotter — Interactive Graph</title>
	<meta name="description" content="Explore complaint clusters in an interactive 2D or 3D graph." />
</svelte:head>

<div class="graph-shell">
	{#if showSidebar}
		<button
			class="graph-scrim"
			type="button"
			aria-label="Close graph filters"
			on:click={() => (showSidebar = false)}
		></button>
	{/if}

	<aside class={showSidebar ? 'graph-sidebar graph-sidebar--open' : 'graph-sidebar'} aria-label="Graph controls">
		<div class="graph-sidebar__header">
			<p class="graph-eyebrow">PROJECT ARCHIVE / 2025</p>
			<h1>Complaint Plotter</h1>
			<p>Explore groups of customer complaints in 2D and 3D.</p>
			<button class="graph-sidebar__close" type="button" on:click={() => (showSidebar = false)} aria-label="Close filters">✕</button>
		</div>

		<div class="graph-control">
			<span class="graph-control__label">Graph view</span>
			<div class="graph-mode-switch" role="group" aria-label="Graph dimensions">
				<button type="button" class:active={!is3DView} aria-pressed={!is3DView} on:click={() => setView(false)}>2D</button>
				<button type="button" class:active={is3DView} aria-pressed={is3DView} on:click={() => setView(true)}>3D</button>
			</div>
		</div>

		<div class="graph-control">
			<label for="clusterRange" class="graph-control__label">Top clusters to highlight</label>
			<div class="graph-range__value">{selectedClusterCount === 0 ? 'All clusters' : `Top ${selectedClusterCount}`}</div>
			<input
				id="clusterRange"
				class="graph-range"
				type="range"
				min="0"
				max={sortedClusters.length}
				step="1"
				value={selectedClusterCount}
				on:input={handleClusterRange}
			/>
		</div>

		<div class="graph-control">
			<label for="clusterSelect" class="graph-control__label">Clusters by topic</label>
			<select id="clusterSelect" value={selectedCluster} on:change={handleTopicChange}>
				{#each topics as topic}
					<option value={topic}>{topic}</option>
				{/each}
			</select>
		</div>

		<div class="graph-control">
			<label for="categorySelect" class="graph-control__label">Complaint category</label>
			<select id="categorySelect" value={selectedCategory} on:change={handleCategoryChange}>
				{#each categories as category}
					<option value={category}>{category}</option>
				{/each}
			</select>
		</div>

		<button class="graph-reset" type="button" on:click={resetFilters}>Reset filters and zoom ↺</button>
		<p class="graph-sidebar__foot">{points.length.toLocaleString()} complaints · Drag to explore · Scroll to zoom</p>
	</aside>

	<section class="graph-stage" aria-label="Complaint visualization">
		<button
			class="graph-menu"
			type="button"
			aria-label="Open graph filters"
			aria-expanded={showSidebar}
			on:click={() => (showSidebar = true)}
		>☰ <span>Filters</span></button>

		<div
			class="graph-canvas"
			bind:this={containerElement}
			on:mousemove={recordPointer}
			aria-label="Interactive visualization of complaint clusters"
		></div>
		<div class="graph-tooltip" bind:this={tooltip} hidden></div>
	</section>
</div>

<style>
	.graph-shell {
		display: flex;
		width: 100%;
		height: 100vh;
		height: 100dvh;
		min-height: 420px;
		overflow: hidden;
		background: #081223;
		color: #e8f3ff;
		font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	}

	.graph-sidebar {
		position: relative;
		z-index: 3;
		display: flex;
		flex: 0 0 270px;
		flex-direction: column;
		gap: 1.65rem;
		box-sizing: border-box;
		width: 270px;
		min-width: 0;
		height: 100%;
		padding: 1.65rem 1.35rem;
		overflow-y: auto;
		background: linear-gradient(180deg, #101e32, #081222);
		border-right: 1px solid rgba(149, 205, 244, 0.2);
	}

	.graph-sidebar__header {
		position: relative;
		padding-bottom: 1.3rem;
		border-bottom: 1px solid rgba(153, 207, 247, 0.14);
	}

	.graph-eyebrow {
		margin: 0 0 1rem;
		color: #8fdcff;
		font-size: 0.63rem;
		letter-spacing: 0.15em;
		font-weight: 700;
	}

	.graph-sidebar h1 {
		font-family: "Iowan Old Style", "Baskerville", Georgia, serif;
		font-size: 2.2rem;
		letter-spacing: -0.045em;
		line-height: 1.05;
		font-weight: 400;
		margin: 0;
	}

	.graph-sidebar__header > p:last-of-type {
		color: #9db1c5;
		font-size: 0.82rem;
		line-height: 1.65;
		margin: 1rem 0 0;
	}

	.graph-control {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.graph-control__label {
		color: #b8d3e6;
		font-size: 0.76rem;
		font-weight: 650;
	}

	.graph-mode-switch {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.4rem;
	}

	.graph-mode-switch button,
	.graph-reset {
		cursor: pointer;
		padding: 0.75rem 0.8rem;
		background: rgba(18, 43, 68, 0.9);
		color: #b9ccdc;
		border: 1px solid rgba(145, 215, 255, 0.2);
		font: inherit;
		font-size: 0.8rem;
	}

	.graph-mode-switch button.active {
		background: rgba(95, 184, 240, 0.18);
		color: #f1faff;
		border-color: rgba(145, 215, 255, 0.55);
	}

	.graph-mode-switch button:hover,
	.graph-reset:hover {
		background: rgba(95, 184, 240, 0.15);
	}

	.graph-range__value {
		font-size: 0.78rem;
		color: #8fdcff;
	}

	.graph-range {
		width: 100%;
		accent-color: #8fdcff;
		cursor: pointer;
	}

	.graph-control select {
		box-sizing: border-box;
		width: 100%;
		padding: 0.75rem 2rem 0.75rem 0.8rem;
		border: 1px solid rgba(145, 215, 255, 0.23);
		border-radius: 3px;
		background: #15273e;
		color: #e8f3ff;
		font: inherit;
		font-size: 0.83rem;
	}

	.graph-reset {
		margin-top: 0.15rem;
		border-radius: 3px;
		color: #d5eaff;
	}

	.graph-sidebar__foot {
		color: #8097ac;
		font-size: 0.72rem;
		line-height: 1.7;
		margin: auto 0 0;
	}

	.graph-stage {
		position: relative;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		height: 100%;
		overflow: hidden;
		background: #f8fafc;
	}

	.graph-canvas {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 0;
		min-width: 0;
	}

	.graph-tooltip {
		position: absolute;
		z-index: 5;
		pointer-events: none;
		max-width: min(270px, 75%);
		padding: 0.8rem 0.95rem;
		white-space: pre-line;
		color: white;
		background: rgba(7, 17, 33, 0.93);
		border-radius: 4px;
		font-size: 0.74rem;
		line-height: 1.5;
		box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
	}

	.graph-tooltip[hidden] {
		display: none;
	}

	.graph-menu,
	.graph-sidebar__close,
	.graph-scrim {
		display: none;
	}

	@media (max-width: 700px) {
		.graph-sidebar {
			position: absolute;
			top: 0;
			left: 0;
			bottom: 0;
			width: min(83vw, 295px);
			height: 100%;
			flex-basis: auto;
			transform: translateX(-105%);
			transition: transform 180ms ease;
			box-shadow: 20px 0 60px rgba(0, 0, 0, 0.12);
			z-index: 10;
		}

		.graph-sidebar.graph-sidebar--open {
			transform: translateX(0);
		}

		.graph-sidebar__close {
			display: block;
			position: absolute;
			top: -0.3rem;
			right: -0.25rem;
			background: transparent;
			border: 0;
			color: #eaf6ff;
			font-size: 1.25rem;
			cursor: pointer;
			padding: 0.4rem;
		}

		.graph-menu {
			position: absolute;
			top: 1rem;
			left: 1rem;
			z-index: 7;
			display: flex;
			align-items: center;
			gap: 0.6rem;
			padding: 0.75rem 1rem;
			color: #eaf6ff;
			background: rgba(13, 30, 51, 0.91);
			border: 1px solid rgba(145, 215, 255, 0.45);
			border-radius: 3px;
			font: inherit;
			font-size: 0.8rem;
			cursor: pointer;
		}

		.graph-scrim {
			display: block;
			position: absolute;
			inset: 0;
			z-index: 8;
			width: 100%;
			height: 100%;
			border: 0;
			background: rgba(3, 12, 23, 0.53);
			cursor: pointer;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.graph-sidebar {
			transition: none;
		}
	}
</style>
