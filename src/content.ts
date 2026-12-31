export const email = 'simon@wearemode.co';

/** Prices in pounds, shown in the pricing table and in the structured data */
export const audit = { name: 'Security Audit', price: 595 };
export const plans = [
  { name: 'Essentials', price: 149 },
  { name: 'Secure', price: 299 },
  { name: 'Secure Plus', price: 599 },
];

/**
 * For the hacked site page. Each part stays off the page until it's filled in.
 * The example must be a real clean-up, anonymised, with the client's permission.
 */
export const emergency: {
  phone?: { number: string; hours?: string };
  /** In pounds */
  startingPrice?: number;
  /** One string per paragraph */
  example?: string[];
} = {
  phone: { number: '+44 7846 400933', hours: 'Monday to Friday, 9am to 6pm' },
  startingPrice: 195,
};

export interface Guide {
  slug: string;
  /** The page heading, also shown in the list of guides */
  title: string;
  /** For search results */
  metaTitle: string;
  description: string;
  /** Shown in the list of guides */
  summary: string;
  /** Dates as YYYY-MM-DD. Set `updated` when the advice changes. */
  published: string;
  updated?: string;
}

/** Newest first. Each one has a page of the same name in src/pages/guides */
export const guides: Guide[] = [
  {
    slug: 'craft-cms-graphql-flaw-december-2026',
    title: 'Craft CMS GraphQL flaw, December 2026: are you affected?',
    metaTitle: 'Craft CMS GraphQL Flaw, December 2026: Are You Affected?',
    description: 'A critical Craft CMS flaw lets strangers read your database through a public GraphQL API. How to check your site in plain English, and what to do today.',
    summary: 'A critical flaw lets someone without a login read your database, and sometimes change it. How to tell if your site is at risk, and what to do today.',
    published: '2026-12-31',
  },
];

export const longDate = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export type Rating = 'red' | 'amber' | 'green';

export interface Check {
  title: string;
  covers: string;
  /** Illustrative only: always shown on the page as an example. */
  rating: Rating;
  finding: string;
  fix: string;
}

export const checks: Check[] = [
  { title: 'Craft and plugins', covers: 'Supported version, known CVEs, abandoned plugins', rating: 'amber', finding: 'One plugin is no longer maintained.', fix: 'Replace the unmaintained plugin.' },
  { title: 'Configuration', covers: 'Dev mode, admin changes, security key, exposed values', rating: 'amber', finding: 'Settings can be changed on the live site.', fix: 'Turn off admin changes in production.' },
  { title: 'Users and access', covers: 'Admin count, stale accounts, permissions, 2FA', rating: 'red', finding: 'Former staff can still log in as admins.', fix: 'Remove old accounts and turn on 2FA.' },
  { title: 'Server and hosting', covers: 'PHP version, file permissions, TLS, security headers', rating: 'green', finding: 'The server is up to date.', fix: 'Nothing to do. Check again next time.' },
  { title: 'Edge protection', covers: 'Firewall, bot rules, login rate limits', rating: 'green', finding: 'Repeated login attempts are blocked.', fix: 'Nothing to do. Check again next time.' },
  { title: 'Backups', covers: 'Offsite copies and a restore actually tested', rating: 'red', finding: 'Nobody has tried restoring a backup.', fix: 'Run a test restore and keep copies offsite.' },
  { title: 'Signs of compromise', covers: 'Unknown admins, changed templates, stray files', rating: 'green', finding: 'No unknown admins or stray files.', fix: 'Nothing to do. Check again next time.' },
  { title: 'Monitoring', covers: 'Uptime, error logs, alerts on new admin users', rating: 'amber', finding: 'No alert when a new admin is added.', fix: 'Set up alerts for new admin users.' },
];

/**
 * Real client quotes, used with permission. The section stays off the page
 * until there is at least one.
 */
export const quotes: { text: string; name: string; organisation: string }[] = [];
