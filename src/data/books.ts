// MVP용 목업 데이터. 나중에 DB 연결 시 이 파일의 조회 함수(getBook 등)만 DB 조회로 교체합니다.

export type Book = {
  id: string;
  title: string;
  author: string;
  category: Category;
  price: number;
  salePrice?: number;
  rating?: number; // 리뷰가 없으면 비워 둠
  cover: [string, string]; // 표지 그라데이션 색상 (그림이 없을 때, 또는 그림을 불러오는 동안)
  coverImage?: string; // 표지 그림 (public/ 아래 경로). 제목·작가는 그 위에 글자로 얹는다
  badge?: "NEW" | "BEST";
  publisher: string;
  publishedAt: string; // YYYY-MM-DD
  pages?: number;
  format: "EPUB" | "PDF" | "웹 뷰어";
  description: string;
  toc: string[]; // 목차
  chapters?: Chapter[]; // 본문 (있으면 상세 페이지에 표시)
  pdfUrl?: string; // 무료 다운로드 파일 (public/ 아래 경로)
  readable?: boolean; // true면 사이트에서 바로 읽기 (본문: src/data/texts/<id>.json)
  source?: { name: string; url: string; license: string }; // 저작권 만료 작품의 원문 출처
};

export type Chapter = {
  title: string;
  goal: string;
  steps: string[];
  prompt?: string; // 실제로 입력한 프롬프트 예시
  example?: string; // 실제 사례
  tip?: string;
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
    price: 0, cover: ["#9a3412", "#f59e0b"], badge: "NEW",
    publisher: "이상희", publishedAt: "2026-12-02", pages: 12, format: "PDF",
    pdfUrl: "/books/claude-code-easy.pdf",
    description:
      "실제로 해 본 작업으로 배우는 Claude Code 입문서. 2026년 10월부터 12월까지 Claude 데스크톱 앱(Code 탭)으로 스네이크 게임, 회사 홈페이지, 무한 계단 웹 게임 '폴리의 테크 모험', 회사소개서 슬라이드를 만든 기록을 그대로 따라 할 수 있게 엮었습니다. 폴더 만들기부터 대화로 지시하기, 파일 수정, 개발 서버 확인, git 커밋과 push, Vercel 배포, 문서·슬라이드 만들기, 여러 세션 나눠 쓰기, CLAUDE.md까지 경로와 버튼 이름을 하나하나 적어 초등학생도 따라 할 수 있습니다.",
    toc: [
      "1장. 설치와 시작",
      "2장. 대화로 지시하기",
      "3장. 파일 읽기와 수정",
      "4장. 개발 서버와 브라우저 확인",
      "5장. git 커밋과 push",
      "6장. Vercel 배포",
      "7장. 문서·슬라이드 아티팩트",
      "8장. 여러 세션 나눠 쓰기",
      "9장. CLAUDE.md와 메모리",
      "10장. 자주 하는 실수",
    ],
    chapters: [
      {
        title: "1장. 설치와 시작",
        goal: "Code 탭을 열고 작업 폴더를 정해 첫 대화를 시작합니다.",
        steps: [
          "브라우저에서 claude.ai/download 를 입력하고 Windows용 설치 파일을 받아 더블클릭해 설치합니다. (설치 과정은 기록에 없어 일반 안내입니다.)",
          "시작 메뉴에서 Claude를 찾아 실행하고 내 계정으로 로그인합니다.",
          "파일 탐색기 → 내 PC → 로컬 디스크 (C:)에서 마우스 오른쪽 클릭 → 새로 만들기 → 폴더로 dev 폴더를 만듭니다. (C:\\dev)",
          "같은 방법으로 C:\\dev\\snake 폴더를 만듭니다.",
          "Claude 앱 위쪽의 Code 탭을 누르고, 새 세션의 폴더로 C:\\dev\\snake 를 고릅니다.",
          "화면 아래 메시지 칸에 아래 문장을 입력하고 엔터를 누릅니다.",
        ],
        prompt: "Node.js 22 버전이 깔려 있는지 확인해줘",
        example: "「Node.js 22 버전 확인」 세션(2026-11-25). Claude가 터미널 명령을 실행해 설치된 버전을 알려 주었습니다. 폴리 게임은 Node.js 22 이상이 필요했습니다.",
        tip: "“이 명령을 실행해도 될까요?” 창이 뜨면 설명을 읽고 괜찮으면 허용(Allow)을 누르세요. 모르겠으면 어른에게 물어보세요.",
      },
      {
        title: "2장. 대화로 지시하기",
        goal: "무엇을, 어떻게, 어디에 쓸지 한 문장에 담아 지시합니다.",
        steps: [
          "C:\\dev\\snake 폴더로 Code 탭 세션을 엽니다.",
          "메시지 칸에 아래 문장을 그대로 입력하고 엔터를 누릅니다.",
          "Claude가 일하는 동안 할 일 목록이 하나씩 체크되는 것을 지켜봅니다.",
          "파일 탐색기에서 C:\\dev\\snake\\snake.html 이 생겼는지 봅니다.",
          "snake.html 을 더블클릭하면 브라우저에서 게임이 열립니다. 방향키로 움직여 보세요.",
          "“뱀 색을 초록색으로 바꿔줘”처럼 이어서 말해 고칩니다.",
        ],
        prompt: "snake.html 파일 하나로 스네이크 게임을 만들어줘. 방향키로 움직이고, 휴대폰에서는 화면 버튼으로 조작할 수 있게 해줘. 점수와 최고 기록을 표시하고, GitHub Pages에…",
        example: "「스네이크 게임 HTML」 세션(2026-10). 같은 세션에서 “이제 현장별 견적서를 작성해서 보여줄꺼야”라고 이어 말했고, Claude는 140루멘을 140lm/W로 해석한다고 밝힌 뒤 계산했습니다.",
        tip: "Claude가 가정을 밝히면 맞는지 꼭 확인하세요.",
      },
      {
        title: "3장. 파일 읽기와 수정",
        goal: "기존 파일을 읽히고, 고친 내용을 Changes 패널로 확인합니다.",
        steps: [
          "C:\\dev\\snake 폴더로 세션을 엽니다.",
          "“snake.html 읽고 무슨 내용인지 쉽게 설명해줘”라고 입력합니다.",
          "“점수 글씨를 더 크게 해줘”처럼 고칠 점을 말합니다.",
          "화면 오른쪽 Changes 패널에서 snake.html 을 누릅니다. 초록 줄은 새로 생긴 줄, 빨간 줄은 지워진 줄입니다.",
          "브라우저에서 F5 키를 눌러 바뀐 모습을 확인합니다.",
          "마음에 안 들면 “방금 바꾼 거 되돌려줘”라고 말합니다.",
        ],
        prompt: "바뀐 파일들 검토해줘",
        example: "「파일 변경사항 검토」 세션(2026-12-02, C:\\dev\\polymoly). 손동작 조작과 모바일 START 버튼 작업 후 Changes 패널로 하나씩 검토했습니다.",
      },
      {
        title: "4장. 개발 서버와 브라우저 확인",
        goal: "웹 앱을 내 컴퓨터에서 띄우고 내장 브라우저로 확인합니다.",
        steps: [
          "웹 앱 폴더로 세션을 엽니다. 예: C:\\dev\\polymoly",
          "처음 한 번은 “npm install 해줘”라고 입력합니다.",
          "“개발 서버 띄워서 내장 브라우저로 확인해줘”라고 입력합니다.",
          "Claude가 npm run dev 를 실행하고 오른쪽 브라우저 창에 http://localhost:3000 을 띄웁니다. localhost는 ‘내 컴퓨터’라는 뜻입니다.",
          "Claude가 버튼을 눌러 보고 스크린샷으로 보여 줍니다. 나도 직접 눌러 볼 수 있습니다.",
        ],
        example: "폴리 게임의 손동작 기능을 점검했지만, 내장 브라우저에는 카메라가 없어 손 인식은 확인하지 못했습니다. 카메라는 https 또는 localhost에서만 켜져 휴대폰 테스트는 배포 주소에서 했습니다.",
        tip: "Claude가 “확인하지 못했다”고 한 부분은 실제 기기에서 직접 확인하세요.",
      },
      {
        title: "5장. git 커밋과 push",
        goal: "작업을 저장(커밋)하고 GitHub에 올립니다(push).",
        steps: [
          "커밋은 ‘게임 저장하기’와 같습니다. 언제든 그 상태로 돌아갈 수 있습니다.",
          "처음이라면 github.com 에서 계정을 만듭니다(어른과 함께, 비밀번호는 직접 입력).",
          "“이 폴더를 git 저장소로 만들고 GitHub에 올릴 준비해줘”라고 입력합니다.",
          "아래 문장을 입력하면 Claude가 검사 → 커밋 → push 를 차례로 합니다.",
          "github.com 의 내 저장소 페이지를 새로고침해 올라간 내용을 확인합니다.",
        ],
        prompt: "타입 검사랑 린트 돌리고 커밋해서 main에 push해줘",
        example: "폴리 프로젝트 커밋: ‘스마트 물류 컨베이어 테마 + 6종 캐릭터 스킬’, ‘랭킹 API를 game_id 방식으로 재구성’, ‘손동작(카메라) 조작 추가, 모바일 START 버튼 고정’ 등.",
        tip: ".env.local 처럼 비밀 값이 든 파일은 커밋하지 않습니다.",
      },
      {
        title: "6장. Vercel 배포",
        goal: "push하면 인터넷 주소로 자동 배포되게 합니다.",
        steps: [
          "“이 프로젝트 Vercel에 배포할 수 있는지 확인해줘”라고 입력합니다.",
          "vercel.com 에서 Sign Up → Continue with GitHub 로 가입합니다(어른과 함께).",
          "Add New… → Project 를 누르고 GitHub 저장소 옆 Import 를 누릅니다.",
          "Deploy 를 누르고 1~2분 기다리면 프로젝트이름.vercel.app 주소가 생깁니다.",
          "그다음부터는 push만 하면 자동으로 다시 배포됩니다.",
        ],
        example: "「베셀 배포 가능성」 세션(2026-11-18)에서는 vercel 명령이 설치돼 있지 않은 것부터 확인했습니다. 폴리 게임은 push 후 poly-tech-adventure.vercel.app 에 자동 배포되었습니다.",
      },
      {
        title: "7장. 문서·슬라이드 아티팩트",
        goal: "문서와 슬라이드를 만들어 링크로 공유합니다.",
        steps: [
          "재료가 있는 폴더로 세션을 엽니다. 예: C:\\dev\\miaelectric.github.io",
          "만들 것과 재료를 말합니다.",
          "Claude가 https://claude.ai/artifact/… 링크를 줍니다. 누르면 브라우저에서 열립니다.",
          "공유하려면 페이지 오른쪽 위 Share 를 눌러 공유를 켭니다.",
          "PDF는 Share → Export → PDF 로 받습니다. 보통 다운로드 폴더에 저장됩니다.",
        ],
        prompt: "미아전기 홈페이지 내용으로 회사소개서 슬라이드 만들어줘",
        example: "「미아전기(주) 회사소개서 작성」 세션에서 슬라이드 9장을 만들었고, 「현장 조명 설치 지시서」 세션에서는 작업자용 지시서를 문서로 만들었습니다. 이 책도 같은 방식으로 만들었습니다.",
      },
      {
        title: "8장. 여러 세션 나눠 쓰기",
        goal: "서로 다른 일을 별도 세션으로 나눠 동시에 진행합니다.",
        steps: [
          "하던 세션에서 “회사소개서 만드는 건 별도 세션으로 해줘”라고 입력합니다.",
          "카드가 나오면 New session 을 누릅니다.",
          "왼쪽 목록에서 원래 세션 아래 들여쓰기된 새 세션을 확인합니다.",
          "새 세션이 끝나면 결과 요약이 원래 세션으로 돌아옵니다.",
        ],
        example: "폴리 게임을 배포하는 동안 별도 세션이 회사소개서를 만들었고, 이 책도 갈라져 나온 세션이 만들었습니다.",
      },
      {
        title: "9장. CLAUDE.md와 메모리",
        goal: "매번 같은 설명을 반복하지 않도록 프로젝트 안내서를 둡니다.",
        steps: [
          "C:\\dev\\snake 폴더로 세션을 엽니다.",
          "메시지 칸에 /init 을 입력하면 C:\\dev\\snake\\CLAUDE.md 가 만들어집니다.",
          "“CLAUDE.md 맨 위에 ‘대화는 한국어로 한다’를 넣어줘”라고 덧붙입니다.",
          "메모장으로 CLAUDE.md 를 열어 직접 읽어 봅니다.",
          "기능을 바꿀 때마다 “CLAUDE.md도 같이 갱신해줘”라고 부탁합니다.",
        ],
        example: "폴리 프로젝트의 CLAUDE.md에는 ‘사용자와의 대화는 한국어로 한다’, 명령어 표, 파일 구조, 주의할 점이 들어 있습니다.",
        tip: "“이거 기억해줘”라고 하면 메모리에 저장됩니다. 비밀번호·토큰은 절대 넣지 마세요.",
      },
      {
        title: "10장. 자주 하는 실수",
        goal: "기록에서 실제로 만난 함정들.",
        steps: [
          "확인 안 된 것을 완료로 믿기 — 내장 브라우저에선 손 인식이 확인되지 않았습니다.",
          "도구가 없는 걸 모르고 시작하기 — Vercel CLI 부재, Node.js 22 필요.",
          "비밀 파일 커밋 — .env.local 은 .gitignore 에 넣고 채팅에도 붙이지 않기.",
          "휴대폰 화면 확인 빠뜨리기 — START 버튼이 잘려 하단 고정으로 고쳤습니다.",
          "폴더 위치 헷갈리기 — 비슷한 프로젝트 폴더가 여럿이었습니다.",
          "Claude의 가정을 그냥 넘기기 — 140루멘 = 140lm/W.",
          "한 세션에 모든 일 몰아넣기 — 주제가 바뀌면 새 세션.",
        ],
      },
    ],
  },
  // ── 저작권 만료(퍼블릭 도메인) 한국 단편소설. 원문은 위키문헌, 사이트에서 바로 읽기 ──
  {
    id: "10", title: "운수 좋은 날", author: "현진건", category: "소설",
    price: 0, cover: ["#334155", "#94a3b8"],
    publisher: "《개벽》", publishedAt: "1924-06-01", format: "웹 뷰어", readable: true, coverImage: "/covers/10.svg",
    source: { name: "위키문헌", url: "https://ko.wikisource.org/wiki/%EC%9A%B4%EC%88%98_%EC%A2%8B%EC%9D%80_%EB%82%A0", license: "퍼블릭 도메인 (저작권 만료)" },
    description:
      "비가 추적추적 내리는 겨울날, 인력거꾼 김 첨지에게 모처럼 운수 좋은 날이 찾아온다. 손님이 끊이지 않고 돈이 들어올수록 앓아누운 아내 생각에 불안은 커져만 가는데… 1924년 《개벽》에 발표된 한국 사실주의 단편의 대표작.",
    toc: ["운수 좋은 날 (전문)"],
  },
  {
    id: "11", title: "동백꽃", author: "김유정", category: "소설",
    price: 0, cover: ["#9f1239", "#fda4af"],
    publisher: "《조광》", publishedAt: "1936-05-01", format: "웹 뷰어", readable: true, coverImage: "/covers/11.svg",
    source: { name: "위키문헌", url: "https://ko.wikisource.org/wiki/%EB%8F%99%EB%B0%B1%EA%BD%83", license: "퍼블릭 도메인 (저작권 만료)" },
    description:
      "자꾸만 우리 수탉을 괴롭히는 점순이네 수탉. 눈치 없는 '나'와 마음을 들키고 싶은 점순이 사이의 닭싸움은 노란 동백꽃(생강나무꽃) 속에서 뜻밖의 결말을 맞는다. 산골 소년 소녀의 풋풋한 사랑을 해학적으로 그린 1936년 작품.",
    toc: ["동백꽃 (전문)"],
  },
  {
    id: "12", title: "봄·봄", author: "김유정", category: "소설",
    price: 0, cover: ["#3f6212", "#bef264"],
    publisher: "《조광》", publishedAt: "1935-12-01", format: "웹 뷰어", readable: true, coverImage: "/covers/12.svg",
    source: { name: "위키문헌", url: "https://ko.wikisource.org/wiki/%EB%B4%84%EB%B4%84", license: "퍼블릭 도메인 (저작권 만료)" },
    description:
      "점순이의 키가 자라면 성례를 시켜 주겠다는 장인의 말만 믿고 삼 년 넘게 머슴처럼 일해 온 '나'. 도무지 자라지 않는 점순이의 키를 두고 벌어지는 장인과 사위의 실랑이를 익살스럽게 그린 김유정의 대표작.",
    toc: ["봄·봄 (전문)"],
  },
  {
    id: "13", title: "메밀꽃 필 무렵", author: "이효석", category: "소설",
    price: 0, cover: ["#1e293b", "#e2e8f0"],
    publisher: "《조광》", publishedAt: "1936-10-01", format: "웹 뷰어", readable: true, coverImage: "/covers/13.svg",
    source: { name: "위키문헌", url: "https://ko.wikisource.org/wiki/%EB%A9%94%EB%B0%80%EA%BD%83_%ED%95%84_%EB%AC%B4%EB%A0%B5", license: "퍼블릭 도메인 (저작권 만료)" },
    description:
      "봉평 장을 파한 장돌뱅이 허 생원은 달밤에 메밀꽃이 소금을 뿌린 듯 흐뭇한 길을 걸으며 젊은 날의 단 한 번의 인연을 이야기한다. 서정적인 문장으로 한국 단편소설의 백미로 꼽히는 이효석의 1936년 작품.",
    toc: ["메밀꽃 필 무렵 (전문)"],
  },
  {
    id: "14", title: "날개", author: "이상", category: "소설",
    price: 0, cover: ["#0f172a", "#a5b4fc"],
    publisher: "《조광》", publishedAt: "1936-09-01", format: "웹 뷰어", readable: true, coverImage: "/covers/14.svg",
    source: { name: "위키문헌", url: "https://ko.wikisource.org/wiki/%EB%82%A0%EA%B0%9C", license: "퍼블릭 도메인 (저작권 만료)" },
    description:
      "‘박제가 되어 버린 천재’를 아시오? 해가 들지 않는 방에서 아내에게 기대어 살아가는 '나'의 무기력한 하루와 자의식을 그린 이상의 대표작. 1936년 《조광》에 발표된 한국 모더니즘 소설의 상징 같은 작품.",
    toc: ["날개 (전문)"],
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

export const formatPrice = (n: number) => (n === 0 ? "무료" : `${n.toLocaleString("ko-KR")}원`);
