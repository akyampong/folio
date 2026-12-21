import Image from "next/image";
import { formatDate } from "../../lib/formatDate";
import { Container } from "./Container";
import { Heading } from "./Heading";
import Link from "next/link";


function ArrowLeftIcon(props: any) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.25 11.25 3.75 8m0 0 3.5-3.25M3.75 8h8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BlogLayout({
  children,
  meta,
}: any) {
  return (
    <Container>
      <article>
        <header className="flex flex-col">
          <Link
            type="button"
            href="/blog"
            aria-label="Go back to articles"
            className="group mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-neutral-800 shadow-md shadow-zinc-800/5 dark:shadow-black/20 ring-1 ring-zinc-900/5 dark:ring-white/10 transition"
          >
            <ArrowLeftIcon className="h-4 w-4 stroke-zinc-500 dark:stroke-zinc-400 transition group-hover:stroke-zinc-700 dark:group-hover:stroke-zinc-300" />
          </Link>

          <Heading className="py-4 text-3xl leading-tight">{meta.title}</Heading>
          <p className="mb-5 text-lg text-neutral-600 dark:text-neutral-300">{meta.description}</p>
          <div className="flex flex-wrap gap-x-3 text-sm text-neutral-600 dark:text-neutral-300">
            <span>Andrew Akyampong</span>
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          </div>
          <Image
            src={meta.image}
            alt=""
            height={900}
            width={1600}
            priority
            sizes="(min-width: 1024px) 816px, 100vw"
            className="mt-6 w-full rounded-lg"
          />
        </header>
        <div className="mx-auto mt-10 max-w-[68ch] [&_img]:w-full [&_img]:mt-8 [&_img]:rounded-lg [&_p:has(>em:only-child)]:text-sm [&_p:has(>em:only-child)]:leading-6">
          {children}
        </div>
      </article>
    </Container>
  );
}
