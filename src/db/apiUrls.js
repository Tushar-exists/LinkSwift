import {randomSlug} from "@/lib/links";
import supabase from "./supabase";

export async function getUrls() {
  const {data, error} = await supabase.from("urls").select("*").order("created_at", {ascending: false});
  if (error) throw new Error("Couldn't load your links");
  return data;
}

export async function getUrl(id) {
  const {data, error} = await supabase.from("urls").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error("Couldn't load this link");
  return data;
}

export async function createUrl({title, longUrl, customUrl}) {
  const {data, error} = await supabase
    .from("urls")
    .insert({title, original_url: longUrl, custom_url: customUrl || null, short_url: randomSlug()})
    .select()
    .single();
  if (error?.code === "23505") throw new Error("That ending is already taken");
  if (error) throw new Error("Couldn't create the link");
  return data;
}

export async function deleteUrl(id) {
  const {error} = await supabase.from("urls").delete().eq("id", id);
  if (error) throw new Error("Couldn't delete the link");
}
