<script lang="ts">
	import { portfolioLanguage, translate } from '$lib/i18n/portfolio';
	import JourneyChapterTechnicalLead from '$lib/components/JourneyChapterTechnicalLead.svelte';
</script>

<svelte:head>
	<title>Hein Min Min Maw — {translate($portfolioLanguage, 'Beyond my own code.')}</title>
	<meta name="description" content={translate($portfolioLanguage, "Developer, creator, technical lead. A personal portfolio and a life in layers.")} />
	<meta name="theme-color" content="#e8e8e5" />
</svelte:head>

<JourneyChapterTechnicalLead home={true} />
