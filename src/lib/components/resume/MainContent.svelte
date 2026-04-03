<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		summary: string;
		experience: {
			title: string;
			company: string;
			period: string;
			isCurrent: boolean;
			achievements: string[];
		}[];
	}

	let { summary, experience }: Props = $props();
</script>

<div class="p-8 md:w-2/3">
	<!-- Professional Summary -->
	<section class="mb-8" aria-labelledby="summary-heading">
		<h2
			id="summary-heading"
			class="mb-3 border-b border-border-light pb-2 text-[22px] leading-tight font-bold tracking-[-0.015em] text-text-heading dark:border-border-dark dark:text-text-dark-heading"
		>
			{m.section_summary()}
		</h2>
		<p
			class="text-base leading-relaxed font-normal text-balance text-text-body dark:text-text-dark-body"
			itemprop="description"
		>
			{summary}
		</p>
	</section>

	<!-- Experience Section -->
	<section aria-labelledby="experience-heading">
		<h2
			id="experience-heading"
			class="mb-6 border-b border-border-light pb-2 text-[22px] leading-tight font-bold tracking-[-0.015em] text-text-heading dark:border-border-dark dark:text-text-dark-heading"
		>
			{m.section_experience()}
		</h2>

		{#each experience as job}
			<article
				class="timeline-item mb-8"
				itemscope
				itemtype="https://schema.org/OrganizationRole"
			>
				<span
					class="timeline-dot {job.isCurrent
						? 'timeline-dot--active'
						: 'timeline-dot--inactive'}"
					aria-hidden="true"
				></span>

				<div class="mb-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
					<h3
						class="text-lg font-bold text-text-heading dark:text-text-dark-heading"
						itemprop="roleName"
					>
						{job.title}
					</h3>
					<span class="text-sm font-medium text-text-muted dark:text-text-dark-muted">
						{m.job_period({ period: job.period })}
					</span>
				</div>

				<p
					class="mb-3 text-sm font-medium text-primary"
					itemprop="memberOf"
					itemscope
					itemtype="https://schema.org/Organization"
				>
					<span itemprop="name">{job.company}</span>
				</p>

				<ul
					class="list-disc space-y-2 pl-4 text-sm leading-relaxed text-text-body marker:text-text-muted dark:text-text-dark-body dark:marker:text-text-dark-muted"
				>
					{#each job.achievements as achievement}
						<li>{achievement}</li>
					{/each}
				</ul>
			</article>
		{/each}
	</section>
</div>
