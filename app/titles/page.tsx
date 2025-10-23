"use client";

import { useState } from "react";

export default function TitlesPage() {
  const [keyword, setKeyword] = useState("");
  const [style, setStyle] = useState("emotional");
  const [titles, setTitles] = useState<string[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setTitles([]);
    try {
      const res = await fetch("/api/titles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword, style }),
      });
      const data = await res.json();
      setTitles(data.titles ?? []);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        제목 추천
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        키워드와 스타일을 입력하세요.
      </p>
      <div className="mt-4 rounded-xl border border-black/10 p-4 dark:border-white/10">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="예: 제주도 카페"
            className="rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10 md:col-span-2"
          />
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          >
            <option value="emotional">감성형</option>
            <option value="informational">정보형</option>
            <option value="persuasive">유도형</option>
          </select>
        </div>
        <button
          onClick={submit}
          disabled={loading}
          className="mt-3 rounded-full bg-black px-4 py-2 text-sm text-white disabled:opacity-60 dark:bg:white dark:text-black"
        >
          {loading ? "요청 중..." : "추천 받기"}
        </button>
        <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {titles.map((t, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded border border-black/10 p-2 dark:border-white/10"
            >
              <span className="pr-3">
                {i + 1}. {t}
              </span>
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(t);
                  setCopiedIdx(i);
                  setTimeout(() => setCopiedIdx(null), 1500);
                }}
                className="rounded-full border border-black/10 px-3 py-1 text-xs dark:border-white/10"
              >
                {copiedIdx === i ? "복사됨" : "복사"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
