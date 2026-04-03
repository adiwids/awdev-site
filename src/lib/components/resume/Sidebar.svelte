<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		skills: {
			backend: string[];
			frontend: string[];
			devops: string[];
		};
		education: {
			degree: string;
			institution: string;
			period: string;
		}[];
	}

	let { skills, education }: Props = $props();
</script>

<aside
	class="border-b border-border-light bg-sidebar-light p-8 md:w-1/3 md:border-r md:border-b-0 dark:border-border-dark dark:bg-sidebar-dark/20"
>
	<!-- Skills Section -->
	<section class="mb-10" aria-labelledby="skills-heading">
		<div class="section-header">
			<span class="material-symbols-outlined icon" aria-hidden="true">bolt</span>
			<h2 id="skills-heading" class="section-title">{m.section_skills()}</h2>
		</div>

		<div class="space-y-6">
			<!-- Backend Skills -->
			<div>
				<h3 class="mb-2 text-sm font-semibold text-text-muted dark:text-text-dark-muted">
					Backend
				</h3>
				<div class="flex flex-wrap gap-2" role="list">
					{#each skills.backend as skill}
						<span class="skill-tag" role="listitem">{skill}</span>
					{/each}
				</div>
			</div>

			<!-- Frontend Skills -->
			<div>
				<h3 class="mb-2 text-sm font-semibold text-text-muted dark:text-text-dark-muted">
					Frontend
				</h3>
				<div class="flex flex-wrap gap-2" role="list">
					{#each skills.frontend as skill}
						<span class="skill-tag" role="listitem">{skill}</span>
					{/each}
				</div>
			</div>

			<!-- DevOps Skills -->
			<div>
				<h3 class="mb-2 text-sm font-semibold text-text-muted dark:text-text-dark-muted">
					DevOps & Tools
				</h3>
				<div class="flex flex-wrap gap-2" role="list">
					{#each skills.devops as skill}
						<span class="skill-tag" role="listitem">{skill}</span>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- Education Section -->
	<section aria-labelledby="education-heading">
		<div class="section-header">
			<span class="material-symbols-outlined icon" aria-hidden="true">school</span>
			<h2 id="education-heading" class="section-title">{m.section_education()}</h2>
		</div>

		<div class="space-y-4">
			{#each education as edu}
				<div>
					<h3 class="text-base font-bold text-text-heading dark:text-text-dark-heading">
						{edu.degree}
					</h3>
					<p class="text-sm font-medium text-primary">{edu.institution}</p>
					<p class="text-sm text-text-muted dark:text-text-dark-muted">{m.education_period({ period: edu.period })}</p>
				</div>
			{/each}
		</div>
	</section>
</aside>
