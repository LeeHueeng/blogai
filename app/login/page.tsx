"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-black/10 p-6 dark:border-white/10">
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        로그인
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        네이버 로그인으로 가입/로그인합니다.
      </p>
      <div className="mt-4 grid gap-2">
        <button
          onClick={() => signIn("naver")}
          className="rounded-full border border-black/10 px-4 py-2 text-sm dark:border-white/10"
        >
          네이버로 계속
        </button>
      </div>
    </div>
  );
}
