"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  message: string;
};

function field(formData: FormData, name: string) {
  return String(formData.get(name) || "").trim();
}

export async function signIn(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();

  await supabase.auth.signOut({ scope: "local" });

  const { data, error } = await supabase.auth.signInWithPassword({
    email: field(formData, "email"),
    password: field(formData, "password"),
  });

  if (error) {
    return { message: error.message };
  }

  if (!data.session) {
    return {
      message: "Supabase did not create a session. Check that Confirm email is off, then try again.",
    };
  }

  redirect("/profile");
}

export async function signUp(
  _state: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();
  const headerStore = await headers();
  const origin = headerStore.get("origin") || "http://localhost:3000";

  await supabase.auth.signOut({ scope: "local" });

  const username = field(formData, "username")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "");

  const { data, error } = await supabase.auth.signUp({
    email: field(formData, "email"),
    password: field(formData, "password"),
    options: {
      emailRedirectTo: origin + "/auth/callback",
      data: {
        display_name: field(formData, "displayName"),
        username,
      },
    },
  });

  if (error) {
    return { message: error.message };
  }

  if (!data.session) {
    return {
      message: "Account created but Supabase is waiting for email confirmation. Turn Confirm email off in Supabase, delete this user, and register again.",
    };
  }

  redirect("/profile");
}