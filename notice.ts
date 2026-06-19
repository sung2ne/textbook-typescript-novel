interface Notice {
  title: string;
  content: string;
  author: string;
  priority: "low" | "normal" | "high";
  tags: string[];
}

function createNotice(
  title: string,
  content: string,
  author: string,
  priority: "low" | "normal" | "high" = "normal",
  ...tags: string[]
): Notice {
  return {
    title,
    content,
    author,
    priority,
    tags
  };
}

// 필수 매개변수만
const basicNotice = createNotice(
  "시스템 점검 안내",
  "2월 5일 오전 2시부터 4시까지 점검합니다.",
  "관리자"
);

// 모든 매개변수 지정
const urgentNotice = createNotice(
  "긴급 보안 패치",
  "즉시 업데이트가 필요합니다.",
  "보안팀",
  "high",
  "보안", "긴급", "필수"
);

console.log(basicNotice.priority);    // normal (기본값)
console.log(basicNotice.tags);        // [] (나머지 매개변수 없음)
console.log(urgentNotice.priority);   // high
console.log(urgentNotice.tags);       // ["보안", "긴급", "필수"]
