"use client";

const trending = [
  { tag: "#editorial", volume: "24k posts today" },
  { tag: "#citylights", volume: "18k posts today" },
  { tag: "#makerspace", volume: "12k posts today" },
  { tag: "#filmwave", volume: "9k posts today" },
];

export function TrendingHashtags() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-3 text-sm font-semibold text-zinc-500">
        Trending now
      </h2>
      <ul className="space-y-3 text-sm">
        {trending.map((item) => (
          <li key={item.tag} className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                {item.tag}
              </span>
              <span className="text-xs text-zinc-500">{item.volume}</span>
            </div>
            <button
              type="button"
              className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-700 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200"
            >
              Follow
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
