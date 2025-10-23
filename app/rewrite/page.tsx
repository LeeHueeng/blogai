"use client";

import { useState } from "react";

export default function RewritePage() {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState("friendly");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, tone }),
      });
      const data = await res.json();
      setOutput(data.result ?? "");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        글 리라이팅
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        원문을 입력하고 톤을 선택하세요.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
          <label className="block text-sm text-zinc-700 dark:text-zinc-300">
            톤
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          >
            <option value="friendly">친근하게</option>
            <option value="expert">전문가처럼</option>
            <option value="news">뉴스 형식</option>
          </select>
          <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">
            원문
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          />
          <button
            onClick={submit}
            disabled={loading}
            className="mt-3 rounded-full bg-black px-4 py-2 text-sm text-white disabled:opacity-60 dark:bg-white dark:text-black"
          >
            {loading ? "요청 중..." : "리라이팅"}
          </button>
        </div>
        <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
          <label className="block text-sm text-zinc-700 dark:text-zinc-300">
            결과
          </label>
          <pre className="mt-1 whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">
            {output}
          </pre>
        </div>
      </div>
    </div>
  );
}
