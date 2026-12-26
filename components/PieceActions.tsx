"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function PieceActions({
  pieceId,
  ownerId,
  imagePath,
  initialLikeCount,
}: {
  pieceId: string;
  ownerId: string;
  imagePath: string;
  initialLikeCount: number;
}) {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        setLoading(false);
        return;
      }

      setUserId(data.user.id);

      const [{ data: like }, { data: save }] = await Promise.all([
        supabase
          .from("likes")
          .select("piece_id")
          .eq("user_id", data.user.id)
          .eq("piece_id", pieceId)
          .maybeSingle(),
        supabase
          .from("saves")
          .select("piece_id")
          .eq("user_id", data.user.id)
          .eq("piece_id", pieceId)
          .maybeSingle(),
      ]);

      setLiked(Boolean(like));
      setSaved(Boolean(save));
      setLoading(false);
    }

    load();
  }, [pieceId]);

  async function toggleLike() {
    if (!userId) return;

    const supabase = createClient();

    if (liked) {
      const { error } = await supabase
        .from("likes")
        .delete()
        .eq("user_id", userId)
        .eq("piece_id", pieceId);

      if (!error) {
        setLiked(false);
        setLikeCount((count) => Math.max(0, count - 1));
      }
    } else {
      const { error } = await supabase.from("likes").insert({
        user_id: userId,
        piece_id: pieceId,
      });

      if (!error) {
        setLiked(true);
        setLikeCount((count) => count + 1);
      }
    }
  }

  async function toggleSave() {
    if (!userId) return;

    const supabase = createClient();

    if (saved) {
      const { error } = await supabase
        .from("saves")
        .delete()
        .eq("user_id", userId)
        .eq("piece_id", pieceId);

      if (!error) setSaved(false);
    } else {
      const { error } = await supabase.from("saves").insert({
        user_id: userId,
        piece_id: pieceId,
      });

      if (!error) setSaved(true);
    }
  }

  async function deletePiece() {
    if (!window.confirm("Delete this piece from Museboard forever?")) return;

    const supabase = createClient();
    const { error } = await supabase
      .from("pieces")
      .delete()
      .eq("id", pieceId);

    if (error) {
      setMessage(error.message);
      return;
    }

    await supabase.storage.from("museboard-images").remove([imagePath]);
    router.push("/profile");
    router.refresh();
  }

  if (loading) {
    return <p className="archive-label">Opening archive actions…</p>;
  }

  if (!userId) {
    return (
      <div className="flex flex-wrap gap-3">
        <Link href="/login" className="btn-cherry">
          Sign in to like or save
        </Link>
        <span className="chip">♥ {likeCount} likes</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={toggleLike}
          className={liked ? "btn-cherry" : "btn-ghost"}
        >
          {liked ? "♥ Liked" : "♡ Like"} · {likeCount}
        </button>

        <button
          type="button"
          onClick={toggleSave}
          className={saved ? "btn-ink" : "btn-ghost"}
        >
          {saved ? "Saved to archive" : "Save muse"}
        </button>

        {userId === ownerId ? (
          <button type="button" onClick={deletePiece} className="btn-ghost">
            Delete piece
          </button>
        ) : null}
      </div>

      {message ? <p className="mt-3 text-sm text-[#b3122f]">{message}</p> : null}
    </div>
  );
}