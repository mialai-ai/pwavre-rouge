// Point de collecte des combinaisons inconnues d'Alchimiste.
// À déployer sur Cloudflare Workers avec une base D1 liée sous le nom DB.
// Table : CREATE TABLE combinaisons (
//   a TEXT, b TEXT, pack TEXT, compteur INTEGER DEFAULT 1,
//   PRIMARY KEY (a, b, pack));
// Aucune donnée personnelle : deux identifiants d'éléments et le nom du pack.
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://mialai-ai.github.io",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method === "POST") {
      const { a, b, pack } = await request.json().catch(() => ({}));
      const propre = (v) => typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v);
      if (!propre(a) || !propre(b) || typeof pack !== "string" || pack.length > 80) {
        return new Response("Requête invalide", { status: 400, headers: cors });
      }
      const [x, y] = [a, b].sort();
      await env.DB.prepare(
        `INSERT INTO combinaisons (a, b, pack, compteur) VALUES (?, ?, ?, 1)
         ON CONFLICT(a, b, pack) DO UPDATE SET compteur = compteur + 1`
      ).bind(x, y, pack).run();
      return new Response("OK", { headers: cors });
    }
    if (request.method === "GET") {
      // Lecture réservée : en-tête Authorization: Bearer <SECRET>
      if (request.headers.get("Authorization") !== `Bearer ${env.SECRET}`) {
        return new Response("Non autorisé", { status: 401, headers: cors });
      }
      const { results } = await env.DB.prepare(
        "SELECT a, b, pack, compteur FROM combinaisons ORDER BY compteur DESC"
      ).all();
      return Response.json(results, { headers: cors });
    }
    return new Response("Méthode non permise", { status: 405, headers: cors });
  },
};
