import Nav from "@/components/Nav";
import AuthForm from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-8 sm:gap-8 sm:px-6 sm:pt-12 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div className="green-archive relative overflow-hidden rounded-[2rem] p-6 text-[#fffaf1] sm:p-12">
          <p className="archive-label text-[#f3c6d3]">
            Places · Journal · Archive
          </p>
          <h1 className="font-serif-display mt-6 text-5xl font-black leading-[0.92] text-[#fffaf1] sm:text-7xl">
            Quiet
            <br />
            Escapes
          </h1>
          <p className="red-script mt-4 text-4xl text-[#f3c6d3] sm:text-5xl">begin your collection</p>
          <div className="dotted-rule mt-10 border-white/40 pt-5">
            <p className="archive-label leading-6">
              Moments offline.
              <br />
              Memories online forever.
            </p>
          </div>
        </div>

        <div className="binder-page rounded-[2rem] p-6 pl-12 text-[#171512] sm:p-12 sm:pl-20">
          <div className="binder-holes" />
          <p className="archive-label text-[#b3122f]">New curator file</p>
          <h2 className="font-serif-display mt-3 text-4xl font-black text-[#171512] sm:text-5xl">
            Join Museboard
          </h2>
          <p className="mb-8 mt-3 leading-7 text-[#6f675d]">
            Create your archive for doodles, photographs, makeup looks, movie
            stills, café corners and every beautiful thing you collect.
          </p>
          <AuthForm mode="signup" />
        </div>
      </section>
    </main>
  );
}