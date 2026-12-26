import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import PieceActions from "@/components/PieceActions";
import { formatBytes, formatDate, getPieceById } from "@/lib/data";

export default async function PiecePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const piece = await getPieceById(id);

  if (!piece) notFound();

  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="binder-page p-7 sm:p-10">
          <div className="binder-holes" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="archive-label text-[#b3122f]">
              ← Back to Selected Muses
            </Link>
            <p className="archive-label">
              Archive record · {piece.is_public ? "Public" : "Private"}
            </p>
          </div>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative">
              <div className="polaroid rotate-[-1deg]">
                <div className="tape -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-4deg]" />
                {piece.image_url ? (
                  <img
                    src={piece.image_url}
                    alt={piece.title}
                    className="max-h-[760px] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center bg-[#f3c6d3]/60">
                    <span className="font-script-display text-8xl text-[#b3122f]">
                      muse
                    </span>
                  </div>
                )}
                <p className="red-script px-3 pt-5 text-center text-5xl">
                  {piece.title}
                </p>
              </div>

              <p className="archive-label mt-6 text-center">
                Filed {formatDate(piece.created_at)} ·{" "}
                {formatBytes(piece.file_size)}
              </p>
            </div>

            <div>
              <p className="archive-label text-[#b3122f]">
                {piece.category} / {piece.mood}
              </p>

              <h1 className="font-serif-display mt-4 text-6xl font-black leading-[0.95] sm:text-7xl">
                {piece.title}
              </h1>

              <p className="red-script mt-3 text-5xl">
                a {piece.mood.toLowerCase()} little muse
              </p>

              {piece.note ? (
                <p className="mt-7 text-lg leading-9 text-[#6f675d]">
                  {piece.note}
                </p>
              ) : (
                <p className="mt-7 leading-8 text-[#6f675d]">
                  No journal note was filed with this muse.
                </p>
              )}
                            <div className="dotted-rule mt-9 space-y-0 pt-2">
                <div className="index-row">
                  <span className="archive-label">Curator</span>
                  <span className="font-serif-display text-2xl font-bold">
                    {piece.owner_name}
                  </span>
                  <span className="archive-label">
                    @{piece.owner_username}
                  </span>
                </div>

                <div className="index-row">
                  <span className="archive-label">Location</span>
                  <span className="font-serif-display text-2xl font-bold">
                    {piece.location || "Somewhere beautiful"}
                  </span>
                  <span className="red-script text-3xl">filed here</span>
                </div>

                <div className="index-row">
                  <span className="archive-label">Visibility</span>
                  <span className="font-serif-display text-2xl font-bold">
                    {piece.is_public ? "Public gallery" : "Private archive"}
                  </span>
                  <span className="archive-label">
                    {piece.is_public ? "Visible to all" : "Owner only"}
                  </span>
                </div>

                <div className="index-row">
                  <span className="archive-label">Likes</span>
                  <span className="font-serif-display text-2xl font-bold">
                    {piece.like_count}
                  </span>
                  <span className="red-script text-3xl">kept close</span>
                </div>
              </div>

              {piece.tags.length ? (
                <div className="mt-8">
                  <p className="archive-label mb-3">Index tags</p>
                  <div className="flex flex-wrap gap-2">
                    {piece.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={"/?q=" + encodeURIComponent(tag)}
                        className="chip"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-9 rounded-[1.5rem] bg-white/65 p-5">
                <p className="archive-label mb-4">Archive actions</p>
                <PieceActions
                  pieceId={piece.id}
                  ownerId={piece.owner_id}
                  imagePath={piece.image_path}
                  initialLikeCount={piece.like_count}
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/collections" className="btn-ghost">
                  Browse collections
                </Link>
                <Link href="/upload" className="btn-ink">
                  Add another muse
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}