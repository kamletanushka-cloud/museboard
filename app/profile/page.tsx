import { redirect } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import PieceCard from "@/components/PieceCard";
import {
  formatDate,
  getCollections,
  getCurrentProfile,
  getMyPieces,
  getSavedPieces,
} from "@/lib/data";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();

  if (!profile) {
  redirect("/login");
}

  const [myPieces, savedPieces, collections] = await Promise.all([
    getMyPieces(),
    getSavedPieces(),
    getCollections(true),
  ]);

  const publicCount = myPieces.filter((piece) => piece.is_public).length;
  const privateCount = myPieces.length - publicCount;

  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="binder-page p-7 sm:p-10">
          <div className="binder-holes" />

          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="archive-label text-[#b3122f]">
                Personal work archive
              </p>

              <div className="mt-6 flex items-start gap-5">
                <div className="flex h-24 w-24 shrink-0 rotate-[-3deg] items-center justify-center rounded-[1.4rem] bg-[#17130f] font-script-display text-6xl text-[#f3c6d3] shadow-xl">
                  {profile.display_name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h1 className="font-serif-display text-5xl font-black leading-[0.95] sm:text-6xl">
                    {profile.display_name}
                  </h1>
                  <p className="archive-label mt-3">
                    @{profile.username} · Curator since{" "}
                    {formatDate(profile.created_at)}
                  </p>
                </div>
              </div>

              <p className="red-script mt-7 text-5xl">
                {profile.display_name}’s favourites live here
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#6f675d]">
                {profile.bio ||
                  "Collecting beautiful things, quiet escapes and images the eye refuses to forget."}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/upload" className="btn-cherry">
                  Add a muse
                </Link>
                <Link href="/collections" className="btn-ghost">
                  New collection
                </Link>
              </div>
            </div>

            <div className="grid content-start gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[#17130f] p-6 text-white">
                <p className="font-serif-display text-5xl font-black">
                  {myPieces.length}
                </p>
                <p className="archive-label mt-2 text-white/70">
                  Pieces filed
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-[#f3c6d3]/70 p-6">
                <p className="font-serif-display text-5xl font-black">
                  {collections.length}
                </p>
                <p className="archive-label mt-2">Collections</p>
              </div>

              <div className="rounded-[1.5rem] bg-[#a9b79a]/50 p-6">
                <p className="font-serif-display text-5xl font-black">
                  {savedPieces.length}
                </p>
                <p className="archive-label mt-2">Saved muses</p>
              </div>

              <div className="rounded-[1.5rem] bg-white/70 p-6">
                <p className="font-serif-display text-3xl font-black">
                  {publicCount} public
                </p>
                <p className="mt-1 font-serif-display text-3xl font-black text-[#b3122f]">
                  {privateCount} private
                </p>
                <p className="archive-label mt-2">Visibility</p>
              </div>
            </div>
          </div>
                    <div className="dotted-rule mt-10 pt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="archive-label text-[#b3122f]">
                  Collection index
                </p>
                <h2 className="font-serif-display mt-2 text-4xl font-black">
                  {profile.display_name}’s collections
                </h2>
              </div>
              <span className="red-script text-4xl">
                {collections.length} little archives
              </span>
            </div>

            <div className="mt-6">
              {collections.length ? (
                collections.map((collection, index) => {
                  const count = myPieces.filter(
                    (piece) => piece.collection_id === collection.id
                  ).length;

                  return (
                    <Link
                      key={collection.id}
                      href={"/collections#" + collection.id}
                      className="index-row"
                    >
                      <span className="archive-label">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="font-serif-display block text-2xl font-bold">
                          {collection.name}
                        </span>
                        <span className="text-sm text-[#6f675d]">
                          {collection.description ||
                            "A curated Museboard collection."}
                        </span>
                      </span>
                      <span className="archive-label text-right">
                        {count} pieces
                        <br />
                        {collection.is_public ? "Public" : "Private"}
                      </span>
                    </Link>
                  );
                })
              ) : (
                <p className="rounded-2xl bg-white/60 p-5 leading-7 text-[#6f675d]">
                  No collections yet. Start with “{profile.display_name}’s
                  favourites.”
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="paper-panel rounded-[2rem] p-7 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="archive-label text-[#b3122f]">
                Selected work / Personal archive
              </p>
              <h2 className="font-serif-display mt-2 text-5xl font-black">
                My muses
              </h2>
            </div>
            <p className="red-script text-5xl">
              {myPieces.length} filed so far
            </p>
          </div>

          <div className="thin-rule mt-8 pt-8">
            {myPieces.length ? (
              <div className="masonry">
                {myPieces.map((piece, index) => (
                  <PieceCard key={piece.id} piece={piece} index={index} />
                ))}
              </div>
            ) : (
              <div className="blush-archive rounded-[1.6rem] px-6 py-14 text-center">
                <p className="font-script-display text-7xl text-[#b3122f]">
                  your first muse is waiting
                </p>
                <p className="mx-auto mt-3 max-w-lg leading-7 text-[#6f675d]">
                  Upload a doodle, photograph, makeup look or movie still
                  and give it a place in your archive.
                </p>
                <Link href="/upload" className="btn-cherry mt-7">
                  Add your first muse
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
            <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="green-archive rounded-[2rem] p-7 text-[#fffaf1] sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="archive-label text-[#f3c6d3]">
                Saved archive / Private list
              </p>
              <h2 className="font-serif-display mt-2 text-5xl font-black">
                {profile.display_name}’s saved muses
              </h2>
            </div>
            <p className="red-script text-5xl text-[#f3c6d3]">
              {savedPieces.length} kept close
            </p>
          </div>

          <div className="mt-8 rounded-[1.6rem] bg-[#fffaf1] p-5 text-[#17130f] sm:p-8">
            {savedPieces.length ? (
              <div className="masonry">
                {savedPieces.map((piece, index) => (
                  <PieceCard key={piece.id} piece={piece} index={index} />
                ))}
              </div>
            ) : (
              <div className="py-10 text-center">
                <p className="font-script-display text-6xl text-[#b3122f]">
                  nothing saved yet
                </p>
                <p className="mx-auto mt-3 max-w-lg leading-7 text-[#6f675d]">
                  When you save a muse from the gallery, it will appear here
                  in your named private list — never invisibly.
                </p>
                <Link href="/" className="btn-ink mt-6">
                  Browse the gallery
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}