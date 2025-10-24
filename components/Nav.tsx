"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/posting", label: "포스팅 작성" },
  { href: "/image", label: "대표 이미지" },
  { href: "/rewrite", label: "리라이팅" },
  { href: "/titles", label: "제목 추천" },
  { href: "/seo", label: "SEO 분석" },
  { href: "/tags", label: "태그 추천" },
];

export default function Nav() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <div className="mx-auto flex max-w-5xl items-center px-4 py-3">
        <Link
          href="/"
          className="text-lg font-semibold text-black dark:text-white"
        >
          BlogAI
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <nav className="flex gap-3 text-sm">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "rounded-full px-3 py-1 transition-colors " +
                    (active
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/10")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          {status !== "loading" &&
            (session ? (
              <button
                onClick={() => signOut()}
                className="rounded-full border border-black/15 px-3 py-1 text-sm text-black transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                로그아웃
              </button>
            ) : (
              <button
                onClick={() => signIn("naver")}
                className="rounded-full border border-black/15 px-3 py-1 text-sm text-black transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                네이버 로그인
              </button>
            ))}
        </div>
      </div>
    </header>
  );
}
