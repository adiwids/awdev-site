<script lang="ts">
	import { getLocale, locales, type Locale } from '$lib/paraglide/runtime';
	import { page } from '$app/state';

	const currentLocale = $derived(getLocale());

	function getLocalizedUrl(targetLocale: Locale) {
		const url = new URL(page.url);
		const path = url.pathname;

		// Simple replacement for this project's structure
		// In a real project, use localizedHref or similar from Paraglide
		if (targetLocale === 'en') {
			return path.startsWith('/id') ? path.slice(3) || '/' : path;
		} else {
			return path.startsWith('/id') ? path : `/id${path === '/' ? '' : path}`;
		}
	}
</script>

<div class="flex items-center gap-2 rounded-full border border-border-light bg-card-light p-1 shadow-sm dark:border-border-dark dark:bg-card-dark">
	{#each locales as locale}
		<a
			href={getLocalizedUrl(locale)}
			class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all {currentLocale === locale ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-sidebar-light dark:text-text-dark-muted dark:hover:bg-sidebar-dark'}"
			aria-current={currentLocale === locale ? 'page' : undefined}
		>
			{locale.toUpperCase()}
		</a>
	{/each}
</div>
