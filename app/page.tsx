import Link from "next/link";
import Nav from "@/components/Nav";
import PieceCard from "@/components/PieceCard";
import { getCollections, getPublicPieces } from "@/lib/data";

const categories = [
  "All",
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

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q || "").trim().toLowerCase();
  const category = params.category || "All";

  const [allPieces, collections] = await Promise.all([
    getPublicPieces(),
    getCollections(false),
  ]);

  const pieces = allPieces.filter((piece) => {
    const matchesCategory =
      category === "All" || piece.category === category;

    const haystack = [
      piece.title,
      piece.note,
      piece.category,
      piece.mood,
      piece.location,
      piece.owner_name,
      piece.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && (!query || haystack.includes(query));
  });

  return (
    <main className="min-h-screen overflow-hidden pb-20">
      <Nav />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="fade-up grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="paper-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="archive-label text-[#b3122f]">
                Fashion editorial · Digital archive
              </p>
              <p className="archive-label">Vol. 01 / 2026</p>
            </div>

            <h1 className="font-serif-display mt-8 max-w-3xl text-5xl font-black leading-[0.95] sm:text-7xl">
              Collect what your eye keeps returning to.
            </h1>

            <p className="chrome-script font-script-display mt-2 whitespace-nowrap text-[4rem] leading-[0.95] min-[420px]:text-[4.75rem] sm:text-[9rem]">
              Museboard
            </p>

            <div className="thin-rule mt-4 grid gap-6 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-xl text-lg leading-8 text-[#6f675d]">
                A moodboard for your muses — doodles, photographs, makeup
                looks, movie stills, café corners and quiet escapes, filed
                into collections that actually stay saved.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/upload" className="btn-cherry">
                  Add a muse
                </Link>
                <Link href="/collections" className="btn-ghost">
                  Browse collections
                </Link>
              </div>
            </div>
          </div>

          <div className="green-archive relative min-h-[520px] overflow-hidden rounded-[2rem] p-6 text-[#fffaf1] sm:p-8">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#f3c6d3]/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-[#a9b79a]/40 blur-3xl" />

            <div className="relative flex gap-2">
              <span className="folder-tab bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                Places
              </span>
              <span className="folder-tab bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                Journal
              </span>
              <span className="folder-tab bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                Archive
              </span>
            </div>

            <div className="glass-folder relative mt-0 rounded-[1.6rem] rounded-tl-none p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <p className="archive-label leading-6">
                  Location:
                  <br />
                  Indore, India
                </p>
                <p className="archive-label text-right leading-6">
                  Date:
                  <br />
                  {new Intl.DateTimeFormat("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date())}
                </p>
              </div>

              <h2 className="font-serif-display mt-10 text-6xl font-black leading-[0.92] sm:text-7xl">
                Quiet
                <br />
                Escapes
              </h2>

              <div className="mt-10 flex items-center gap-4">
                <span className="h-px flex-1 bg-white/50" />
                <span>✦</span>
                <span className="h-px flex-1 bg-white/50" />
              </div>

              <p className="archive-label mt-6 text-center leading-7">
                Moments offline.
                <br />
                Memories online forever.
              </p>

              <div className="mt-10 flex items-center justify-between border-t border-white/40 pt-5">
                <span className="archive-label">
                  ▱ {allPieces.length} items
                </span>
                <span className="archive-label">
                  {collections.length} collections
                </span>
                <span className="archive-label">View ▦</span>
              </div>
            </div>

            <p className="red-script relative mt-6 text-right text-5xl text-[#f3c6d3]">
              your archive, but prettier
            </p>
          </div>
        </div>
      </section>
            <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="binder-page p-6 pl-12 sm:p-10">
          <div className="binder-holes" />

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="archive-label text-[#b3122f]">
                Archive index / 001
              </p>
              <h2 className="font-serif-display mt-3 text-4xl font-black leading-none text-[#171512] sm:text-5xl">
                Selected
                <br />
                Muses
              </h2>
              <p className="red-script mt-3 text-5xl">
                recently filed &amp; loved
              </p>
            </div>

            <div>
              <form action="/" className="flex flex-col gap-3 sm:flex-row">
                <input
                  name="q"
                  defaultValue={params.q || ""}
                  className="field flex-1"
                  placeholder="Search titles, moods, tags, places…"
                />
                {category !== "All" ? (
                  <input type="hidden" name="category" value={category} />
                ) : null}
                <button type="submit" className="btn-ink">
                  Search archive
                </button>
              </form>

              <div className="mt-5 flex flex-wrap gap-2">
                {categories.map((item) => {
                  const href =
                    item === "All"
                      ? "/"
                      : "/?category=" + encodeURIComponent(item);

                  return (
                    <Link
                      key={item}
                      href={href}
                      className={
                        category === item
                          ? "chip border-[#17130f] bg-[#17130f] text-white"
                          : "chip"
                      }
                    >
                      {item}
                    </Link>
                  );
                })}
              </div>

              <p className="archive-label mt-6 text-[#171512]">
                Showing {pieces.length} of {allPieces.length} public pieces
              </p>
            </div>
          </div>

          <div className="dotted-rule mt-9 pt-9">
            {pieces.length ? (
              <div className="masonry">
                {pieces.map((piece, index) => (
                  <PieceCard key={piece.id} piece={piece} index={index} />
                ))}
              </div>
            ) : (
              <div className="blush-archive rounded-[1.6rem] px-6 py-16 text-center">
                <p className="font-script-display text-7xl text-[#b3122f]">
                  the archive is waiting
                </p>
                <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6f675d]">
                  No public muses match this view yet. Add the first
                  photograph, doodle, makeup look or beautiful little thing
                  your eye cannot leave alone.
                </p>
                <Link href="/upload" className="btn-cherry mt-7">
                  File the first muse
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="paper-panel rounded-[2rem] p-7 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="archive-label text-[#b3122f]">
                  Collection index
                </p>
                <h2 className="font-serif-display mt-2 text-5xl font-black">
                  Little archives
                </h2>
              </div>
              <Link href="/collections" className="btn-ghost">
                View all
              </Link>
            </div>

            <div className="mt-7">
              {collections.length ? (
                collections.slice(0, 6).map((collection, index) => (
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
                        {collection.description || "A curated Museboard collection."}
                      </span>
                    </span>
                    <span className="red-script text-3xl">open →</span>
                  </Link>
                ))
              ) : (
                <p className="rounded-2xl bg-white/60 p-5 leading-7 text-[#6f675d]">
                  No public collections yet. Your first one could be
                  “Tanushka’s favourites.”
                </p>
              )}
            </div>
          </div>

          <div className="blush-archive relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <p className="archive-label text-[#b3122f]">
              How Museboard works
            </p>
            <h2 className="font-serif-display mt-3 text-5xl font-black leading-[0.95]">
              Not another camera roll.
            </h2>
            <p className="mt-5 leading-8 text-[#6f675d]">
              Every muse gets a title, a journal note, a mood, tags and a
              place in a collection. Keep it public for the gallery, or
              private in your own archive.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex gap-4">
                <span className="archive-label pt-1">01</span>
                <p>
                  <strong>Collect</strong> the image before it disappears
                  into your camera roll.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="archive-label pt-1">02</span>
                <p>
                  <strong>Curate</strong> it into a named collection with a
                  mood and a note.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="archive-label pt-1">03</span>
                <p>
                  <strong>Return</strong> later — sign out, sign back in,
                  and your archive is still there.
                </p>
              </div>
            </div>

            <p className="red-script mt-9 text-right text-5xl">
              made to be revisited
            </p>
          </div>
        </div>
      </section>

      <footer className="mx-auto mt-14 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <p className="font-script-display text-5xl">Museboard</p>
        <p className="archive-label">
          A moodboard for your muses · Built by Tanushka Kamle
        </p>
      </footer>
    </main>
  );
}