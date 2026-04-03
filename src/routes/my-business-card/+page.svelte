<script lang="ts">
	import type { PageData } from './$types';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';

	// Componentized business card sections
	import BusinessCardHeader from '$lib/components/business-card/BusinessCardHeader.svelte';
	import IdentityPanel from '$lib/components/business-card/IdentityPanel.svelte';
	import DetailsPanel from '$lib/components/business-card/DetailsPanel.svelte';
	import FloatingActionBar from '$lib/components/business-card/FloatingActionBar.svelte';

	// Svelte 5 runes for reactive data
	let { data }: { data: PageData } = $props();

	// Use $derived for reactive access to nested data
	const profile = $derived(data.profile);
	const seo = $derived(data.seo);

	// Print handler
	function handlePrint() {
		window.print();
	}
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
			"worksFor": {
				"@type": "Organization",
				"name": "${profile.company}"
			},
			"address": {
				"@type": "PostalAddress",
				"addressLocality": "${profile.contact.location}"
			},
			"email": "${profile.contact.email}",
			"telephone": "${profile.contact.phoneRaw}",
			"url": "${profile.contact.websiteUrl}",
			"image": "${profile.profileImage}"
		}
	</script>`}

	<!-- Canonical URL -->
	<link rel="canonical" href={seo.canonicalUrl} />

	<!-- Material Symbols for Icons -->
	<link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
		rel="stylesheet"
	/>
</svelte:head>

<BusinessCardHeader company={profile.company} avatarImage={profile.avatarImage} />

<!-- Main Content Area -->
<main class="flex flex-col items-center justify-center p-4 md:p-8 lg:p-12" id="business-card-content">
	<!-- Mobile Language switcher -->
	<div class="no-print mb-6 sm:hidden">
		<LanguageSwitcher />
	</div>

	<!-- Business Card Container -->
	<article
		class="business-card page-break print-shadow-none print-border relative flex min-h-[500px] w-full max-w-[960px] flex-col overflow-hidden md:flex-row"
		itemscope
		itemtype="https://schema.org/Person"
	>
		<IdentityPanel {profile} />
		<DetailsPanel {profile} />
	</article>
</main>

<FloatingActionBar {handlePrint} />
