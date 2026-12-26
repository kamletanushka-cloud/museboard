import Link from "next/link";
import Nav from "@/components/Nav";
import UploadForm from "@/components/UploadForm";
import {
  getCollections,
  getCurrentProfile,
  getCurrentUser,
} from "@/lib/data";

export default async function UploadPage() {
  const [user, profile] = await Promise.all([
    getCurrentUser(),
    getCurrentProfile(),
  ]);

  const collections = user ? await getCollections(true) : [];

  return (
    <main className="min-h-screen pb-20">
      <Nav />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="green-archive overflow-hidden rounded-[2rem] p-5 text-[#fffaf1] sm:p-8">
          <div className="flex gap-2">
            <span className="folder-tab bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest">
              Places
            </span>
            <span className="folder-tab bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-widest">
              Journal
            </span>
            <span className="folder-tab bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#17130f]">
              Archive
            </span>
          </div>

          <div className="glass-folder rounded-[1.6rem] rounded-tl-none p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="archive-label">New archive entry</p>
                <h1 className="font-serif-display mt-3 text-6xl font-black leading-[0.92] sm:text-7xl">
                  Add a muse
                </h1>
                <p className="red-script mt-2 text-5xl text-[#f3c6d3]">
                  file it beautifully
                </p>
              </div>

              <p className="archive-label max-w-[220px] text-right leading-6">
                Curator:
                <br />
                {profile ? profile.display_name : "Guest archive"}
                <br />
                {profile ? "@" + profile.username : "Sign in required"}
              </p>
            </div>

            <div className="mt-9 rounded-[1.5rem] bg-[#fffaf1] p-5 text-[#17130f] sm:p-8">
              {user ? (
                <UploadForm userId={user.id} collections={collections} />
              ) : (
                <div className="py-14 text-center">
                  <p className="font-script-display text-7xl text-[#b3122f]">
                    your archive awaits
                  </p>
                  <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6f675d]">
                    Sign in first so Museboard knows which curator this muse
                    belongs to. Your uploads will stay attached to your
                    account, even after you sign out.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Link href="/login" className="btn-cherry">
                      Sign in
                    </Link>
                    <Link href="/signup" className="btn-ghost">
                      Create account
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}