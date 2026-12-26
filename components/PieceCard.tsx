import Link from "next/link";
import { formatDate } from "@/lib/data";
import type { PieceWithDetails } from "@/lib/types";

export default function PieceCard({
  piece,
  index = 0,
}: {
  piece: PieceWithDetails;
  index?: number;
}) {
  const rotation =
    index % 4 === 0
      ? "-rotate-1"
      : index % 4 === 1
        ? "rotate-1"
        : index % 4 === 2
          ? "-rotate-[0.4deg]"
          : "rotate-[0.6deg]";

  return (
    <article className={"masonry-item relative " + rotation}>
      <div className="tape -top-3 left-1/2 z-10 -translate-x-1/2" />

      <Link href={"/piece/" + piece.id} className="polaroid block">
        {piece.image_url ? (
          <img
            src={piece.image_url}
            alt={piece.title}
            className="w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center bg-[#f3c6d3] p-8 text-center">
            <span className="font-script-display text-5xl text-[#b3122f]">
              muse
            </span>
          </div>
        )}

        <div className="px-2 pb-2 pt-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif-display text-2xl font-bold leading-tight">
              {piece.title}
            </h3>
            <span className="red-script shrink-0 text-3xl leading-none">
              {piece.mood}
            </span>
          </div>

          {piece.note ? (
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#6f675d]">
              {piece.note}
            </p>
          ) : null}

          <div className="dotted-rule mt-4 flex flex-wrap items-center justify-between gap-2 pt-3">
            <span className="archive-label">
              {piece.category} · {formatDate(piece.created_at)}
            </span>
            <span className="archive-label text-[#b3122f]">
              ♥ {piece.like_count}
            </span>
          </div>

          <p className="mt-2 text-xs text-[#6f675d]">
            Curated by{" "}
            <span className="font-bold text-[#171512]">
              {piece.owner_name}
            </span>{" "}
            @{piece.owner_username}
            {piece.is_public ? "" : " · Private"}
          </p>
        </div>
      </Link>
    </article>
  );
}