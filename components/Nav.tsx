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
    <header className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
        <Link href="/" className="leading-none">
          <span className="archive-label block text-[#b3122f]">
            Digital archive · Est. 2026
          </span>
          <span className="chrome-script font-script-display block text-5xl leading-[0.9] sm:text-7xl">
            Museboard
          </span>
        </Link>

        <nav className="-mx-4 flex items-end gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0">
          <Link href="/" className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm">
            Gallery
          </Link>
          <Link
            href="/collections"
            className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm"
          >
            Collections
          </Link>
          <Link
            href="/upload"
            className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm text-[#b3122f]"
          >
            + Add a muse
          </Link>

          {profile ? (
            <>
              <Link
                href="/profile"
                className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm"
              >
                {profile.display_name}
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="folder-tab whitespace-nowrap px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="folder-tab whitespace-nowrap bg-[#171512] px-3 py-2 text-xs font-bold sm:px-4 sm:py-3 sm:text-sm text-[#fffaf1]"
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