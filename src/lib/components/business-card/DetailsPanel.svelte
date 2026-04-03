<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	interface Props {
		profile: {
			name: string;
			tagline: string;
			company: string;
			qrCodeImage: string;
			contact: {
				phone: string;
				phoneRaw: string;
				email: string;
				website: string;
				websiteUrl: string;
				location: string;
			};
		};
	}

	let { profile }: Props = $props();

	// Copy to clipboard handler
	async function copyToClipboard(text: string) {
		try {
			await navigator.clipboard.writeText(text);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	}
</script>

<div
	class="flex w-full flex-col justify-between bg-card-light p-8 md:w-3/5 md:p-12 dark:bg-[#1f2937]"
>
	<div>
		<div class="mb-8 flex items-start justify-between">
			<div>
				<h3
					class="mb-1 text-xs font-bold uppercase tracking-widest text-muted dark:text-muted-dark"
				>
					{m.section_summary()}
				</h3>
				<div class="h-0.5 w-12 rounded-full bg-primary/30" aria-hidden="true"></div>
			</div>

			<!-- QR Code -->
			<div class="hidden flex-col items-center gap-1 sm:flex">
				<div class="qr-container">
					<img
						src={profile.qrCodeImage}
						alt="QR Code counter"
						class="size-20 mix-blend-multiply md:size-24 dark:mix-blend-normal"
						loading="lazy"
					/>
				</div>
				<span class="text-[10px] font-medium uppercase tracking-wider text-muted dark:text-muted-dark">
					{m.card_qr_scan()}
				</span>
			</div>
		</div>

		<div class="flex flex-col gap-2">
			<!-- Phone Item -->
			<div class="contact-item group" id="contact-phone">
				<div class="contact-icon">
					<span class="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-xs font-medium text-muted dark:text-muted-dark">{m.contact_phone()}</p>
					<p
						class="truncate text-base font-medium text-heading dark:text-body-dark"
						itemprop="telephone"
					>
						{profile.contact.phone}
					</p>
				</div>
				<a
					href="tel:{profile.contact.phoneRaw}"
					class="action-button action-button--secondary no-print hidden h-8 px-3 text-xs opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
				>
					{m.contact_phone()}
				</a>
			</div>

			<!-- Divider -->
			<div class="border-b border-dashed border-border dark:border-border-dark" aria-hidden="true"></div>

			<!-- Email Item -->
			<div class="contact-item group" id="contact-email">
				<div class="contact-icon">
					<span class="material-symbols-outlined text-[20px]" aria-hidden="true">mail</span>
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-xs font-medium text-muted dark:text-muted-dark">{m.contact_email()}</p>
					<p
						class="truncate text-base font-medium text-heading dark:text-body-dark"
						itemprop="email"
					>
						{profile.contact.email}
					</p>
				</div>
				<button
					type="button"
					onclick={() => copyToClipboard(profile.contact.email)}
					class="action-button action-button--secondary no-print hidden h-8 px-3 text-xs opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
				>
					{m.hello_world({ name: 'User' }).split(' ')[0]}
				</button>
			</div>

			<!-- Divider -->
			<div class="border-b border-dashed border-border dark:border-border-dark" aria-hidden="true"></div>

			<!-- Website Item -->
			<div class="contact-item group" id="contact-website">
				<div class="contact-icon">
					<span class="material-symbols-outlined text-[20px]" aria-hidden="true">language</span>
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-xs font-medium text-muted dark:text-muted-dark">{m.card_website()}</p>
					<p class="truncate text-base font-medium text-heading dark:text-body-dark" itemprop="url">
						{profile.contact.website}
					</p>
				</div>
				<a
					href={profile.contact.websiteUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="action-button action-button--secondary no-print hidden h-8 px-3 text-xs opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
				>
					{m.card_website()}
				</a>
			</div>

			<!-- Divider -->
			<div class="border-b border-dashed border-border dark:border-border-dark" aria-hidden="true"></div>

			<!-- Location Item -->
			<div class="contact-item group" id="contact-location">
				<div class="contact-icon">
					<span class="material-symbols-outlined text-[20px]" aria-hidden="true">location_on</span>
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-xs font-medium text-muted dark:text-muted-dark">{m.card_location()}</p>
					<p
						class="truncate text-base font-medium text-heading dark:text-body-dark"
						itemprop="address"
						itemscope
						itemtype="https://schema.org/PostalAddress"
					>
						<span itemprop="addressLocality">{profile.contact.location}</span>
					</p>
				</div>
			</div>
		</div>
	</div>

	<!-- Footer note -->
	<footer
		class="mt-8 flex items-center justify-between border-t border-border pt-6 text-xs text-muted dark:border-border-dark dark:text-muted-dark"
	>
		<p>{profile.company} © {new Date().getFullYear()}</p>
		<p class="hidden sm:block">{profile.tagline}</p>
	</footer>
</div>
