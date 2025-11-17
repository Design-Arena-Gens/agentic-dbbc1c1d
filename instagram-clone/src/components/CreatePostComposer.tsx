"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiImage, FiSmile } from "react-icons/fi";
import { cn } from "@/lib/utils";

export function CreatePostComposer() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [caption, setCaption] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? [];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleReset = () => {
    setCaption("");
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    handleReset();
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-dashed border-zinc-200 bg-white shadow-sm transition hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
        <header className="flex items-center gap-3">
          <div className="relative h-10 w-10">
            <Image
              src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=96&auto=format&fit=facearea&facepad=2"
              alt="You"
              fill
              sizes="40px"
              className="rounded-full object-cover"
            />
          </div>
          <div className="flex-1 rounded-full border border-zinc-200 bg-zinc-100/70 px-4 py-2 text-sm text-zinc-500 transition focus-within:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
            <input
              type="text"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              placeholder="Write a caption..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400 dark:text-zinc-100"
            />
          </div>
        </header>

        {previewUrl && (
          <div className="relative aspect-video rounded-xl bg-zinc-100 dark:bg-zinc-800">
            <Image
              src={previewUrl}
              alt="Selected preview"
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              unoptimized
              className="rounded-xl object-cover"
              onLoad={() => URL.revokeObjectURL(previewUrl)}
            />
          </div>
        )}

        <footer className="flex items-center gap-3 text-sm text-zinc-500">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={triggerFilePicker}
            className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 font-semibold transition hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:text-zinc-200"
          >
            <FiImage />
            Add photo
          </button>
          <button
            type="button"
            className="rounded-lg border border-zinc-200 p-2 transition hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:text-zinc-200"
            aria-label="Add emoji"
          >
            <FiSmile />
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-500 transition hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              Clear
            </button>
            <button
              type="submit"
              className={cn(
                "rounded-lg bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white transition",
                caption || previewUrl
                  ? "opacity-100"
                  : "pointer-events-none opacity-60",
              )}
              disabled={!caption && !previewUrl}
            >
              Share
            </button>
          </div>
        </footer>
      </form>
    </section>
  );
}
