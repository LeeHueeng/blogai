"use client";

import { useState } from "react";

export default function TagsPage() {
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setTags([]);
    try {
      const res = await fetch("/api/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setTags(data.tags ?? []);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        태그 추천
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        본문에서 핵심 키워드를 추출해 태그를 제안합니다.
      </p>
      <div className="mt-4 rounded-xl border border-black/10 p-4 dark:border-white/10">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          placeholder="본문을 붙여넣으세요"
        />
        <button
          onClick={submit}
          disabled={loading}
          className="mt-3 rounded-full bg-black px-4 py-2 text-sm text-white disabled:opacity-60 dark:bg-white dark:text-black"
        >
          {loading ? "요청 중..." : "태그 추천"}
        </button>
        <div className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">
          {tags.length > 0 && (
            <div className="mb-2">추천 태그 ({tags.length})</div>
          )}
          <div className="flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <span
                key={i}
                className="rounded-full border border-black/10 px-3 py-1 dark:border-white/10"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
