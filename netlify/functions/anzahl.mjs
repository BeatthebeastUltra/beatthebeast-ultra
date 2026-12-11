// Öffentlich: wie viele Anmeldungen es gibt (nur die Zahl, keine Daten)
import { getStore } from "@netlify/blobs";
import { STORE } from "../lib/anmeldungen.mjs";

export const config = { path: "/api/anzahl" };

export default async () => {
  let anzahl = null;
  try {
    const { blobs } = await getStore({ name: STORE, consistency: "strong" }).list();
    anzahl = blobs.length;
  } catch (e) {
    console.error("anzahl", e);
  }
  return new Response(JSON.stringify({ anzahl, plaetze: 200 }), {
    status: anzahl === null ? 500 : 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "netlify-cdn-cache-control": "public, max-age=20, stale-while-revalidate=60",
    },
  });
};
