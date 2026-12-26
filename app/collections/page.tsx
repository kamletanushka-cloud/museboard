import Link from "next/link";
import CollectionForm from "@/components/CollectionForm";
import Nav from "@/components/Nav";
import PieceCard from "@/components/PieceCard";
import {
  formatDate,
  getCollections,
  getCurrentUser,
  getMyPieces,
  getPublicPieces,
} from "@/lib/data";

export default async function CollectionsPage() {
  const user = await getCurrentUser();

  const [publicCollections, myCollections, publicPieces, myPieces] =
    await Promise.all([
      getCollections(false),
      user ? getCollections(true) : Promise.resolve([]),
      getPublicPieces(),
      user ? getMyPieces() : Promise.resolve([]),
    ]);

  const collectionMap = new Map();
  [...myCollections, ...publicCollections].forEach((collection) => {
    collectionMap.set(collection.id, collection);
  });
  const collections = Array.from(collectionMap.values());

  const pieceMap = new Map();
  [...myPieces, ...publicPieces].forEach((piece) => {
    pieceMap.set(piece.id, piece);
  });
  const pieces = Array.from(pieceMap.values());

  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="blush-archive rounded-[2rem] p-7 sm:p-10">
            <p className="archive-label text-[#b3122f]">
              Work archive / Collections
            </p>
            <h1 className="font-serif-display mt-4 text-6xl font-black leading-[0.92] sm:text-7xl">
              Little
              <br />
              archives
            </h1>
            <p className="red-script mt-3 text-5xl">
              name the feeling, keep the pieces
            </p>
            <p className="mt-6 max-w-xl leading-8 text-[#6f675d]">
              A collection is where separate images become a point of view:
              Tanushka’s favourites, cherry editorial, quiet escapes, movie
              nights, café corners.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/70 p-5">
                <p className="font-serif-display text-4xl font-black">
                  {collections.length}
                </p>
                <p className="archive-label mt-1">Collections</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-5">
                <p className="font-serif-display text-4xl font-black">
                  {pieces.filter((piece) => piece.collection_id).length}
                </p>
                <p className="archive-label mt-1">Filed pieces</p>
              </div>
            </div>
          </div>

          <div className="binder-page p-7 sm:p-10">
            <div className="binder-holes" />
            <p className="archive-label text-[#b3122f]">
              New collection / Index card
            </p>
            <h2 className="font-serif-display mt-3 text-5xl font-black">
              Start a collection
            </h2>

            <div className="mt-7">
              {user ? (
                <CollectionForm userId={user.id} />
              ) : (
                <div className="rounded-[1.5rem] bg-[#f3c6d3]/40 p-7 text-center">
                  <p className="font-script-display text-6xl text-[#b3122f]">
                    sign in to curate
                  </p>
                  <p className="mx-auto mt-3 max-w-md leading-7 text-[#6f675d]">
                    Collections belong to a curator, so Museboard needs your
                    account before it can file one.
                  </p>
                  <Link href="/login" className="btn-cherry mt-6">
                    Sign in
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {collections.length ? (
            collections.map((collection, collectionIndex) => {
              const collectionPieces = pieces.filter(
                (piece) => piece.collection_id === collection.id
              );

              return (
                <article
                  key={collection.id}
                  id={collection.id}
                  className="binder-page scroll-mt-8 p-7 sm:p-10"
                >
                  <div className="binder-holes" />

                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <p className="archive-label text-[#b3122f]">
                        Collection{" "}
                        {String(collectionIndex + 1).padStart(2, "0")} ·{" "}
                        {collection.is_public ? "Public" : "Private"} ·{" "}
                        {formatDate(collection.created_at)}
                      </p>
                      <h2 className="font-serif-display mt-3 text-5xl font-black">
                        {collection.name}
                      </h2>
                      <p className="mt-3 max-w-2xl leading-7 text-[#6f675d]">
                        {collection.description ||
                          "A curated Museboard collection."}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-serif-display text-5xl font-black">
                        {collectionPieces.length}
                      </p>
                      <p className="archive-label">Pieces filed</p>
                      <p className="red-script mt-2 text-4xl">
                        {collectionPieces.length ? "open archive" : "waiting for muses"}
                      </p>
                    </div>
                  </div>

                  <div className="dotted-rule mt-8 pt-8">
                    {collectionPieces.length ? (
                      <div className="masonry">
                        {collectionPieces.map((piece, index) => (
                          <PieceCard
                            key={piece.id}
                            piece={piece}
                            index={index}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[1.5rem] bg-white/60 p-8 text-center">
                        <p className="font-script-display text-6xl text-[#b3122f]">
                          nothing filed yet
                        </p>
                        <p className="mt-3 text-[#6f675d]">
                          Upload a muse and choose this collection while
                          filing it.
                        </p>
                        <Link href="/upload" className="btn-ink mt-6">
                          Add a muse
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="paper-panel rounded-[2rem] p-10 text-center">
              <p className="font-script-display text-7xl text-[#b3122f]">
                the binder is empty
              </p>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6f675d]">
                Create the first collection above. “Tanushka’s favourites”
                sounds like a very good place to begin.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}