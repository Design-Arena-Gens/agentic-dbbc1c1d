"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  FiBookmark,
  FiHeart,
  FiMessageCircle,
  FiMoreHorizontal,
  FiSend,
} from "react-icons/fi";
import { formatDistanceToNow } from "date-fns";
import type { Post } from "@/types";
import { cn } from "@/lib/utils";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(Boolean(post.isLiked));
  const [likes, setLikes] = useState(post.likes);
  const [saved, setSaved] = useState(Boolean(post.saved));
  const [commentDraft, setCommentDraft] = useState("");
  const [comments, setComments] = useState(post.comments);

  const timeAgo = useMemo(
    () => formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }),
    [post.createdAt],
  );

  const toggleLike = () => {
    setIsLiked((prev) => !prev);
    setLikes((prev) => prev + (isLiked ? -1 : 1));
  };

  const toggleSaved = () => {
    setSaved((prev) => !prev);
  };

  const handleSubmitComment = (event: React.FormEvent) => {
    event.preventDefault();
    if (!commentDraft.trim()) {
      return;
    }
    setComments((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        author: { username: "you" },
        message: commentDraft.trim(),
        createdAt: new Date().toISOString(),
      },
    ]);
    setCommentDraft("");
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center gap-3 px-4 py-3">
        <div className="relative h-10 w-10">
          <Image
            src={post.author.avatarUrl}
            alt={post.author.username}
            fill
            sizes="40px"
            className="rounded-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-1 text-sm font-semibold">
            <span>{post.author.username}</span>
            {post.author.isVerified && (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4 text-sky-500"
                fill="currentColor"
              >
                <path d="M12 2.25 7.5 4.5l-4.5 7.5L7.5 19.5 12 21.75l4.5-2.25 4.5-7.5L16.5 4.5 12 2.25zm-1.125 12.75L8.25 12.375l1.06-1.06 1.565 1.565 3.813-3.813 1.06 1.06z" />
              </svg>
            )}
          </div>
          <span className="text-xs text-zinc-500">
            {post.author.location ?? timeAgo}
          </span>
        </div>
        <button
          type="button"
          className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800"
        >
          <FiMoreHorizontal />
        </button>
      </header>

      <div className="relative aspect-[4/5] w-full bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={post.imageUrl}
          alt={post.caption}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover"
        />
      </div>

      <div className="space-y-3 px-4 py-3">
        <div className="flex items-center justify-between text-xl">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleLike}
              className={cn(
                "rounded-full p-1 transition hover:text-rose-500",
                isLiked ? "text-rose-500" : "text-zinc-700 dark:text-zinc-200",
              )}
              aria-label={isLiked ? "Unlike" : "Like"}
            >
              <FiHeart
                className={cn(
                  "h-6 w-6",
                  isLiked ? "fill-rose-500 text-rose-500" : undefined,
                )}
              />
            </button>
            <button
              type="button"
              className="rounded-full p-1 text-zinc-700 transition hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white"
              aria-label="Comment"
            >
              <FiMessageCircle className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="rounded-full p-1 text-zinc-700 transition hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white"
              aria-label="Share"
            >
              <FiSend className="-rotate-12 h-6 w-6" />
            </button>
          </div>
          <button
            type="button"
            onClick={toggleSaved}
            className={cn(
              "rounded-full p-1 transition",
              saved
                ? "text-emerald-500 hover:text-emerald-400"
                : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white",
            )}
            aria-label={saved ? "Unsave" : "Save"}
          >
            <FiBookmark
              className={cn(
                "h-6 w-6",
                saved ? "fill-emerald-500 text-emerald-500" : undefined,
              )}
            />
          </button>
        </div>

        <div className="text-sm">
          <p className="font-semibold">
            {likes.toLocaleString()} {likes === 1 ? "like" : "likes"}
          </p>
        </div>

        <div className="space-y-1 text-sm">
          <p>
            <span className="font-semibold">{post.author.username}</span>{" "}
            <span>{post.caption}</span>
          </p>
          {post.tags && (
            <div className="flex flex-wrap gap-1 text-xs text-sky-600">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2 text-sm">
          {comments.slice(-2).map((comment) => (
            <p key={comment.id}>
              <span className="font-semibold">{comment.author.username}</span>{" "}
              <span>{comment.message}</span>
            </p>
          ))}
          {comments.length > 2 && (
            <button
              type="button"
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              View all {comments.length} comments
            </button>
          )}
        </div>

        <time className="block text-[11px] uppercase tracking-wide text-zinc-400">
          {timeAgo}
        </time>

        <form
          onSubmit={handleSubmitComment}
          className="flex items-center gap-2 border-t border-zinc-200 pt-3 text-sm dark:border-zinc-800"
        >
          <input
            type="text"
            value={commentDraft}
            onChange={(event) => setCommentDraft(event.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
          <button
            type="submit"
            disabled={!commentDraft.trim()}
            className={cn(
              "text-sm font-semibold transition",
              commentDraft.trim()
                ? "text-sky-500 hover:text-sky-400"
                : "text-zinc-300 dark:text-zinc-500",
            )}
          >
            Post
          </button>
        </form>
      </div>
    </article>
  );
}
