import Link from "next/link";

const features = [
  {
    href: "/image",
    title: "대표 이미지 생성기",
    desc: "템플릿 배경과 합성, 텍스트 오버레이",
  },
  { href: "/rewrite", title: "글 리라이팅", desc: "톤 선택 및 전·후 비교" },
  { href: "/titles", title: "제목 추천", desc: "클릭률 높은 제목 5개" },
  { href: "/seo", title: "SEO 분석", desc: "키워드 밀도/구조 점검" },
  { href: "/tags", title: "태그 제안", desc: "본문 기반 태그 추천" },
];

export default function Home() {
  return (
    <main className="py-8">
      <section className="mb-8">
        <h1 className="text-3xl font-semibold text-black dark:text-white">
          BlogAI
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          블로그 대표 이미지 제작, 글 리라이팅, 제목 추천, SEO 분석, 태그 추천을
          한 곳에서.
        </p>
      </section>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="rounded-xl border border-black/10 p-4 transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5"
          >
            <div className="text-lg font-medium text-black dark:text-white">
              {f.title}
            </div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {f.desc}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
