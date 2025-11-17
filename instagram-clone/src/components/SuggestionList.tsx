"use client";

import Image from "next/image";
import type { Suggestion } from "@/types";

type SuggestionListProps = {
  suggestions: Suggestion[];
};

export function SuggestionList({ suggestions }: SuggestionListProps) {
  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between text-sm">
        <h2 className="font-semibold text-zinc-500">Suggested for you</h2>
        <button
          type="button"
          className="text-xs font-semibold uppercase tracking-wide text-zinc-900 hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-zinc-300"
        >
          See all
        </button>
      </div>
      <ul className="space-y-4">
        {suggestions.map((suggestion) => (
          <li key={suggestion.id} className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image
                src={suggestion.avatarUrl}
                alt={suggestion.username}
                fill
                sizes="40px"
                className="rounded-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-semibold">
                {suggestion.username}
              </span>
              <span className="text-xs text-zinc-500">
                Followed by {suggestion.followedBy.join(", ")}
              </span>
            </div>
            <button
              type="button"
              className="text-xs font-semibold text-sky-500 hover:text-sky-400"
            >
              Follow
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
