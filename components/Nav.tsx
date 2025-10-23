"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/image", label: "대표 이미지" },
  { href: "/rewrite", label: "리라이팅" },
  { href: "/titles", label: "제목 추천" },
  { href: "/seo", label: "SEO 분석" },
  { href: "/tags", label: "태그 추천" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-lg font-semibold text-black dark:text-white"
        >
          BlogAI
        </Link>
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
      </div>
    </header>
  );
}
