<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		contact: {
			email: string;
			phone: string;
			portfolioUrl: string;
			githubUrl: string;
		};
	}

	let { contact }: Props = $props();
</script>

<nav
	class="grid grid-cols-1 divide-y border-b border-border-light sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:divide-border-dark dark:border-border-dark"
	aria-label="Contact information"
>
	<a
		href="mailto:{contact.email}"
		class="contact-link group"
		itemprop="email"
		id="contact-email"
	>
		<div class="icon">
			<span class="material-symbols-outlined" aria-hidden="true">mail</span>
		</div>
		<div class="flex flex-col overflow-hidden">
			<span
				class="text-xs font-medium tracking-wide text-text-muted uppercase dark:text-text-dark-muted"
				>{m.contact_email()}</span
			>
			<span class="truncate text-sm font-semibold text-text-heading dark:text-text-dark-heading"
				>{contact.email}</span
			>
		</div>
	</a>

	<a
		href="tel:{contact.phone.replace(/[^+\d]/g, '')}"
		class="contact-link group"
		itemprop="telephone"
		id="contact-phone"
	>
		<div class="icon">
			<span class="material-symbols-outlined" aria-hidden="true">call</span>
		</div>
		<div class="flex flex-col overflow-hidden">
			<span
				class="text-xs font-medium tracking-wide text-text-muted uppercase dark:text-text-dark-muted"
				>{m.contact_phone()}</span
			>
			<span class="truncate text-sm font-semibold text-text-heading dark:text-text-dark-heading"
				>{contact.phone}</span
			>
		</div>
	</a>

	<a
		href="https://{contact.portfolioUrl}"
		class="contact-link group"
		itemprop="url"
		target="_blank"
		rel="noopener noreferrer"
		id="contact-portfolio"
	>
		<div class="icon">
			<span class="material-symbols-outlined" aria-hidden="true">language</span>
		</div>
		<div class="flex flex-col overflow-hidden">
			<span
				class="text-xs font-medium tracking-wide text-text-muted uppercase dark:text-text-dark-muted"
				>{m.contact_portfolio()}</span
			>
			<span class="truncate text-sm font-semibold text-text-heading dark:text-text-dark-heading"
				>{contact.portfolioUrl}</span
			>
		</div>
	</a>

	<a
		href="https://{contact.githubUrl}"
		class="contact-link group"
		target="_blank"
		rel="noopener noreferrer"
		id="contact-github"
	>
		<div class="icon">
			<span class="material-symbols-outlined" aria-hidden="true">code</span>
		</div>
		<div class="flex flex-col overflow-hidden">
			<span
				class="text-xs font-medium tracking-wide text-text-muted uppercase dark:text-text-dark-muted"
				>{m.contact_github()}</span
			>
			<span class="truncate text-sm font-semibold text-text-heading dark:text-text-dark-heading"
				>{contact.githubUrl}</span
			>
		</div>
	</a>
</nav>
