"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { DefaultChatTransport, jsonSchema, type UIMessage } from "ai";
import { useChat } from "@ai-sdk/react";
import {
  SearchProgress,
  Citations,
  type SearchProgressEvent,
  type SearchChunk,
} from "alphaloop/react";

type MyDataParts = {
  "search-progress": SearchProgressEvent;
};

type MyMessage = UIMessage<unknown, MyDataParts>;

const transport = new DefaultChatTransport<MyMessage>({ api: "/api/chat" });

const searchProgressSchema = jsonSchema<SearchProgressEvent>({
  type: "object" as const,
  properties: {
    type: { type: "string" },
  },
});

export function App() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat<MyMessage>({
    transport,
    dataPartSchemas: {
      "search-progress": { schema: searchProgressSchema },
    },
  });

  const isLoading = status === "streaming" || status === "submitted";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput("");
    await sendMessage({ text });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Collect progress events and citations from message parts
  const progressEvents: SearchProgressEvent[] = [];
  const citations: SearchChunk[] = [];
  let toolRunning = false;

  for (const message of messages) {
    if (message.role !== "assistant") continue;
    for (const part of message.parts) {
      if (part.type === "data-search-progress") {
        progressEvents.push((part as any).data as SearchProgressEvent);
      }
      if (part.type.startsWith("tool-")) {
        const tp = part as any;
        if (tp.state === "output-available" && tp.output?.chunks) {
          for (const c of tp.output.chunks) citations.push(c as SearchChunk);
        } else if (tp.state !== "output-available") {
          toolRunning = true;
        }
      }
    }
  }

  // Get text parts from assistant messages
  const assistantText = messages
    .filter((m) => m.role === "assistant")
    .flatMap((m) => m.parts.filter((p) => p.type === "text"))
    .map((p: any) => p.text)
    .join("");

  return (
    <div
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        padding: "24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "2px",
          color: "#111827",
        }}
      >
        Alphaloop
      </h1>
      <p
        style={{
          color: "#9ca3af",
          fontSize: "13px",
          marginBottom: "32px",
        }}
      >
        Agentic retrieval over a sample knowledge base
      </p>

      <div style={{ flex: 1, marginBottom: "16px" }}>
        {/* User queries */}
        {messages
          .filter((m) => m.role === "user")
          .map((message) => (
            <div
              key={message.id}
              style={{
                fontSize: "15px",
                fontWeight: 500,
                color: "#111827",
                marginBottom: "16px",
              }}
            >
              {message.parts
                .filter((p) => p.type === "text")
                .map((p: any) => p.text)
                .join("")}
            </div>
          ))}

        {/* 1. Progress (streams as it happens) */}
        {(progressEvents.length > 0 || toolRunning) && (
          <SearchProgress events={progressEvents} isRunning={toolRunning} />
        )}

        {/* 2. Answer text */}
        {assistantText && (
          <div
            style={{
              fontSize: "14px",
              lineHeight: "1.75",
              color: "#374151",
              marginTop: "12px",
              marginBottom: "8px",
            }}
          >
            {assistantText}
          </div>
        )}

        {/* 3. Sources */}
        {citations.length > 0 && !toolRunning && (
          <Citations chunks={citations} />
        )}

        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "8px",
          position: "sticky",
          bottom: "0",
          background: "transparent",
          padding: "12px 0",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          style={{
            flex: 1,
            padding: "10px 14px",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            fontSize: "14px",
            outline: "none",
            color: "#111827",
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            background: isLoading || !input.trim() ? "#e5e7eb" : "#111827",
            color: isLoading || !input.trim() ? "#9ca3af" : "#fff",
            fontWeight: 500,
            fontSize: "14px",
            cursor: isLoading || !input.trim() ? "default" : "pointer",
          }}
        >
          Search
        </button>
      </form>
    </div>
  );
}
