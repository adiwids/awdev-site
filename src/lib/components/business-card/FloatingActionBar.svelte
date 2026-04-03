<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		handlePrint: () => void;
	}

	let { handlePrint }: Props = $props();
</script>

<div class="no-print pointer-events-none fixed bottom-6 left-0 right-0 z-40 flex justify-center">
	<div class="floating-bar pointer-events-auto flex items-center gap-2 p-2 px-2">
		<button
			type="button"
			onclick={handlePrint}
			class="action-button action-button--primary"
			id="print-button"
		>
			<span class="material-symbols-outlined text-[18px]" aria-hidden="true">print</span>
			<span>{m.print_notice().split(' ')[0]} Card</span>
		</button>
		<button
			type="button"
			class="action-button action-button--secondary size-10 p-0"
			title={m.card_save_contact()}
			id="download-vcard-button"
		>
			<span class="material-symbols-outlined text-[20px]" aria-hidden="true">contact_page</span>
			<span class="sr-only">{m.card_save_contact()}</span>
		</button>
		<button
			type="button"
			class="action-button action-button--secondary size-10 p-0"
			title={m.card_share()}
			id="share-button"
		>
			<span class="material-symbols-outlined text-[20px]" aria-hidden="true">share</span>
			<span class="sr-only">{m.card_share()}</span>
		</button>
		<a
			href="/my-resume"
			class="action-button action-button--secondary size-10 p-0"
			title={m.section_experience()}
			id="resume-link-button"
		>
			<span class="material-symbols-outlined text-[20px]" aria-hidden="true">description</span>
			<span class="sr-only">{m.section_experience()}</span>
		</a>
	</div>
</div>
