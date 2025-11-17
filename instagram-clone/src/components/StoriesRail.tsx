"use client";

import Image from "next/image";
import type { Story } from "@/types";
import { cn } from "@/lib/utils";

type StoriesRailProps = {
  stories: Story[];
};

export function StoriesRail({ stories }: StoriesRailProps) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-4 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700">
        {stories.map((story) => (
          <button
            key={story.id}
            type="button"
            className="group flex w-20 shrink-0 flex-col items-center gap-2"
          >
            <span
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full border-2 border-transparent bg-gradient-to-tr p-0.5",
                story.viewed
                  ? "from-zinc-300 to-zinc-100"
                  : "from-amber-500 via-fuchsia-500 to-purple-500",
              )}
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-white p-0.5 dark:bg-zinc-900">
                <Image
                  src={story.user.avatarUrl}
                  alt={story.user.username}
                  width={56}
                  height={56}
                  className="h-full w-full rounded-full object-cover transition group-hover:scale-105"
                />
              </span>
            </span>
            <span className="truncate text-xs text-zinc-600 dark:text-zinc-400">
              {story.user.username}
              {story.user.isLive && (
                <span className="ml-1 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                  Live
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
