<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';

	interface Props {
		company: string;
		avatarImage: string;
	}

	let { company, avatarImage }: Props = $props();
</script>

<header class="header-nav no-print sticky top-0 z-50 w-full" id="header-nav">
	<div class="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-3 sm:px-10">
		<div class="flex items-center gap-4">
			<div class="size-6 text-primary" aria-hidden="true">
				<svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
					<path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"></path>
				</svg>
			</div>
			<div class="flex flex-col">
				<h2 class="text-sm font-bold leading-tight tracking-tight sm:text-lg">{company}</h2>
			</div>
		</div>

		<div class="flex items-center gap-4">
			<div class="hidden sm:block">
				<LanguageSwitcher />
			</div>
			<div class="flex items-center gap-3">
				<a
					href="/my-resume"
					class="hidden h-9 items-center justify-center rounded-lg bg-primary/10 px-4 text-sm font-bold text-primary transition-colors hover:bg-primary/20 lg:flex"
					id="nav-resume-link"
				>
					{m.section_experience()}
				</a>
				<div
					class="h-9 w-9 rounded-full bg-cover bg-center shadow-sm ring-2 ring-white dark:ring-gray-800"
					style="background-image: url('{avatarImage}')"
					role="img"
					aria-label="User avatar"
				></div>
			</div>
		</div>
	</div>
</header>
