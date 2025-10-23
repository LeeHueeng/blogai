import { NextRequest } from "next/server";
import { callGemini } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { text } = await req.json();

  const system = "You extract concise Korean tags from given blog content.";
  const user = `본문에서 핵심 키워드 태그를 3~10개 추천하세요. 출력은 콤마로 구분된 태그 목록만 주세요.\n\n본문:\n${text}`;

  try {
    const content = await callGemini(system, user);
    const tags = content
      .replace(/\n/g, ",")
      .split(",")
      .map((s) => s.replace(/^#/, "").trim())
      .filter(Boolean)
      .slice(0, 15);
    return Response.json({ tags });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gemini error";
    return new Response(message, { status: 500 });
  }
}
