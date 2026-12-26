import { cache } from "react";
import { createClient } from "./supabase/server";
import type { Collection, Piece, PieceWithDetails, Profile } from "./types";

export const getCurrentUserId = cache(async (): Promise<string | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) return null;
  return data.claims.sub;
});

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export const getCurrentProfile = cache(
  async (): Promise<Profile | null> => {
    const userId = await getCurrentUserId();
    if (!userId) return null;

    const supabase = await createClient();

    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id, username, display_name, bio, avatar_url, created_at")
      .eq("id", userId)
      .maybeSingle();

    if (existingProfile) {
      return existingProfile as Profile;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user || user.id !== userId) return null;

    const metadata = user.user_metadata || {};
    const emailName = (user.email || "museboard").split("@")[0];

    const displayName =
      typeof metadata.display_name === "string" && metadata.display_name.trim()
        ? metadata.display_name.trim()
        : emailName;

    const requestedUsername =
      typeof metadata.username === "string" && metadata.username.trim()
        ? metadata.username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "")
        : emailName.toLowerCase().replace(/[^a-z0-9_]/g, "");

    const baseUsername = requestedUsername || "museboard";

    const firstAttempt = await supabase
      .from("profiles")
      .insert({
        id: userId,
        username: baseUsername,
        display_name: displayName,
        bio: "",
        avatar_url: "",
      })
      .select("id, username, display_name, bio, avatar_url, created_at")
      .single();

    if (firstAttempt.data) {
      return firstAttempt.data as Profile;
    }

    const fallbackUsername =
      baseUsername + "_" + userId.replace(/-/g, "").slice(0, 6);

    const secondAttempt = await supabase
      .from("profiles")
      .insert({
        id: userId,
        username: fallbackUsername,
        display_name: displayName,
        bio: "",
        avatar_url: "",
      })
      .select("id, username, display_name, bio, avatar_url, created_at")
      .single();

    return (secondAttempt.data as Profile) || null;
  }
);

async function addDetails(pieces: Piece[]): Promise<PieceWithDetails[]> {
  if (pieces.length === 0) return [];

  const supabase = await createClient();
  const ownerIds = Array.from(new Set(pieces.map((piece) => piece.owner_id)));
  const pieceIds = pieces.map((piece) => piece.id);
  const paths = pieces.map((piece) => piece.image_path);

  const [{ data: profiles }, { data: likes }, { data: signed }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id, username, display_name, bio, avatar_url, created_at")
        .in("id", ownerIds),
      supabase.from("likes").select("piece_id").in("piece_id", pieceIds),
      supabase.storage
        .from("museboard-images")
        .createSignedUrls(paths, 60 * 60),
    ]);

  const profileMap = new Map<string, Profile>();
  ((profiles || []) as Profile[]).forEach((profile) => {
    profileMap.set(profile.id, profile);
  });

  const likeMap = new Map<string, number>();
  (likes || []).forEach((like: { piece_id: string }) => {
    likeMap.set(like.piece_id, (likeMap.get(like.piece_id) || 0) + 1);
  });

  const urlMap = new Map<string, string>();
  (signed || []).forEach((item) => {
    if (item.path && item.signedUrl) {
      urlMap.set(item.path, item.signedUrl);
    }
  });

  return pieces.map((piece) => {
    const owner = profileMap.get(piece.owner_id);

    return {
      ...piece,
      image_url: urlMap.get(piece.image_path) || "",
      owner_name: owner?.display_name || "Museboard curator",
      owner_username: owner?.username || "museboard",
      like_count: likeMap.get(piece.id) || 0,
    };
  });
}
export async function getPublicPieces(): Promise<PieceWithDetails[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("pieces")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: false })
    .limit(60);

  return addDetails((data || []) as Piece[]);
}

export async function getPieceById(
  id: string
): Promise<PieceWithDetails | null> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("pieces")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) return null;

  const pieces = await addDetails([data as Piece]);
  return pieces[0] || null;
}

export async function getMyPieces(): Promise<PieceWithDetails[]> {
  const userId = await getCurrentUserId();
  if (!userId) return [];

  const supabase = await createClient();
  const { data } = await supabase
    .from("pieces")
    .select("*")
    .eq("owner_id", userId)
    .order("created_at", { ascending: false });

  return addDetails((data || []) as Piece[]);
}

export async function getSavedPieces(): Promise<PieceWithDetails[]> {
  const userId = await getCurrentUserId();
  if (!userId) return [];

  const supabase = await createClient();
  const { data: saves } = await supabase
    .from("saves")
    .select("piece_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const ids = (saves || []).map(
    (save: { piece_id: string }) => save.piece_id
  );

  if (ids.length === 0) return [];

  const { data } = await supabase.from("pieces").select("*").in("id", ids);
  const pieces = (data || []) as Piece[];
  const pieceMap = new Map(pieces.map((piece) => [piece.id, piece]));
  const orderedPieces = ids
    .map((id) => pieceMap.get(id))
    .filter((piece): piece is Piece => Boolean(piece));

  return addDetails(orderedPieces);
}

export async function getCollections(
  onlyMine = false
): Promise<Collection[]> {
  const supabase = await createClient();

  let query = supabase
    .from("collections")
    .select("*")
    .order("created_at", { ascending: false });

  if (onlyMine) {
    const userId = await getCurrentUserId();
    if (!userId) return [];
    query = query.eq("owner_id", userId);
  } else {
    query = query.eq("is_public", true);
  }

  const { data } = await query;
  return (data || []) as Collection[];
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatBytes(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}