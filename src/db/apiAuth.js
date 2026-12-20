import supabase from "./supabase";

const unwrap = ({data, error}) => {
  if (error) throw new Error(error.message);
  return data;
};

export const login = async ({email, password}) =>
  unwrap(await supabase.auth.signInWithPassword({email, password}));

export const signup = async ({name, email, password}) =>
  unwrap(
    await supabase.auth.signUp({
      email,
      password,
      options: {data: {name}, emailRedirectTo: `${window.location.origin}/dashboard`},
    })
  );

export const getCurrentUser = async () => unwrap(await supabase.auth.getSession()).session?.user ?? null;

export async function logout() {
  unwrap(await supabase.auth.signOut());
}
