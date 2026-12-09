// 사이트에서 바로 읽는 책의 본문. 책마다 JSON 한 파일(src/data/texts/<id>.json)이고,
// 읽기 화면에서만 불러오도록 책별로 따로 import 한다.

export type BookText = {
  source: { name: string; url: string; revid: number };
  paragraphs: string[];
};

const loaders: Record<string, () => Promise<{ default: BookText }>> = {
  "10": () => import("./texts/10.json"),
  "11": () => import("./texts/11.json"),
  "12": () => import("./texts/12.json"),
  "13": () => import("./texts/13.json"),
  "14": () => import("./texts/14.json"),
};

export async function getBookText(id: string): Promise<BookText | undefined> {
  const load = loaders[id];
  return load ? (await load()).default : undefined;
}

/** 한 쪽에 들어갈 글자 수(대략). 문단을 자르지 않고 이 정도가 차면 다음 쪽으로 넘긴다. */
const PAGE_CHARS = 1100;

/** 문단 배열을 쪽으로 나눈다. 각 쪽은 [시작 문단, 끝 문단(미포함)] */
export function paginate(paragraphs: string[]): [number, number][] {
  const pages: [number, number][] = [];
  let start = 0;
  let size = 0;
  paragraphs.forEach((p, i) => {
    if (size > 0 && size + p.length > PAGE_CHARS) {
      pages.push([start, i]);
      start = i;
      size = 0;
    }
    size += p.length;
  });
  if (start < paragraphs.length) pages.push([start, paragraphs.length]);
  return pages;
}
