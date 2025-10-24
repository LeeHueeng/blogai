"use client";

import { useMemo, useState } from "react";
import { analyzeSEO, type SeoResult } from "@/lib/seo";

export default function SeoPage() {
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [body, setBody] = useState("");

  const result: SeoResult | null = useMemo(() => {
    if (!body.trim()) return null;
    return analyzeSEO(title, body, keyword);
  }, [title, body, keyword]);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        SEO 분석
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        네이버 / 구글 / 카카오 기준 노출 지표를 간단히 평가합니다.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-black/10 p-4 text-sm dark:border-white/10">
          <label className="block text-zinc-700 dark:text-zinc-300">제목</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 dark:border-white/10"
          />
          <label className="mt-3 block text-zinc-700 dark:text-zinc-300">
            핵심 키워드
          </label>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 dark:border-white/10"
          />
          <label className="mt-3 block text-zinc-700 dark:text-zinc-300">
            본문
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={14}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 dark:border-white/10"
          />
        </div>

        <div className="md:col-span-2">
          {!result ? (
            <div className="rounded-xl border border-black/10 p-4 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400">
              본문을 입력하면 결과가 표시됩니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
                <div className="text-sm font-medium text-black dark:text-white">
                  요약 지표
                </div>
                <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-zinc-700 dark:text-zinc-300 sm:grid-cols-3">
                  <div>단어수: {result.metrics.wordCount}</div>
                  <div>문자수: {result.metrics.charCount}</div>
                  <div>문단수: {result.metrics.paragraphCount}</div>
                  <div>평균 문장 길이: {result.metrics.avgSentenceLength}</div>
                  <div>키워드수: {result.metrics.keywordCount}</div>
                  <div>키워드 밀도: {result.metrics.keywordDensityPct}%</div>
                  <div>소제목수: {result.metrics.headingCount}</div>
                  <div>링크수: {result.metrics.linkCount}</div>
                  <div>해시태그수: {result.metrics.hashtagCount}</div>
                  <div>이미지 지표: {result.metrics.imageHintCount}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <PlatformCard
                  name="네이버"
                  color="emerald"
                  data={result.platforms.naver}
                />
                <PlatformCard
                  name="구글"
                  color="blue"
                  data={result.platforms.google}
                />
                <PlatformCard
                  name="카카오"
                  color="amber"
                  data={result.platforms.kakao}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PlatformCard({
  name,
  color,
  data,
}: {
  name: string;
  color: string;
  data: { score: number; suggestions: string[] };
}) {
  return (
    <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-black dark:text-white">
          {name}
        </div>
        <div className={`text-sm font-semibold text-${color}-500`}>
          {data.score} / 100
        </div>
      </div>
      <ul className="mt-2 list-disc pl-5 text-xs text-zinc-700 dark:text-zinc-300">
        {data.suggestions.slice(0, 5).map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
