import { NextRequest } from "next/server";
import { callGemini } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { seed, targetLength } = await req.json();

  const length = Math.max(200, Math.min(6000, Number(targetLength) || 1000));
  const system =
    "You expand and elaborate Korean blog drafts into polished, engaging posts.";
  const user = `다음 초안을 한국어 블로그 본문으로 자연스럽게 확장해 주세요. 목표 길이: 약 ${length}자. 불필요한 반복을 피해 자연스러운 흐름으로 작성하고, 소제목을 적절히 사용하세요.\n\n초안:\n${seed}`;

  try {
    const result = await callGemini(system, user);
    return Response.json({ result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gemini error";
    return new Response(message, { status: 500 });
  }
}
