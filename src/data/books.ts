// MVP용 목업 데이터. 나중에 DB 연결 시 이 파일의 조회 함수(getBook 등)만 DB 조회로 교체합니다.

export type Book = {
  id: string;
  title: string;
  author: string;
  category: Category;
  price: number;
  salePrice?: number;
  rating?: number; // 리뷰가 없으면 비워 둠
  cover: [string, string]; // 표지 그라데이션 색상 (이미지 대신 사용)
  badge?: "NEW" | "BEST";
  publisher: string;
  publishedAt: string; // YYYY-MM-DD
  pages?: number;
  format: "EPUB" | "PDF";
  description: string;
  toc: string[]; // 목차
};

export const categories = [
  "소설",
  "자기계발",
  "경제/경영",
  "IT/프로그래밍",
  "에세이",
  "인문",
] as const;

export type Category = (typeof categories)[number];

export const books: Book[] = [
  {
    id: "1", title: "새벽의 도서관", author: "김서연", category: "소설",
    price: 12000, salePrice: 9900, rating: 4.8, cover: ["#1e3a8a", "#60a5fa"], badge: "BEST",
    publisher: "푸른숲출판", publishedAt: "2026-03-14", pages: 324, format: "EPUB",
    description:
      "새벽 4시에만 문을 여는 도서관이 있다. 잠들지 못하는 사람들만 찾아갈 수 있는 그곳에서, 사서 '윤'은 매일 밤 한 사람에게 꼭 맞는 책 한 권을 건넨다. 상실과 회복, 그리고 다시 아침을 맞는 용기에 관한 따뜻한 장편소설.",
    toc: ["1장. 새벽 네 시의 손님", "2장. 반납되지 않은 책", "3장. 서가 사이의 편지", "4장. 마지막 대출", "에필로그"],
  },
  {
    id: "2", title: "작은 습관의 힘", author: "이준호", category: "자기계발",
    price: 14000, rating: 4.6, cover: ["#065f46", "#34d399"], badge: "BEST",
    publisher: "성장북스", publishedAt: "2025-11-02", pages: 256, format: "EPUB",
    description:
      "하루 1%의 변화가 1년 뒤 37배의 차이를 만든다. 의지력에 기대지 않고 환경과 시스템으로 습관을 만드는 법을 실제 사례와 함께 소개한다.",
    toc: ["1부. 왜 습관인가", "2부. 습관을 설계하는 네 가지 법칙", "3부. 나쁜 습관 끊어내기", "4부. 지속하는 사람들의 비밀"],
  },
  {
    id: "3", title: "처음 만나는 Next.js", author: "박지민", category: "IT/프로그래밍",
    price: 22000, salePrice: 18000, rating: 4.9, cover: ["#111827", "#6b7280"], badge: "NEW",
    publisher: "코드프레스", publishedAt: "2026-10-20", pages: 480, format: "PDF",
    description:
      "App Router부터 서버 컴포넌트, 캐싱, Vercel 배포까지. 예제 쇼핑몰을 직접 만들며 Next.js의 핵심을 익히는 입문서.",
    toc: ["1장. 개발 환경 준비", "2장. App Router와 라우팅", "3장. 서버 컴포넌트", "4장. 데이터 가져오기와 캐싱", "5장. Vercel로 배포하기"],
  },
  {
    id: "4", title: "돈의 흐름 읽기", author: "최민수", category: "경제/경영",
    price: 16000, rating: 4.4, cover: ["#7c2d12", "#fb923c"],
    publisher: "한빛경제", publishedAt: "2025-07-18", pages: 298, format: "EPUB",
    description:
      "금리, 환율, 물가가 내 지갑에 미치는 영향을 쉽게 풀어낸 경제 교양서. 뉴스를 읽는 눈이 달라진다.",
    toc: ["1장. 금리는 왜 오르고 내리는가", "2장. 환율과 수출 경제", "3장. 인플레이션의 진짜 의미", "4장. 개인의 자산 전략"],
  },
  {
    id: "5", title: "바람이 머무는 곳", author: "정하은", category: "에세이",
    price: 11000, rating: 4.7, cover: ["#831843", "#f472b6"], badge: "NEW",
    publisher: "봄날의책", publishedAt: "2026-09-05", pages: 212, format: "EPUB",
    description:
      "제주의 작은 마을에서 1년을 보내며 기록한 계절의 문장들. 바쁜 일상 속 잠시 쉬어가고 싶은 이들에게 건네는 산문집.",
    toc: ["봄. 돌담 사이로", "여름. 바다가 가까운 집", "가을. 억새의 시간", "겨울. 바람이 머무는 곳"],
  },
  {
    id: "6", title: "생각의 역사", author: "한도윤", category: "인문",
    price: 18000, salePrice: 15300, rating: 4.5, cover: ["#4c1d95", "#a78bfa"],
    publisher: "인문공방", publishedAt: "2025-05-30", pages: 412, format: "PDF",
    description:
      "고대 그리스부터 현대 철학까지, 인류가 '생각하는 방식'은 어떻게 바뀌어 왔는가. 2,500년 사상사를 한 권으로 정리했다.",
    toc: ["1부. 고대의 질문들", "2부. 중세와 신앙", "3부. 근대의 이성", "4부. 현대의 의심"],
  },
  {
    id: "7", title: "달빛 우체국", author: "윤소희", category: "소설",
    price: 13000, rating: 4.6, cover: ["#0c4a6e", "#38bdf8"], badge: "NEW",
    publisher: "푸른숲출판", publishedAt: "2026-11-11", pages: 288, format: "EPUB",
    description:
      "보름달이 뜨는 밤에만 배달되는 편지가 있다. 과거의 나에게 단 한 통의 편지를 보낼 수 있다면, 당신은 무엇을 쓰겠는가.",
    toc: ["프롤로그", "1장. 첫 번째 보름달", "2장. 돌아온 답장", "3장. 우체부의 비밀", "4장. 마지막 편지"],
  },
  {
    id: "8", title: "타입스크립트 실전", author: "강태현", category: "IT/프로그래밍",
    price: 25000, rating: 4.8, cover: ["#1e40af", "#93c5fd"], badge: "BEST",
    publisher: "코드프레스", publishedAt: "2026-01-22", pages: 536, format: "PDF",
    description:
      "타입 시스템의 기초부터 제네릭, 조건부 타입, 실무 프로젝트 설계까지. 현업 개발자가 정리한 타입스크립트 실전 가이드.",
    toc: ["1장. 타입 시스템 이해하기", "2장. 제네릭", "3장. 고급 타입", "4장. 실전 프로젝트 구조", "5장. 마이그레이션 전략"],
  },
  {
    id: "9", title: "쉽게 따라하는 클로드코드", author: "이상희", category: "IT/프로그래밍",
    price: 1000, cover: ["#9a3412", "#f59e0b"], badge: "NEW",
    publisher: "이상희", publishedAt: "2026-12-02", format: "PDF",
    description:
      "코딩을 몰라도 괜찮습니다. 원하는 것을 말로 설명하면 AI가 코드를 쓰고, 고치고, 실행까지 해 주는 시대가 왔습니다. 이 책은 Anthropic의 AI 코딩 도구 '클로드 코드(Claude Code)'를 설치하는 첫 단계부터, 좋은 요청을 쓰는 요령, 프로젝트 규칙을 알려주는 CLAUDE.md, Git으로 안전하게 작업하는 법까지 하나씩 차근차근 따라 할 수 있도록 구성했습니다. 마지막 장에서는 직접 웹사이트를 만들고 인터넷에 배포하며, 머릿속 아이디어가 실제 서비스가 되는 경험을 해 봅니다. 처음 시작하는 분도 책장을 덮을 때쯤에는 클로드 코드를 든든한 개발 파트너로 쓰고 있을 것입니다.",
    toc: [
      "들어가며. 말로 코딩하는 시대",
      "1장. 클로드 코드란 무엇인가",
      "2장. 설치하고 첫 대화 나누기",
      "3장. 원하는 결과를 얻는 요청 쓰기",
      "4장. 파일 읽기·수정·실행을 맡기는 법",
      "5장. CLAUDE.md로 프로젝트 규칙 알려주기",
      "6장. Git과 함께 안전하게 작업하기",
      "7장. 실전! 나만의 웹사이트 만들고 배포하기",
      "8장. 슬래시 명령어·훅·MCP로 한 단계 더",
      "부록. 자주 묻는 질문과 문제 해결",
    ],
  },
];

export function getBook(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getRelatedBooks(book: Book, limit = 4): Book[] {
  return books
    .filter((b) => b.id !== book.id && b.category === book.category)
    .concat(books.filter((b) => b.id !== book.id && b.category !== book.category))
    .slice(0, limit);
}

export const formatPrice = (n: number) => `${n.toLocaleString("ko-KR")}원`;
