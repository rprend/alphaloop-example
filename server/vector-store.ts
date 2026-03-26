/**
 * Simple in-memory vector store with cosine similarity search.
 * Loads pre-computed embeddings from vectors.json and provides
 * a search function compatible with alphaloop's EmbeddingSearchFn.
 */
import { readFileSync } from "node:fs";
import type { EmbeddingSearchFn } from "alphaloop";

interface StoredVector {
  id: string;
  text: string;
  metadata: Record<string, unknown>;
  vector: number[];
}

const EMBEDDING_MODEL = "gemini-embedding-2-preview";
const DIMENSIONS = 768;

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

let vectors: StoredVector[] | null = null;

function loadVectors(): StoredVector[] {
  if (vectors) return vectors;
  const path = decodeURIComponent(
    new URL("./vectors.json", import.meta.url).pathname,
  );
  vectors = JSON.parse(readFileSync(path, "utf-8")) as StoredVector[];
  console.log(`Loaded ${vectors.length} vectors from disk`);
  return vectors;
}

async function embedQuery(text: string): Promise<number[]> {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_GENERATIVE_AI_API_KEY not set");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${EMBEDDING_MODEL}:embedContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: `models/${EMBEDDING_MODEL}`,
        content: { parts: [{ text }] },
        outputDimensionality: DIMENSIONS,
      }),
    },
  );

  if (!res.ok) {
    throw new Error(`Embed query failed (${res.status}): ${await res.text()}`);
  }

  const data = (await res.json()) as {
    embedding: { values: number[] };
  };
  return data.embedding.values;
}

/**
 * Search function that embeds the query with Google's text-embedding-004,
 * then does cosine similarity against the in-memory vector store.
 */
export const search: EmbeddingSearchFn = async (query, { topK }) => {
  const store = loadVectors();
  const queryVector = await embedQuery(query);

  const scored = store.map((doc) => ({
    id: doc.id,
    text: doc.text,
    score: cosineSimilarity(queryVector, doc.vector),
    metadata: doc.metadata,
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
};
