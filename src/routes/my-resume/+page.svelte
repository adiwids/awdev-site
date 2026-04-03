<script lang="ts">
	import type { PageData } from './$types';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';

	// Componentized resume sections
	import ResumeHeader from '$lib/components/resume/ResumeHeader.svelte';
	import ContactGrid from '$lib/components/resume/ContactGrid.svelte';
	import Sidebar from '$lib/components/resume/Sidebar.svelte';
	import MainContent from '$lib/components/resume/MainContent.svelte';
	import Footer from '$lib/components/resume/Footer.svelte';
	import PrintNotice from '$lib/components/resume/PrintNotice.svelte';

	// Svelte 5 runes for reactive data
	let { data }: { data: PageData } = $props();

	// Use $derived for reactive access to nested data
	const profile = $derived(data.profile);
	const seo = $derived(data.seo);
</script>

<!-- SEO Meta Tags for Static Site Generation -->
<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<meta name="keywords" content={seo.keywords} />

	<!-- Open Graph / Social Media -->
	<meta property="og:type" content="profile" />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:image" content={seo.ogImage} />
	<meta property="og:url" content={seo.canonicalUrl} />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={seo.ogImage} />

	<!-- Structured Data for SEO -->
	{@html `<script type="application/ld+json">
		{
			"@context": "https://schema.org",
			"@type": "Person",
			"name": "${profile.name}",
			"jobTitle": "${profile.title}",
			"address": {
				"@type": "PostalAddress",
				"addressLocality": "${profile.location}"
			},
			"email": "${profile.contact.email}",
			"telephone": "${profile.contact.phone}",
			"url": "${seo.canonicalUrl}"
		}
	</script>`}

	<!-- Google Fonts -->
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
	<link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
		rel="stylesheet"
	/>

	<!-- Canonical URL -->
	<link rel="canonical" href={seo.canonicalUrl} />
</svelte:head>

<main class="w-full flex-1 px-4 py-8 sm:px-6" id="resume-content">
	<!-- Language Selector & Controls (Only Screen) -->
	<div class="no-print mx-auto mb-6 flex max-w-[960px] items-center justify-center">
		<LanguageSwitcher />
	</div>

	<!-- Resume Card Surface -->
	<article
		class="resume-card mx-auto flex max-w-[960px] flex-col"
		itemscope
		itemtype="https://schema.org/Person"
	>
		<ResumeHeader {profile} />
		<ContactGrid contact={profile.contact} />

		<div class="flex flex-col md:flex-row">
			<Sidebar skills={profile.skills} education={profile.education} />
			<MainContent summary={profile.summary} experience={profile.experience} />
		</div>

		<Footer name={profile.name} />
	</article>

	<PrintNotice />
</main>
