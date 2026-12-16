import type { Project } from '@/types/projects';
import shonen from '../../public/images/shonen.png';
import shonen2 from '../../public/images/shonen2.png';

export const projects: Project[] = [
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
