export default function ProfileLoading() {
  return (
    <main className="min-h-screen pb-20">
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="binder-page p-8 text-center sm:p-14">
          <div className="binder-holes" />

          <p className="archive-label text-[#b3122f]">
            Personal work archive
          </p>

          <p className="font-script-display mt-4 text-7xl text-[#b3122f]">
            opening your archive…
          </p>

          <p className="mx-auto mt-4 max-w-md leading-7 text-[#6f675d]">
            Collecting your muses, collections and saved pieces.
          </p>

          <div className="mx-auto mt-8 h-2 max-w-sm overflow-hidden rounded-full bg-[#f3c6d3]/60">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#b3122f]" />
          </div>
        </div>
      </section>
    </main>
  );
}