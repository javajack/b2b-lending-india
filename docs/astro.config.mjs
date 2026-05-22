// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightThemeRapide from 'starlight-theme-rapide';
import mermaid from 'astro-mermaid';

const SITE = 'https://javajack.github.io';
const BASE = '/b2b-lending-india';
const CANONICAL = `${SITE}${BASE}`;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },

  integrations: [
    mermaid({ theme: 'default', autoTheme: true }),
    starlight({
      title: 'B2B Lending India',
      description:
        'Complete product specification for B2B lending in India — origination, underwriting, disbursement, collections.',
      favicon: '/favicon.svg',

      logo: { src: './src/assets/logo.svg', replacesTitle: false },

      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
        './src/styles/custom.css',
      ],

      components: {
        Footer: './src/components/overrides/Footer.astro',
        SiteTitle: './src/components/overrides/SiteTitle.astro',
      },

      plugins: [
        starlightThemeRapide(),
        starlightBlog({
          title: 'Blog',
          // Both `SiteTitle` and `ThemeSelect` are overridden by us / starlight-theme-rapide,
          // so we disable the plugin's auto-injected nav link. The Footer links to /blog directly.
          navigation: 'none',
          authors: {
            rakesh: {
              name: 'Rakesh Waghela',
              title: 'Tech & B2B Lending Solutions Architect',
              url: 'https://topmate.io/rakeshwaghela',
              picture: 'https://github.com/javajack.png',
            },
          },
        }),
        starlightImageZoom(),
        starlightLinksValidator({ errorOnRelativeLinks: false }),
        starlightLlmsTxt({
          projectName: 'B2B Lending India',
          description:
            'Complete product specification for B2B lending in India — origination, underwriting, disbursement, collections.',
          customSets: [
            { label: 'docs', description: 'All product documentation', paths: ['**/*'] },
          ],
        }),
      ],

      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/javajack/b2b-lending-india' },
        { icon: 'x.com', label: 'X (Rakesh)', href: 'https://x.com/webiyo' },
        { icon: 'linkedin', label: 'LinkedIn (Rakesh)', href: 'https://www.linkedin.com/in/rakeshwaghela' },
        { icon: 'external', label: 'Book a Consultation', href: 'https://topmate.io/rakeshwaghela' },
      ],

      sidebar: [
        { label: 'Start here', items: [
          { label: 'Overview', slug: 'index' },
          { label: 'Reading paths', slug: 'reading-paths' },
          { label: 'Glossary', slug: 'glossary' },
          { label: 'Caveats & limitations', slug: 'caveats-and-limitations' },
        ]},
        { label: '1. Business models', collapsed: true, items: [{ autogenerate: { directory: '01-business-models' } }] },
        { label: '2. Regulatory framework', collapsed: true, items: [{ autogenerate: { directory: '02-regulatory' } }] },
        { label: '3. Product modules', collapsed: true, items: [{ autogenerate: { directory: '03-product-modules' } }] },
        { label: '4. Integrations and vendors', collapsed: true, items: [{ autogenerate: { directory: '04-integrations' } }] },
        { label: '5. Architecture', collapsed: true, items: [{ autogenerate: { directory: '05-architecture' } }] },
        { label: '6. Underwriting', collapsed: true, items: [{ autogenerate: { directory: '06-underwriting' } }] },
        { label: '7. Co-lending deep dive', collapsed: true, items: [{ autogenerate: { directory: '07-co-lending-deep-dive' } }] },
        { label: '8. Vendors — build vs buy', collapsed: true, items: [{ autogenerate: { directory: '08-vendors-build-vs-buy' } }] },
        { label: '9. Operations and team', collapsed: true, items: [{ autogenerate: { directory: '09-operations-team' } }] },
        { label: '10. Unit economics', collapsed: true, items: [{ autogenerate: { directory: '10-unit-economics' } }] },
        { label: '11. Risk register', collapsed: true, items: [{ autogenerate: { directory: '11-risk-register' } }] },
        { label: '12. MVP roadmap', collapsed: true, items: [{ autogenerate: { directory: '12-roadmap' } }] },
        { label: '13. Implementation backlog', collapsed: true, items: [{ autogenerate: { directory: '13-backlog' } }] },
        { label: '14. Tech stack', collapsed: true, items: [{ autogenerate: { directory: '14-tech-stack' } }] },
        { label: '15. Final recommendation', collapsed: false, items: [{ autogenerate: { directory: '15-final-recommendation' } }] },
        { label: '16. Client diligence and suitability', collapsed: true, items: [{ autogenerate: { directory: '16-client-diligence' } }] },
        { label: '17. Recovery and resolution', collapsed: true, items: [{ autogenerate: { directory: '17-recovery' } }] },
        { label: '18. LOS + LMS deep-dive', collapsed: true, items: [{ autogenerate: { directory: '18-los-lms-deep-dive' } }] },
      ],

      head: [
        // Google Analytics + Consent Mode v2 (GDPR-region aware)
        {
          tag: 'script',
          attrs: { defer: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-G986QLPFZ1' },
        },
        {
          tag: 'script',
          content: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            function isGDPRRegion() {
              const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
              const euTimezones = ['Europe/', 'Atlantic/Reykjavik', 'Atlantic/Azores', 'Atlantic/Madeira'];
              return euTimezones.some(zone => tz.startsWith(zone));
            }
            const isGDPR = isGDPRRegion();

            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: isGDPR ? 'denied' : 'granted',
              functionality_storage: 'granted',
              personalization_storage: 'denied',
              security_storage: 'granted',
              wait_for_update: 500,
            });
            window.__isGDPRRegion = isGDPR;

            gtag('js', new Date());
            gtag('config', 'G-G986QLPFZ1', { anonymize_ip: true });
          `,
        },

        // Cloudflare Web Analytics
        {
          tag: 'script',
          attrs: {
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': '{"token": "7ce325bb227e4b42a8406f369ff4e788"}',
          },
        },

        // Yandex site verification
        { tag: 'meta', attrs: { name: 'yandex-verification', content: '5281e40eca9463d2' } },

        // SEO meta
        { tag: 'meta', attrs: { name: 'author', content: 'Rakesh Waghela' } },
        {
          tag: 'meta',
          attrs: {
            name: 'keywords',
            content:
              'B2B lending india, business loans india, sme lending, msme finance, origination, underwriting, credit risk, disbursement, collections, NBFC, fintech, working capital, invoice financing, supply chain finance',
          },
        },

        // Open Graph + Twitter
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:url', content: `${CANONICAL}/` } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'B2B Lending India' } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${CANONICAL}/og-image.svg` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/svg+xml' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@webiyo' } },
        { tag: 'meta', attrs: { name: 'twitter:creator', content: '@webiyo' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${CANONICAL}/og-image.svg` } },

        // LLM / AI discoverability meta
        { tag: 'meta', attrs: { name: 'ai-indexable', content: 'true' } },
        {
          tag: 'meta',
          attrs: {
            name: 'ai-purpose',
            content:
              'B2B lending product specification for India — origination, underwriting, disbursement, servicing, collections.',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'ai-audience',
            content:
              'Product managers, lending engineers, credit risk teams, compliance, NBFC and fintech founders, investors.',
          },
        },

        // JSON-LD: WebSite + Person
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': `${CANONICAL}/#website`,
                name: 'B2B Lending India',
                url: `${CANONICAL}/`,
                description:
                  'Complete product specification for B2B lending in India — origination, underwriting, disbursement, collections.',
                inLanguage: 'en',
                author: { '@id': `${CANONICAL}/#rakesh` },
                publisher: { '@id': `${CANONICAL}/#rakesh` },
              },
              {
                '@type': 'Person',
                '@id': `${CANONICAL}/#rakesh`,
                name: 'Rakesh Waghela',
                url: 'https://www.linkedin.com/in/rakeshwaghela',
                jobTitle: 'Tech & B2B Lending Solutions Architect',
                image: 'https://github.com/javajack.png',
                sameAs: [
                  'https://github.com/javajack',
                  'https://x.com/webiyo',
                  'https://www.linkedin.com/in/rakeshwaghela',
                  'https://topmate.io/rakeshwaghela',
                ],
              },
            ],
          }),
        },

        // Cookie consent (GDPR banner + Consent Mode bridge)
        { tag: 'script', attrs: { defer: true, src: `${BASE}/cookie-consent.js` } },
      ],
    }),
  ],
});
