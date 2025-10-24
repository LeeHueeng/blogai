export type SeoMetrics = {
  wordCount: number;
  charCount: number;
  paragraphCount: number;
  avgSentenceLength: number;
  keywordCount: number;
  keywordDensityPct: number; // 0~100
  headingCount: number; // lines that look like headings
  linkCount: number; // http(s) links
  hashtagCount: number; // #tag occurrences
  imageHintCount: number; // occurrences of '![', 'img', '사진'
};

export type PlatformResult = {
  score: number; // 0~100
  suggestions: string[];
};

export type SeoResult = {
  metrics: SeoMetrics;
  platforms: {
    naver: PlatformResult;
    google: PlatformResult;
    kakao: PlatformResult;
  };
};

export function analyzeSEO(
  title: string,
  body: string,
  keyword: string
): SeoResult {
  const normalizedBody = body || "";
  const normalizedTitle = title || "";
  const normalizedKeyword = (keyword || "").trim();

  const words = normalizedBody
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s#-]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;
  const charCount = normalizedBody.length;
  const paragraphCount = (normalizedBody.match(/\n{2,}/g) || []).length + 1;
  const sentences = normalizedBody
    .split(/[.!?\n]+/)
    .filter((s) => s.trim().length > 0);
  const avgSentenceLength =
    sentences.length > 0 ? Math.round(words.length / sentences.length) : 0;
  const headingCount = (normalizedBody.match(/^(#|\d+\.|\-|\*)\s+/gm) || [])
    .length;
  const linkCount = (normalizedBody.match(/https?:\/\//g) || []).length;
  const hashtagCount = (normalizedBody.match(/(^|\s)#[\p{L}\p{N}_-]+/gmu) || [])
    .length;
  const imageHintCount = (
    normalizedBody.match(/!\[|\bimg\b|사진|이미지/g) || []
  ).length;

  const keywordCount = normalizedKeyword
    ? words.filter((w) => w.includes(normalizedKeyword.toLowerCase())).length
    : 0;
  const keywordDensityPct =
    wordCount > 0 ? (keywordCount / wordCount) * 100 : 0;

  const metrics: SeoMetrics = {
    wordCount,
    charCount,
    paragraphCount,
    avgSentenceLength,
    keywordCount,
    keywordDensityPct: Math.round(keywordDensityPct * 10) / 10,
    headingCount,
    linkCount,
    hashtagCount,
    imageHintCount,
  };

  const naver = scoreNaver(normalizedTitle, metrics, normalizedKeyword);
  const google = scoreGoogle(normalizedTitle, metrics, normalizedKeyword);
  const kakao = scoreKakao(normalizedTitle, metrics, normalizedKeyword);

  return { metrics, platforms: { naver, google, kakao } };
}

function scoreNaver(
  title: string,
  m: SeoMetrics,
  keyword: string
): PlatformResult {
  let score = 0;
  const tips: string[] = [];

  // 길이 가중치 (네이버는 본문 길이 선호)
  if (m.charCount >= 1500) score += 30;
  else tips.push("본문을 1,500자 이상으로 늘려보세요.");
  if (m.paragraphCount >= 5) score += 15;
  else tips.push("단락을 5개 이상으로 나눠 가독성을 높이세요.");

  // 키워드 밀도 (2~3%)
  if (m.keywordDensityPct >= 2 && m.keywordDensityPct <= 3) score += 20;
  else tips.push("키워드 밀도(2~3%)로 조정해 보세요.");

  // 소제목/이미지
  if (m.headingCount >= 3) score += 15;
  else tips.push("소제목을 3개 이상 추가하세요.");
  if (m.imageHintCount >= 1) score += 10;
  else tips.push("이미지를 1개 이상 포함해 보세요.");

  // 링크
  if (m.linkCount >= 1) score += 10;
  else tips.push("참고 링크를 1개 이상 포함하면 좋아요.");

  score = Math.min(100, score);
  return { score, suggestions: tips };
}

function scoreGoogle(
  title: string,
  m: SeoMetrics,
  keyword: string
): PlatformResult {
  let score = 0;
  const tips: string[] = [];

  // 키워드 밀도 (1~2.5%)
  if (m.keywordDensityPct >= 1 && m.keywordDensityPct <= 2.5) score += 25;
  else tips.push("키워드 밀도(1~2.5%)로 유지하세요.");

  // 구조/문장 길이
  if (m.headingCount >= 2) score += 15;
  else tips.push("소제목을 2개 이상 추가하세요.");
  if (m.avgSentenceLength <= 22) score += 10;
  else tips.push("문장을 22단어 이하로 간결하게 다듬어 보세요.");

  // 길이/링크
  if (m.charCount >= 1000) score += 15;
  else tips.push("본문을 1,000자 이상으로 늘려보세요.");
  if (m.linkCount >= 2) score += 10;
  else tips.push("관련 링크를 2개 이상 포함해 보세요.");

  // 제목에 키워드 포함
  if (title && keyword && title.includes(keyword)) score += 10;
  else tips.push("제목에 핵심 키워드를 포함하세요.");

  // 해시태그는 구글 영향 적음
  score += Math.min(5, m.hashtagCount); // 최대 5점

  score = Math.min(100, score);
  return { score, suggestions: tips };
}

function scoreKakao(
  title: string,
  m: SeoMetrics,
  keyword: string
): PlatformResult {
  let score = 0;
  const tips: string[] = [];

  // 요약/간결성: 초반 160자 내 핵심(길이로 근사)
  if (m.charCount >= 600) score += 15;
  else tips.push("핵심 메시지를 포함해 600자 이상 작성하세요.");

  // 키워드 밀도 (1~2%)
  if (m.keywordDensityPct >= 1 && m.keywordDensityPct <= 2) score += 20;
  else tips.push("키워드 밀도(1~2%)를 권장합니다.");

  // 해시태그
  if (m.hashtagCount >= 3) score += 15;
  else tips.push("해시태그를 3개 이상 추가해 보세요.");

  // 이미지/링크
  if (m.imageHintCount >= 1) score += 10;
  else tips.push("이미지를 1개 이상 포함하세요.");
  if (m.linkCount >= 1) score += 10;
  else tips.push("관련 링크를 1개 이상 포함하세요.");

  // 제목 키워드
  if (title && keyword && title.includes(keyword)) score += 10;
  else tips.push("제목에 키워드를 포함하세요.");

  // 구조
  if (m.headingCount >= 2) score += 10;
  else tips.push("소제목을 2개 이상 추가하세요.");

  score = Math.min(100, score);
  return { score, suggestions: tips };
}
