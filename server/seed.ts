/**
 * Seed script: embeds all sample documents using Google's Gemini Embedding API
 * and saves the vectors to a JSON file for the test server.
 *
 * Usage: GOOGLE_GENERATIVE_AI_API_KEY=xxx npm run seed
 */
import { writeFileSync } from "node:fs";
import { SAMPLE_DOCUMENTS } from "./sample-data.js";

const EMBEDDING_MODEL = "gemini-embedding-2-preview";
const DIMENSIONS = 768;

async function embedText(
  text: string,
  apiKey: string,
): Promise<number[]> {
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
    const err = await res.text();
    throw new Error(`Embed failed (${res.status}): ${err}`);
  }

  const data = (await res.json()) as {
    embedding: { values: number[] };
  };
  return data.embedding.values;
}

async function main() {
  const apiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ?? process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error(
      "Set GOOGLE_GENERATIVE_AI_API_KEY or GEMINI_API_KEY environment variable",
    );
    process.exit(1);
  }

  console.log(
    `Embedding ${SAMPLE_DOCUMENTS.length} documents with ${EMBEDDING_MODEL} (${DIMENSIONS} dims)...`,
  );

  const vectorStore = [];

  for (let i = 0; i < SAMPLE_DOCUMENTS.length; i++) {
    const doc = SAMPLE_DOCUMENTS[i];
    process.stdout.write(
      `  [${i + 1}/${SAMPLE_DOCUMENTS.length}] ${doc.id}...`,
    );

    const vector = await embedText(doc.text, apiKey);

    vectorStore.push({
      id: doc.id,
      text: doc.text,
      metadata: doc.metadata,
      vector,
    });

    console.log(` done (${vector.length} dims)`);
  }

  const outPath = decodeURIComponent(
    new URL("./vectors.json", import.meta.url).pathname,
  );
  writeFileSync(outPath, JSON.stringify(vectorStore, null, 2));

  console.log(`\nSaved ${vectorStore.length} vectors to ${outPath}`);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
