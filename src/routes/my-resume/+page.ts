import * as m from '$lib/paraglide/messages';
import type { PageLoad } from './$types';

// SEO and page metadata for static site generation
export const load: PageLoad = async () => {
    // This data can be reactive if used with Paraglide-js
    const profile = {
        name: m.profile_name(),
        title: m.profile_title(),
        location: m.profile_location(),
        yearsExperience: 9,
        isAvailable: true,
        profileImage:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBG3CsiGVPs8iz5lZFOIcWJ0hMVqbN3pDGzdJBz-Har-fkSAdeSSgISkDpv52oWzgwyCL29fWpuItPdSYAq5ombY8CaMqww_Bf_hQFr_xS_ptejyrekHnbtQtgwRx21cM9WwiBEI6BrQyWW5UZsig3Vgyy9bY20ob_3_DE-4ZHXP21jAcKg0d7uX_dHh2t9NXY5PEWYd78kGKO1BYnSXaamkgN3c287En14qYTugZdtyxECYS-b1xMH5JrvBPVrvf6-uAowWQrdJuqy',
        summary: m.profile_summary(),
        contact: {
            email: 'alex@example.com',
            phone: '(555) 123-4567',
            portfolioUrl: 'alexthompson.dev',
            githubUrl: 'github.com/alex'
        },
        quickTags: [
            { label: 'Ruby on Rails', variant: 'primary' as const },
            { label: 'System Architecture', variant: 'purple' as const },
            { label: 'Team Leadership', variant: 'orange' as const }
        ],
        skills: {
            backend: ['Ruby on Rails', 'Node.js', 'PostgreSQL', 'Redis'],
            frontend: ['React', 'TypeScript', 'Tailwind CSS'],
            devops: ['Docker', 'AWS', 'CI/CD']
        },
        education: [
            {
                degree: m.edu_degree_bs(),
                institution: m.edu_inst_uc(),
                period: '2010 - 2014'
            },
            {
                degree: m.edu_degree_aws(),
                institution: m.edu_inst_aws(),
                period: m.edu_period_aws()
            }
        ],
        experience: [
            {
                title: m.job_title_lead(),
                company: m.job_company_techflow(),
                period: '2019 - Present',
                isCurrent: true,
                achievements: [
                    m.job_ach_migration(),
                    m.job_ach_mentorship(),
                    m.job_ach_testing()
                ]
            },
            {
                title: m.job_title_senior(),
                company: m.job_company_innovate(),
                period: '2016 - 2019',
                isCurrent: false,
                achievements: [
                    m.job_ach_api(),
                    m.job_ach_db(),
                    m.job_ach_pm()
                ]
            },
            {
                title: m.job_title_dev(),
                company: m.job_company_startup(),
                period: '2014 - 2016',
                isCurrent: false,
                achievements: [
                    m.job_ach_ror(),
                    m.job_ach_payment(),
                    m.job_ach_agile()
                ]
            }
        ]
    };

    // SEO metadata
    const seo = {
        title: `${profile.name} - ${profile.title} | Professional Resume`,
        description: profile.summary.substring(0, 160),
        keywords: [
            profile.title,
            ...profile.skills.backend,
            ...profile.skills.frontend,
            ...profile.skills.devops
        ].join(', '),
        ogImage: profile.profileImage,
        canonicalUrl: 'https://alexthompson.dev'
    };

    return {
        profile,
        seo
    };
};
