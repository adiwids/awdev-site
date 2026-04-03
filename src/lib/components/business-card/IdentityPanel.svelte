<script lang="ts">
	interface Props {
		profile: {
			name: string;
			title: string;
			company: string;
			profileImage: string;
			social: { icon: string; label: string; url: string }[];
		};
	}

	let { profile }: Props = $props();
</script>

<div
	class="identity-panel relative flex w-full flex-col items-center justify-center border-r border-border p-8 text-center md:w-2/5 md:p-12 dark:border-border-dark"
>
	<!-- Decorative Top Bar -->
	<div class="absolute left-0 top-0 h-1.5 w-full bg-primary" aria-hidden="true"></div>

	<!-- Profile Image -->
	<div class="profile-image-wrapper mb-6">
		<div
			class="profile-image"
			style="background-image: url('{profile.profileImage}')"
			role="img"
			aria-label="Portrait of {profile.name}"
			itemprop="image"
		></div>
	</div>

	<!-- Text Identity -->
	<h1
		class="mb-2 text-3xl font-bold leading-tight tracking-tight text-heading dark:text-heading-dark"
		itemprop="name"
	>
		{profile.name}
	</h1>
	<p class="mb-1 text-lg font-medium leading-normal text-primary" itemprop="jobTitle">
		{profile.title}
	</p>
	<p
		class="text-sm font-normal text-muted dark:text-muted-dark"
		itemprop="worksFor"
		itemscope
		itemtype="https://schema.org/Organization"
	>
		<span itemprop="name">{profile.company}</span>
	</p>

	<!-- Social Links (Row) -->
	<div class="mt-8 flex gap-4" role="list" aria-label="Social media links">
		{#each profile.social as link}
			<a
				href={link.url}
				class="social-link"
				target="_blank"
				rel="noopener noreferrer"
				title={link.label}
				role="listitem"
			>
				<span class="material-symbols-outlined text-2xl" aria-hidden="true">{link.icon}</span>
				<span class="sr-only">{link.label}</span>
			</a>
		{/each}
	</div>
</div>
