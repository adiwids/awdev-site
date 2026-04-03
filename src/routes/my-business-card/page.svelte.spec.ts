import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('my-business-card', () => {
    it('should render h1 with name', async () => {
        render(Page, {
            props: {
                data: {
                    profile: {
                        name: 'Test User',
                        title: 'Developer',
                        company: 'Test Company',
                        tagline: 'Testing',
                        profileImage: '',
                        avatarImage: '',
                        qrCodeImage: '',
                        contact: {
                            phone: '+1 555 123 4567',
                            phoneRaw: '+15551234567',
                            email: 'test@example.com',
                            website: 'example.com',
                            websiteUrl: 'https://example.com',
                            location: 'Test City'
                        },
                        social: []
                    },
                    seo: {
                        title: 'Test Title',
                        description: 'Test description',
                        keywords: 'test',
                        ogImage: '',
                        canonicalUrl: ''
                    }
                }
            }
        });

        const heading = page.getByRole('heading', { level: 1 });
        await expect.element(heading).toBeInTheDocument();
    });
});
