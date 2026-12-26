"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/app/auth/actions";

const initialState: AuthState = { message: "" };

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const action = mode === "signup" ? signUp : signIn;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {mode === "signup" ? (
        <>
          <label className="block">
            <span className="archive-label mb-2 block text-[#171512]">Display name</span>
            <input
              className="field"
              name="displayName"
              placeholder="Tanushka Kamle"
              autoComplete="name"
              required
            />
          </label>

          <label className="block">
            <span className="archive-label mb-2 block text-[#171512]">Username</span>
            <input
              className="field"
              name="username"
              placeholder="tanushka"
              autoComplete="username"
              required
            />
          </label>
        </>
      ) : null}

      <label className="block">
        <span className="archive-label mb-2 block text-[#171512]">Email</span>
        <input
          className="field"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>

      <label className="block">
        <span className="archive-label mb-2 block text-[#171512]">Password</span>
        <input
          className="field"
          name="password"
          type="password"
          placeholder="At least 6 characters"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          minLength={6}
          required
        />
      </label>

      {state.message ? (
        <p className="rounded-2xl border border-[#b3122f]/30 bg-[#f3c6d3]/40 p-4 text-sm leading-6">
          {state.message}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn-cherry w-full">
        {pending
          ? "Opening your archive…"
          : mode === "signup"
            ? "Create my Museboard"
            : "Sign in to Museboard"}
      </button>

      <p className="text-center text-sm text-[#6f675d]">
        {mode === "signup" ? "Already have an archive? " : "New to Museboard? "}
        <Link
          href={mode === "signup" ? "/login" : "/signup"}
          className="font-bold text-[#b3122f]"
        >
          {mode === "signup" ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}