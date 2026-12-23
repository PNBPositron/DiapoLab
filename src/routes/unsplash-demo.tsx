/**
 * Temporary verification route. Visit /unsplash-demo after `npm run dev`.
 *
 * Delete this file once you have confirmed the key works and have wired
 * `searchPhotos` into your real components.
 */
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  searchPhotos,
  testUnsplash,
  type UnsplashPhoto,
} from "../lib/unsplash";

export const Route = createFileRoute("/unsplash-demo")({
  component: UnsplashDemo,
});

function UnsplashDemo() {
  const [query, setQuery] = useState("mountains");
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [diagnostic, setDiagnostic] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function runDiagnostic() {
    setLoading(true);
    setError(null);
    try {
      const result = await testUnsplash();
      setDiagnostic(JSON.stringify(result, null, 2));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  async function runSearch() {
    setLoading(true);
    setError(null);
    try {
      const result = await searchPhotos({ data: query });
      setPhotos(result.results ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Unsplash key check</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={runDiagnostic} disabled={loading}>
          1. Test key
        </button>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search term"
        />
        <button onClick={runSearch} disabled={loading}>
          2. Search
        </button>
      </div>

      {loading && <p>Loading…</p>}

      {error && (
        <pre style={{ color: "crimson", whiteSpace: "pre-wrap" }}>{error}</pre>
      )}

      {diagnostic && (
        <pre style={{ background: "#f4f4f4", padding: 12 }}>
          {diagnostic}
        </pre>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 12,
        }}
      >
        {photos.map((photo) => (
          <figure key={photo.id} style={{ margin: 0 }}>
            <img
              src={photo.urls.small}
              alt={photo.alt_description ?? "Unsplash photo"}
              style={{ width: "100%", borderRadius: 8 }}
            />
            <figcaption style={{ fontSize: 12 }}>
              {photo.user.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
