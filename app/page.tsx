import Link from "next/link";

const features = [
  {
    href: "/posting",
    title: "포스팅 작성",
    desc: "주제만 입력해주세요 글을 작성해줍니다.",
    bg: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop",
  },
  {
    href: "/image",
    title: "대표 이미지 생성기",
    desc: "템플릿 배경과 합성, 텍스트 오버레이",
    bg: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
  },
  {
    href: "/rewrite",
    title: "글 리라이팅",
    desc: "톤 선택 및 전·후 비교",
    bg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    href: "/titles",
    title: "제목 추천",
    desc: "클릭률 높은 제목 5개",
    bg: "https://images.unsplash.com/photo-1529336953121-ad5a0d43d0d2?q=80&w=1600&auto=format&fit=crop",
  },
  {
    href: "/seo",
    title: "SEO 분석",
    desc: "키워드 밀도/구조 점검",
    bg: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    href: "/tags",
    title: "태그 제안",
    desc: "본문 기반 태그 추천",
    bg: "https://images.unsplash.com/photo-1513569771920-c9e1d31714af?q=80&w=1600&auto=format&fit=crop",
  },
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
            className="relative flex h-48 overflow-hidden rounded-xl border border-black/10 transition-transform hover:scale-[1.01] dark:border-white/10 sm:h-56"
          >
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                backgroundImage: `url(${f.bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-black/70 to-transparent" />
            <div className="relative z-10 mt-auto w-full p-4">
              <div className="inline-block rounded-md bg-black/50 px-3 py-2 backdrop-blur-sm dark:bg-black/50">
                <div className="text-xl sm:text-2xl font-bold text-white">
                  {f.title}
                </div>
                <div className="mt-1 line-clamp-2 text-sm sm:text-base text-zinc-200">
                  {f.desc}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
