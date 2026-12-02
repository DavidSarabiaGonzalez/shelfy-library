import { supabase } from "../lib/supabase";

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (!error) {
    return true;
  }

  return false;
}

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  return { data, error };
}

export async function signUpWithEmail(
  email: string,
  password: string,
  name: string,
  surname?: string,
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name: name.trim(),
        surname: surname?.trim() || null,
      },
    },
  });

  return { data, error };
}
