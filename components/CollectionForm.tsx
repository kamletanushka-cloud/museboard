"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function CollectionForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase.from("collections").insert({
      owner_id: userId,
      name: name.trim(),
      description: description.trim(),
      is_public: isPublic,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setName("");
    setDescription("");
    setIsPublic(true);
    setMessage("Collection filed in your archive.");
    setLoading(false);
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block">
        <span className="archive-label mb-2 block">Collection name</span>
        <input
          className="field font-serif-display text-2xl font-bold"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Tanushka’s favourites"
          required
        />
      </label>

      <label className="block">
        <span className="archive-label mb-2 block">Description</span>
        <textarea
          className="field min-h-28 resize-y"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What belongs in this little archive?"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white/60 p-4">
        <span>
          <span className="block font-bold">Public collection</span>
          <span className="text-sm text-[#6f675d]">
            Other curators can discover it.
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
        <p className="rounded-2xl border border-black/10 bg-white/70 p-4 text-sm">
          {message}
        </p>
      ) : null}

      <button type="submit" disabled={loading} className="btn-ink w-full">
        {loading ? "Filing collection…" : "Create collection"}
      </button>
    </form>
  );
}