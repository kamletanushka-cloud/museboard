import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export default async function Nav() {
  const profile = await getCurrentProfile();

  async function signOut() {
    "use server";

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/");
  }

  return (
    <header className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Link href="/" className="leading-none">
          <span className="archive-label block text-[#b3122f]">
            Digital archive · Est. 2026
          </span>
          <span className="chrome-script font-script-display block text-6xl leading-[0.9] sm:text-7xl">
            Museboard
          </span>
        </Link>

        <nav className="flex flex-wrap items-end gap-2">
          <Link href="/" className="folder-tab px-4 py-3 text-sm font-bold">
            Gallery
          </Link>
          <Link
            href="/collections"
            className="folder-tab px-4 py-3 text-sm font-bold"
          >
            Collections
          </Link>
          <Link
            href="/upload"
            className="folder-tab px-4 py-3 text-sm font-bold text-[#b3122f]"
          >
            + Add a muse
          </Link>

          {profile ? (
            <>
              <Link
                href="/profile"
                className="folder-tab px-4 py-3 text-sm font-bold"
              >
                {profile.display_name}
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="folder-tab px-4 py-3 text-sm font-bold"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="folder-tab px-4 py-3 text-sm font-bold"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="folder-tab bg-[#171512] px-4 py-3 text-sm font-bold text-[#fffaf1]"
              >
                Join
              </Link>
            </>
          )}
        </nav>
      </div>

      <div className="thin-rule" />
    </header>
  );
}