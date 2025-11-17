"use client";

import { posts, stories, suggestions } from "@/data/mockData";
import { CreatePostComposer } from "@/components/CreatePostComposer";
import { TopNav } from "@/components/TopNav";
import { StoriesRail } from "@/components/StoriesRail";
import { PostCard } from "@/components/PostCard";
import { ProfileSpotlight } from "@/components/ProfileSpotlight";
import { SuggestionList } from "@/components/SuggestionList";
import { TrendingHashtags } from "@/components/TrendingHashtags";

export function Feed() {
  return (
    <div className="min-h-screen bg-transparent">
      <TopNav />

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <section className="space-y-6">
          <StoriesRail stories={stories} />
          <CreatePostComposer />
          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>

        <aside className="hidden flex-col gap-6 lg:flex">
          <ProfileSpotlight />
          <SuggestionList suggestions={suggestions} />
          <TrendingHashtags />
          <footer className="text-xs leading-relaxed text-zinc-400">
            <p>
              © {new Date().getFullYear()} InstaSphere · Built with Next.js ·
              Inspired by the social storytelling culture.
            </p>
          </footer>
        </aside>
      </main>
    </div>
  );
}
