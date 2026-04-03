<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		name: string;
	}

	let { name }: Props = $props();
</script>

<footer
	class="border-t border-border-light bg-sidebar-light/50 p-6 text-center dark:border-border-dark dark:bg-sidebar-dark/40"
>
	<p class="text-xs text-text-muted dark:text-text-dark-muted">
		{m.footer_rights({ year: new Date().getFullYear(), name })}
	</p>
</footer>
