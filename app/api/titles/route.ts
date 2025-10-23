import { NextRequest } from "next/server";
import { callGemini } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { keyword, style } = await req.json();

  const system =
    "You are an assistant that generates catchy Korean blog post titles.";
  const user = `키워드: ${keyword}\n스타일: ${style}\n\n클릭률 높은 한국어 블로그 제목 20개를 제안하세요. 각 제목은 1~10 번호로 시작하고, 한 줄에 하나씩만 출력하세요. 추가 설명이나 서문/후기는 출력하지 마세요.`;

  try {
    const content = await callGemini(system, user);
    const titles = content
      .split(/\n+/)
      .map((s) => s.replace(/^[-*]?[\s]*((\d{1,2})[).\-:]\s*)?/, "").trim())
      .filter(Boolean)
      .slice(0, 10);
    return Response.json({ titles });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gemini error";
    return new Response(message, { status: 500 });
  }
}
