import type { ReactElement } from "react";

import { ArrowUpRight, InstagramLogo } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import type { ContentAccount } from "@/types/profile";

interface ContentAccountsProps {
  accounts: readonly ContentAccount[];
}

// Links to the Instagram accounts of brands whose content I made, so visitors can see the work live.
export function ContentAccounts({ accounts }: ContentAccountsProps): ReactElement {
  return (
    <section
      id="content"
      aria-labelledby="content-heading"
      className="mx-auto max-w-7xl px-6 py-28 md:py-36"
    >
      <Reveal>
        <h2
          id="content-heading"
          className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl"
        >
          Content I make
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          UGC and marketing content for Instagram and TikTok, made with AI and edited by me. Here
          is where it lives.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {accounts.map((account, index) => (
          <Reveal key={account.handle} delay={index * 0.06} className="h-full">
            <a
              href={account.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-44 flex-col justify-between gap-8 rounded-[20px] border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-4">
                <InstagramLogo
                  aria-hidden="true"
                  size={30}
                  weight="duotone"
                  className="text-accent-text"
                />
                <ArrowUpRight
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-tight text-foreground">
                  {account.name}
                </span>
                <span className="break-all font-mono text-sm text-muted">@{account.handle}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
