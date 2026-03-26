/**
 * Test server for alphaloop.
 * Uses Hono (same pattern as Cloudflare Workers) with @hono/node-server.
 */
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { google } from "@ai-sdk/google";
import { createAlphaloopHandler } from "alphaloop/handler";
import { search } from "./vector-store.js";

const app = new Hono();

app.use("*", cors());

// Create the alphaloop handler — this is all a user needs to write
const alphaloopHandler = createAlphaloopHandler({
  model: google("gemini-2.5-flash"),
  search,
  systemPrompt: `You are a knowledgeable research assistant. When the user asks a question, use the deep_search tool to find relevant information from the knowledge base before answering.

Synthesize the retrieved passages into a clear, well-structured response. Reference specific details from the passages. If the search doesn't find relevant results, say so honestly.`,
  maxIterations: 2, // Keep it fast for testing
  initialTopK: 15,  // Small dataset
  maxExpandedQueries: 4, // Fewer queries for speed
});

// Wire up the handler to Hono
app.post("/api/chat", async (c) => {
  const response = await alphaloopHandler(c.req.raw);
  return response;
});

// Health check
app.get("/api/health", (c) => {
  return c.json({ status: "ok" });
});

const port = 3001;
console.log(`Server starting on http://localhost:${port}`);

serve({ fetch: app.fetch, port });
