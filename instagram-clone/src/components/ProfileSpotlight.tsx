"use client";

import Image from "next/image";

export function ProfileSpotlight() {
  return (
    <section className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative h-12 w-12">
        <Image
          src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=128&auto=format&fit=facearea&facepad=2"
          alt="You"
          fill
          sizes="48px"
          className="rounded-full object-cover"
        />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold">designerlens</p>
        <p className="text-xs text-zinc-500">Curating light + color stories</p>
      </div>
      <button
        type="button"
        className="text-xs font-semibold text-sky-500 hover:text-sky-400"
      >
        Switch
      </button>
    </section>
  );
}
