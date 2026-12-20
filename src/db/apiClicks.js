import {UAParser} from "ua-parser-js";
import supabase from "./supabase";

export async function getClicks(urlIds) {
  const {data, error} = await supabase.from("clicks").select("*").in("url_id", urlIds);
  if (error) throw new Error("Couldn't load the clicks");
  return data;
}

// City and country are a bonus: never keep the visitor waiting for them.
async function whereAmI() {
  try {
    const response = await fetch("https://ipapi.co/json", {signal: AbortSignal.timeout(1500)});
    const {city, country_name: country} = await response.json();
    return {city, country};
  } catch {
    return {};
  }
}

// Records the click and returns the long URL, or null if there is no such link.
export async function visitLink(slug) {
  const device = new UAParser().getDevice().type ?? "desktop";
  const {city = null, country = null} = await whereAmI();
  const {data, error} = await supabase.rpc("visit_link", {slug, device, city, country});
  if (error) throw new Error("Couldn't open this link right now");
  return data;
}
