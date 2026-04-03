<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		profile: {
			name: string;
			title: string;
			location: string;
			yearsExperience: number;
			isAvailable: boolean;
			profileImage: string;
			quickTags: { label: string; variant: 'primary' | 'purple' | 'orange' }[];
		};
	}

	let { profile }: Props = $props();
</script>

<header class="border-b border-border-light p-8 dark:border-border-dark">
	<div class="flex flex-col items-start gap-8 md:flex-row md:items-center">
		<!-- Profile Image -->
		<div class="relative shrink-0">
			<div class="profile-image">
				<img
					src={profile.profileImage}
					alt="Professional headshot of {profile.name}"
					itemprop="image"
					loading="eager"
					decoding="async"
				/>
			</div>
			{#if profile.isAvailable}
				<span
					class="status-dot"
					title={m.available_for_work()}
					aria-label={m.available_for_opportunities()}
				></span>
			{/if}
		</div>

		<!-- Name & Title -->
		<div class="flex-1 space-y-2">
			<h1
				class="text-3xl font-bold tracking-tight text-text-heading md:text-4xl dark:text-text-dark-heading"
				itemprop="name"
			>
				{profile.name}
			</h1>
			<div class="flex flex-wrap items-center gap-3 text-text-muted dark:text-text-dark-muted">
				<span class="text-lg font-medium text-primary" itemprop="jobTitle">{profile.title}</span
				>
				<span
					class="size-1.5 rounded-full bg-border-light dark:bg-border-dark"
					aria-hidden="true"
				></span>
				<span class="text-base">{m.profile_years_experience({ years: profile.yearsExperience })}</span>
				<span
					class="size-1.5 rounded-full bg-border-light dark:bg-border-dark"
					aria-hidden="true"
				></span>
				<span
					class="flex items-center gap-1 text-base"
					itemprop="address"
					itemscope
					itemtype="https://schema.org/PostalAddress"
				>
					<span class="material-symbols-outlined text-[18px]" aria-hidden="true"
						>location_on</span
					>
					<span itemprop="addressLocality">{profile.location}</span>
				</span>
			</div>

			<!-- Quick Tags -->
			<div class="flex flex-wrap gap-2 pt-2" role="list" aria-label="Key skills">
				{#each profile.quickTags as tag}
					<span class="quick-tag quick-tag--{tag.variant}" role="listitem">
						{tag.label}
					</span>
				{/each}
			</div>
		</div>
	</div>
</header>
