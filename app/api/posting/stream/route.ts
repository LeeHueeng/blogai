import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) return new Response("Missing GOOGLE_API_KEY", { status: 500 });

  const { seed, targetLength } = await req.json();
  const length = Math.max(200, Math.min(6000, Number(targetLength) || 1000));

  const system =
    "You expand and elaborate Korean blog drafts into polished, engaging posts.";
  const user = `다음 초안을 한국어 블로그 본문으로 자연스럽게 확장해 주세요. 목표 길이: 약 ${length}자. 불필요한 반복을 피해 자연스러운 흐름으로 작성하고, 소제목을 적절히 사용하세요.\n\n초안:\n${seed}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: `${system}\n\n${user}` }],
      },
    ],
  };

  const upstream = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!upstream.body || !upstream.ok) {
    const text = await upstream.text().catch(() => "");
    return new Response(`Upstream error: ${upstream.status} ${text}`, {
      status: 500,
    });
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      function pump(): Promise<void> {
        return reader
          .read()
          .then(({ done, value }) => {
            if (done) {
              controller.close();
              return;
            }
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) continue;
              const jsonStr = trimmed.slice(5).trim();
              if (jsonStr === "[DONE]") continue;
              try {
                const obj = JSON.parse(jsonStr);
                const text = obj?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (typeof text === "string" && text.length > 0) {
                  controller.enqueue(encoder.encode(text));
                }
              } catch {}
            }
            return pump();
          })
          .catch((err) => {
            controller.error(err);
          });
      }

      pump();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
