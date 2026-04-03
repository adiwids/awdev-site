import * as m from '$lib/paraglide/messages';
import type { PageLoad } from './$types';

// SEO and page metadata for static site generation
export const load: PageLoad = async () => {
    // Business card profile data using Paraglide-js translations
    const profile = {
        name: m.profile_name(),
        title: m.profile_title(),
        company: m.profile_company(),
        tagline: m.profile_tagline(),
        profileImage:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCNtrKrntX_bvAmX6VZ6GX4Fa-3aAoJ6qK5VZl5eA3EfeBiHQ29eSuRUOE8ZTM-gqUaqXiwubij4UH4vOa7m3NGmY6aPVhcfcc8mk_dRIfDcFczpuglBM17uYhZY5IUuknkc9XLPP0GpOw_HFLZKFuysKN7_WS5Beam4OOj6XUFBhMWjru48Kyum4oB3iUNVj8BvNLpQGKor59mhEXa0XIui6q5i1BkOTMLX9ugKRpFkVCaHcVNIa4eypfzaaen5-eaCnD9BBD7tt8B',
        avatarImage:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDXeOG8OE5iQ-18eXDxRNwO7xUoejE3mZzoJKMqCRQeXnbAFpcupU9UEzqnQepIOtYcKG_3MiHFDE3XdAMpZ-hARMHrC6klsYLaaDRxaV9tj9elKsoWLdWw4Yhy30uWYKh46UEu8lbT4Jdx9sekYLE0uUxgaxCmKEqhrn-_ZQviLN3T19UNlW7zNa9iiuc8Y9LDM4DB-nLf081HCw_kM_NNqzWvJiUHckkM3Q0_C0YNnLErkG7VztvPrZvbPqMscoJBUxen6SNEVHnJ',
        qrCodeImage:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDBsfjkZx642z8c6ztsTkKETWdw47E7DGtCkuobfuLRU1L8RB1q1Zj-agndGVvYNWBd35W9jBkU0sJ2wrvv2f3aEJB0or6x5YZ_nZvNi0J5KIYeeByAiUGL24wveEqDCQUzndtKsXgt0vQSrhlEHvLLr0CxZCqC0HZhj8DdktuWJOZrMgokauXNZGUHinDpt3sKH4GFGvNencL3KdXwoZsaClvmKV0kTDxS5b3dvRycHdU9RhhqlSQBpkGgObkA2n9VP5zrlN3zWAUp',
        contact: {
            phone: '+1 (555) 123-4567',
            phoneRaw: '+15551234567',
            email: 'alex.thompson@nexus.example.com',
            website: 'www.alexthompson.dev',
            websiteUrl: 'https://www.alexthompson.dev',
            location: m.profile_location()
        },
        social: [
            { icon: 'code', label: m.contact_github(), url: 'https://github.com/alexthompson' },
            { icon: 'dataset', label: 'LinkedIn', url: 'https://linkedin.com/in/alexthompson' }
        ]
    };

    // SEO metadata
    const seo = {
        title: `${profile.name} - ${profile.title} | ${profile.company} Business Card`,
        description: `Connect with ${profile.name}, ${profile.title} at ${profile.company}. ${profile.tagline}.`,
        keywords: [
            profile.name,
            profile.title,
            profile.company,
            'business card',
            'digital business card',
            'contact'
        ].join(', '),
        ogImage: profile.profileImage,
        canonicalUrl: 'https://alexthompson.dev/my-business-card'
    };

    return {
        profile,
        seo
    };
};
