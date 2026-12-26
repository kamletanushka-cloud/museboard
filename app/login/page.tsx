import Nav from "@/components/Nav";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-8 sm:gap-8 sm:px-6 sm:pt-12 lg:grid-cols-[0.9fr_1fr] lg:px-8">
        <div className="binder-page rounded-[2rem] p-6 pl-12 text-[#171512] sm:p-12 sm:pl-20">
          <div className="binder-holes" />
          <p className="archive-label text-[#b3122f]">Returning curator</p>
          <h1 className="font-serif-display mt-3 text-4xl font-black text-[#171512] sm:text-5xl">
            Welcome back
          </h1>
          <p className="mb-8 mt-3 leading-7 text-[#6f675d]">
            Your collections, private pieces and saved muses are waiting in the
            archive.
          </p>
          <AuthForm mode="login" />
        </div>

        <div className="blush-archive relative overflow-hidden rounded-[2rem] p-6 text-[#171512] sm:p-12">
          <p className="archive-label">Selected work · Since 2026</p>
          <h2 className="font-serif-display mt-6 text-5xl font-black leading-[0.92] text-[#171512] sm:text-7xl">
            WORK/
            <span className="red-script font-normal">Archive</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-8">
            A moodboard is not clutter. It is evidence of what your eye keeps
            returning to.
          </p>
          <p className="red-script mt-10 text-6xl">your muses missed you</p>
        </div>
      </section>
    </main>
  );
}