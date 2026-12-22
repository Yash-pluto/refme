"use client";

import WarmTooltip from "./WarmTooltip";

interface Contributor {
  id: number;
  login: string;
  avatar_url: string;
}

interface ContributorStripProps {
  contributors: Contributor[];
  labelClassName: string;
}

export default function ContributorStrip({
  contributors,
  labelClassName,
}: ContributorStripProps) {
  if (contributors.length === 0) return null;
  const visibleContributors = contributors.slice(0, 3);
  const remainingCount = contributors.length - visibleContributors.length;

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        role="group"
        aria-label="GitHub contributors"
        className="flex max-w-full items-center py-2"
      >
        <div className="flex items-center -space-x-4 px-1">
          {visibleContributors.map((contributor) => (
            <WarmTooltip key={contributor.id} content={contributor.login}>
              <a
                href={`https://github.com/${contributor.login}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub profile: ${contributor.login}`}
                className="relative z-10 block rounded-full transition-transform duration-300 ease-out hover:z-50 hover:-translate-y-1 hover:scale-110 focus-visible:z-50 focus-visible:-translate-y-1 focus-visible:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f45d6] dark:focus-visible:outline-[#C699FF] active:scale-95"
              >
                <img
                  src={contributor.avatar_url}
                  alt={contributor.login}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 rounded-full border-[3px] border-white shadow-md dark:border-[#0a0a0a]"
                />
              </a>
            </WarmTooltip>
          ))}
          {remainingCount > 0 && (
            <a
              href="https://github.com/yash-pluto/refme/graphs/contributors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${remainingCount} more contributors`}
              className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-zinc-100 text-[11px] font-bold text-zinc-700 shadow-md transition-transform duration-300 ease-out hover:z-50 hover:-translate-y-1 hover:scale-110 focus-visible:z-50 focus-visible:-translate-y-1 focus-visible:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f45d6] dark:border-[#0a0a0a] dark:bg-[#1a1a1a] dark:text-zinc-200 dark:focus-visible:outline-[#C699FF] active:scale-95"
            >
              +{remainingCount}
            </a>
          )}
        </div>
      </div>
      <p className={`whitespace-nowrap text-xs font-bold uppercase tracking-wider pl-1 ${labelClassName}`}>
        {contributors.length} Contributors
      </p>
    </div>
  );
}
