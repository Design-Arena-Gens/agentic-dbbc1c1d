"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiCompass,
  FiHeart,
  FiHome,
  FiMessageCircle,
  FiPlusSquare,
  FiSearch,
  FiUser,
} from "react-icons/fi";
import Image from "next/image";

const mainNavItems = [
  { id: "home", icon: FiHome, label: "Home" },
  { id: "search", icon: FiCompass, label: "Explore" },
  { id: "reels", icon: FiVideo, label: "Reels" },
  { id: "messages", icon: FiMessageCircle, label: "Messages" },
  { id: "notifications", icon: FiHeart, label: "Notifications" },
  { id: "create", icon: FiPlusSquare, label: "Create" },
  { id: "profile", icon: FiUser, label: "Profile" },
];

function FiVideo(props: React.ComponentProps<"svg">) {
  // Minimal outline reel icon built with svg path
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4.5 6.75c0-1.243 1.007-2.25 2.25-2.25h6.75l6 4.5v8.25c0 1.243-1.007 2.25-2.25 2.25h-10.5c-1.243 0-2.25-1.007-2.25-2.25z" />
      <path d="M13.5 4.5v2.25c0 1.243 1.007 2.25 2.25 2.25H19.5" />
    </svg>
  );
}

export function TopNav() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-semibold tracking-tight"
        >
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Instagram_logo.svg"
            alt="Logo"
            width={32}
            height={32}
            className="hidden h-10 w-10 dark:invert sm:block"
          />
          <span className="font-medium">InstaSphere</span>
        </Link>
        <div className="relative hidden w-full max-w-sm md:block">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            placeholder="Search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-zinc-100/80 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-zinc-400 focus:bg-white focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
          />
        </div>
        <nav className="flex items-center gap-1">
          {mainNavItems.map(({ icon: Icon, id, label }) => (
            <button
              key={id}
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-zinc-600 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label={label}
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
          <button
            type="button"
            className="ml-1 hidden h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-zinc-200 transition hover:opacity-75 dark:border-zinc-700 md:flex"
          >
            <Image
              src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=96&auto=format&fit=facearea&facepad=2"
              alt="Your avatar"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </button>
        </nav>
      </div>
    </header>
  );
}
