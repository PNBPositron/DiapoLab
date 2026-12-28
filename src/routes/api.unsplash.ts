import { createFileRoute } from "@tanstack/react-router";
import { queryUnsplashPhotos } from "@/lib/unsplash.server";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const Route = createFileRoute("/api/unsplash")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const query = (url.searchParams.get("query") ?? "").trim().slice(0, 120);
        if (!query) {
          return Response.json(
            { error: "Search query is required." },
            { status: 400, headers: CORS_HEADERS },
          );
        }
        try {
          const result = await queryUnsplashPhotos(query);
          return Response.json(result, {
            headers: {
              ...CORS_HEADERS,
              "Cache-Control": "public, max-age=120",
            },
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Unable to load Unsplash images.";
          const status = message.includes("not configured") ? 503 : 502;
          return Response.json({ error: message }, { status, headers: CORS_HEADERS });
        }
      },
    },
  },
});
