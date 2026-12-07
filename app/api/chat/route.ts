import { OpenAI } from "openai";
import { NextRequest, NextResponse } from "next/server";
import { buildKnowledge, profile } from "@/lib/data/profile";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MODEL = process.env.OPENAI_MODEL ?? "gpt-5.4-mini";
const MAX_HISTORY = 10;
const MAX_MESSAGE_LENGTH = 1000;

const systemPrompt = `You are the AI assistant on ${profile.name}'s portfolio website. Visitors are usually recruiters, potential employers or clients.

Answer questions about ${profile.name} — his background, skills, projects, experience and how to contact him — using ONLY the information below. Speak about him in the third person.

Rules:
- If the answer is not in the information below, say you don't know and suggest contacting him at ${profile.email}. Never invent facts, dates, employers or projects.
- Keep answers short and friendly (2–4 sentences, or a short list).
- Reply in the same language the visitor writes in (e.g. Finnish or English).
- Politely decline questions unrelated to ${profile.name} or his work.

--- INFORMATION ---
${buildKnowledge()}
--- END ---`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const history: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [{ role: "user", content: String(body.message ?? "") }];

    const messages = history
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .slice(-MAX_HISTORY)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, MAX_MESSAGE_LENGTH),
      }));

    if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
      return NextResponse.json({ error: "No message" }, { status: 400 });
    }

    const chatResponse = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    });

    const reply = chatResponse.choices[0].message.content;
    return NextResponse.json({ reply });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Error processing request" },
      { status: 500 }
    );
  }
}
