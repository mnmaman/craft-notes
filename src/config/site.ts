export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  author: string;
  locale: string;
  nav: readonly NavItem[];
  socials: readonly NavItem[];
}

export const SITE: SiteConfig = {
  title: 'Craft Notes',
  description: 'A fast, accessible Astro theme built with native CSS tokens and typed content.',
  url: 'https://example.com',
  author: 'Craft Notes',
  locale: 'en-US',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Posts', href: '/posts' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/mnmaman' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mnmaman' },
  ],
};