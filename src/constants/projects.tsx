import type { Project } from '@/types/projects';
import phfi from '../../public/images/phfi.jpg';
import phfiWatch from '../../public/images/phfi-watch.jpg';
import kredentic from '../../public/images/kredentic-lab.jpg';
import kredenticResearch from '../../public/images/kredentic-research.jpg';
import blindbuy from '../../public/images/blindbuy.jpg';
import blindbuyResearch from '../../public/images/blindbuy-research.jpg';
import shonen from '../../public/images/shonen.png';
import shonen2 from '../../public/images/shonen2.png';

export const projects: Project[] = [
  {
    href: 'https://www.phfint.com/',
    title: 'PHFI',
    description:
      'An online home for Purpose House Fellowship International where members can join live meetings, catch up on recorded messages and read articles on faith.',
    thumbnail: phfi,
    images: [phfi, phfiWatch],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    slug: 'phfi',
    content: (
      <div>
        <p>
          The fellowship meets online every Tuesday and Thursday. Visitors
          can check the next meeting time, add the schedule to their calendar
          or send a prayer request from the homepage.
        </p>
        <p>
          Between meetings, the Watch archive pairs each recording with a
          summary and a running time. Members can pick a short devotional
          or settle in for a longer teaching, then explore related topics
          in the reading library.
        </p>
      </div>
    ),
  },
  {
    href: 'https://www.kredentic.com/',
    title: 'Kredentic',
    description:
      'An enterprise AI/ML lab I co-founded. We use local data to teach models to extract information from documents, match records and make forecasts.',
    thumbnail: kredentic,
    images: [kredentic, kredenticResearch],
    stack: ['Applied AI', 'Machine Learning'],
    slug: 'kredentic',
    content: (
      <div>
        <p>
          A field sheet and a ledger can describe the same transaction in very
          different ways. At Kredentic, we start with the records people use
          every day and the questions they need those records to answer.
        </p>
        <p>
          We prepare the data, test models against the task and integrate the
          results into the software and approval steps teams already use.
        </p>
      </div>
    ),
  },
  {
    href: 'https://blindbuy.fun/',
    title: 'Blindbuy',
    description:
      'A Chrome extension that traces a token’s story back to its source and compares launch times across tokens with the same name.',
    thumbnail: blindbuy,
    images: [blindbuy, blindbuyResearch],
    stack: ['Chrome Extension', 'Token Research'],
    slug: 'blindbuy',
    content: (
      <div>
        <p>
          Two tokens can share a name and point to the same post on X. Which
          launched first, and how long after the post appeared?
        </p>
        <p>
          Blindbuy puts the original post or web page beside the launch
          timeline. Readers can check the source, see who appears in the
          story and compare launches without leaving pump.fun, GMGN,
          fomo.family or Axiom.
        </p>
      </div>
    ),
  },
  {
    href: 'https://shonenpump.online',
    title: 'Shonen Pump',
    description:
      'Manga reader on Solana built around a token burn credit system. Each wallet gets 50 free daily reads. Burning the platform SPL token unlocks more, permanently and deflationary.',
    thumbnail: shonen,
    images: [shonen, shonen2],
    stack: [
      'Next.js 15',
      'Solana',
      'SPL Tokens',
      'Redis',
      'MangaDex',
      'Jupiter',
      'TypeScript',
    ],
    slug: 'shonen-pump',
    content: (
      <div>
        <p>
          Shonen Pump pulls manga from MangaDex and gates access through a
          credit system tied to a Solana SPL token. Every wallet gets 50 free
          credits per day, enough for 5 chapters. When that runs out, readers
          burn tokens to unlock more. Each burn is permanent and reduces
          circulating supply, so platform usage has a direct mechanical effect
          on token economics rather than just being decorative Web3 branding.
        </p>
        <p>
          The token burn amount is priced dynamically against the live USD rate
          from Jupiter, so the cost per chapter stays consistent as the token
          price moves. All Solana RPC calls are proxied server-side to keep the
          Helius API key out of the browser. Once a chapter is unlocked it stays
          unlocked in Redis forever, so readers actually own what they paid for
          rather than losing access if they stop holding tokens.
        </p>
      </div>
    ),
  },
];
