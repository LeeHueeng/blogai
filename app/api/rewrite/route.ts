import { NextRequest } from "next/server";
import { callGemini } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { text, tone } = await req.json();

  const system =
    "You are a helpful assistant for rewriting blog posts in Korean.";
  const user = `원문을 주어진 톤(한국어)으로 자연스럽게 리라이팅하세요. 톤: ${tone}\n\n원문:\n${text}`;

  try {
    const result = await callGemini(system, user);
    return Response.json({ result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gemini error";
    return new Response(message, { status: 500 });
  }
}
