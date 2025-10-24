"use client";

import { useEffect, useMemo, useState } from "react";

const LENGTH_OPTIONS = [500, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000];

export default function PostingPage() {
  const [seed, setSeed] = useState("");
  const [length, setLength] = useState<number>(1000);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [showProgress, setShowProgress] = useState<boolean>(false);
  const [tone, setTone] = useState<string>("정보공유");
  const [customTone, setCustomTone] = useState<string>("");

  const canSubmit = useMemo(
    () => seed.trim().length > 0 && !loading,
    [seed, loading]
  );

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setShowProgress(true);
    setProgress(0);
    setResult("");
    try {
      const res = await fetch("/api/posting/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seed,
          targetLength: length,
          tone: tone === "기타" ? customTone || "사용자 지정" : tone,
        }),
      });
      if (!res.body) throw new Error("No stream body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let received = 0;
      const target = length;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        received += chunk.length;
        setResult((prev) => prev + chunk);
        setProgress(Math.min(99, Math.floor((received / target) * 100)));
      }
      setProgress(100);
    } finally {
      setLoading(false);
    }
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // 완료 시 100% 표시 후 잠시 뒤 숨김
  useEffect(() => {
    if (loading) return;
    if (!showProgress) return;
    const t = setTimeout(() => {
      setShowProgress(false);
      setProgress(0);
    }, 400);
    return () => clearTimeout(t);
  }, [loading, showProgress]);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        포스팅 확장
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        초안을 입력하고 목표 글자수를 선택하세요. Gemini가 자연스럽게
        확장합니다.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-black/10 p-4 dark:border-white/10 md:col-span-1">
          <label className="block text-sm text-zinc-700 dark:text-zinc-300">
            초안
          </label>
          <textarea
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            rows={14}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
            placeholder="원하는 내용의 초안을 적어주세요"
          />

          <div className="mt-4 text-sm font-medium text-black dark:text-white">
            말투/스타일
          </div>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="mt-2 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          >
            <option value="정보공유">정보공유</option>
            <option value="리뷰">리뷰</option>
            <option value="블로그리뷰">블로그리뷰</option>
            <option value="쿠팡리뷰">쿠팡리뷰</option>
            <option value="네이버 리뷰">네이버 리뷰</option>
            <option value="체험단 리뷰">체험단 리뷰</option>
            <option value="제품 비교">제품 비교</option>
            <option value="튜토리얼">튜토리얼</option>
            <option value="뉴스/보도자료">뉴스/보도자료</option>
            <option value="Q&A">Q&A</option>
            <option value="기타">기타</option>
          </select>
          {tone === "기타" && (
            <input
              value={customTone}
              onChange={(e) => setCustomTone(e.target.value)}
              placeholder="말투를 직접 입력하세요 (예: 담백한 리뷰, 톤다운 정보형 등)"
              className="mt-2 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
            />
          )}

          <div className="mt-4 text-sm font-medium text-black dark:text-white">
            목표 글자수
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            {LENGTH_OPTIONS.map((opt) => (
              <label
                key={opt}
                className={`flex items-center gap-2 rounded border p-2 ${
                  length === opt
                    ? "border-black dark:border-white"
                    : "border-black/10 dark:border-white/10"
                }`}
              >
                <input
                  type="radio"
                  name="len"
                  checked={length === opt}
                  onChange={() => setLength(opt)}
                />
                <span>{opt}자</span>
              </label>
            ))}
          </div>
          <input
            type="number"
            min={200}
            max={6000}
            step={100}
            value={length}
            onChange={(e) =>
              setLength(
                Math.max(200, Math.min(6000, Number(e.target.value) || 0))
              )
            }
            className="mt-2 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
            placeholder="직접 입력 (200~6000자)"
          />

          <button
            onClick={submit}
            disabled={!canSubmit}
            className="mt-4 w-full rounded-full bg-black px-4 py-2 text-sm text-white disabled:opacity-60 dark:bg-white dark:text-black"
          >
            {loading ? "확장 중..." : "확장하기"}
          </button>
        </div>

        <div className="md:col-span-2">
          {showProgress && (
            <div className="mb-3 h-2 w-full rounded bg-black/10 dark:bg-white/10">
              <div
                className="h-full rounded bg-black transition-[width] duration-200 dark:bg-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          <div className="min-h-[300px] whitespace-pre-wrap rounded-xl border border-black/10 p-4 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-300">
            {result || (loading ? "" : "결과가 여기에 표시됩니다.")}
          </div>
          <div className="mt-3 flex justify-end">
            <button
              onClick={copyAll}
              disabled={!result}
              className="rounded-full border border-black/10 px-4 py-2 text-sm dark:border-white/10 disabled:opacity-60"
            >
              {copied ? "복사됨" : "전체 복사"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
