"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Collection } from "@/lib/types";

const categories = [
  "Inspiration",
  "Doodle",
  "Photograph",
  "Makeup",
  "Movie still",
  "Café",
  "Fashion",
  "Places",
  "Journal",
];

const moods = [
  "Dreamy",
  "Cherry",
  "Quiet",
  "Golden",
  "Noir",
  "Blush",
  "Wild",
  "Soft",
];

export default function UploadForm({
  userId,
  collections,
}: {
  userId: string;
  collections: Collection[];
}) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState("Inspiration");
  const [mood, setMood] = useState("Dreamy");
  const [tags, setTags] = useState("");
  const [location, setLocation] = useState("");
  const [collectionId, setCollectionId] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function chooseFile(selected: File | null) {
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : "");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!file) {
      setMessage("Choose an image first.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("That image is larger than 10 MB. Choose a smaller one.");
      return;
    }

    setLoading(true);
    setMessage("");

    const supabase = createClient();
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path =
      userId +
      "/" +
      Date.now() +
      "-" +
      Math.random().toString(36).slice(2, 10) +
      "." +
      extension;

    const { error: uploadError } = await supabase.storage
      .from("museboard-images")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      setMessage(uploadError.message);
      setLoading(false);
      return;
    }

    const cleanTags = tags
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 8);

    const { data, error } = await supabase
      .from("pieces")
      .insert({
        owner_id: userId,
        collection_id: collectionId || null,
        title: title.trim(),
        note: note.trim(),
        image_path: path,
        category,
        mood,
        tags: cleanTags,
        location: location.trim(),
        is_public: isPublic,
        file_size: file.size,
      })
      .select("id")
      .single();

    if (error) {
      await supabase.storage.from("museboard-images").remove([path]);
      setMessage(error.message);
      setLoading(false);
      return;
    }

    router.push("/piece/" + data.id);
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <label className="block cursor-pointer">
          <span className="archive-label mb-3 block">Your muse</span>
          <span className="polaroid block rotate-[-1deg]">
            {preview ? (
              <img
                src={preview}
                alt="Selected muse preview"
                className="max-h-[620px] w-full object-cover"
              />
            ) : (
              <span className="flex aspect-[4/5] flex-col items-center justify-center bg-[#f3c6d3]/60 p-8 text-center">
                <span className="font-script-display text-7xl text-[#b3122f]">
                  add a muse
                </span>
                <span className="archive-label mt-5">
                  JPG · PNG · WebP · GIF · Max 10 MB
                </span>
              </span>
            )}
            <span className="red-script block px-2 pt-4 text-center text-4xl">
              {title || "untitled muse"}
            </span>
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(event) =>
              chooseFile(event.target.files?.[0] || null)
            }
          />
        </label>
        <p className="mt-4 text-center text-sm text-[#6f675d]">
          Click the polaroid to choose or replace the image.
        </p>
      </div>

      <div className="space-y-5">
        <label className="block">
          <span className="archive-label mb-2 block">Title</span>
          <input
            className="field font-serif-display text-2xl font-bold"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Golden hour, Indore"
            required
          />
        </label>

        <label className="block">
          <span className="archive-label mb-2 block">Journal note</span>
          <textarea
            className="field min-h-32 resize-y"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Why did your eye keep returning to this?"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="archive-label mb-2 block">Category</span>
            <select
              className="field"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="archive-label mb-2 block">Mood</span>
            <select
              className="field"
              value={mood}
              onChange={(event) => setMood(event.target.value)}
            >
              {moods.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="archive-label mb-2 block">Collection</span>
            <select
              className="field"
              value={collectionId}
              onChange={(event) => setCollectionId(event.target.value)}
            >
              <option value="">No collection yet</option>
              {collections.map((collection) => (
                <option key={collection.id} value={collection.id}>
                  {collection.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="archive-label mb-2 block">Location</span>
            <input
              className="field"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Indore, India"
            />
          </label>
        </div>

        <label className="block">
          <span className="archive-label mb-2 block">
            Tags, separated by commas
          </span>
          <input
            className="field"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="cherry, editorial, golden hour"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white/60 p-4">
          <span>
            <span className="block font-bold">Show in the public gallery</span>
            <span className="text-sm text-[#6f675d]">
              Turn this off to keep the piece in your private archive.
            </span>
          </span>
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(event) => setIsPublic(event.target.checked)}
            className="h-6 w-6 accent-[#b3122f]"
          />
        </label>

        {message ? (
          <p className="rounded-2xl border border-[#b3122f]/30 bg-[#f3c6d3]/40 p-4 text-sm leading-6">
            {message}
          </p>
        ) : null}

        <button type="submit" disabled={loading} className="btn-cherry w-full">
          {loading ? "Filing your muse…" : "Add to Museboard"}
        </button>
      </div>
    </form>
  );
}