function createEmail(
  to: string,
  subject: string,
  priority: "low" | "normal" | "high" = "normal"
): string {
  return `[${priority.toUpperCase()}] ${to}에게: ${subject}`;
}

console.log(createEmail("minjun@example.com", "안녕하세요"));
// [NORMAL] minjun@example.com에게: 안녕하세요

console.log(createEmail("admin@example.com", "서버 점검", "high"));
// [HIGH] admin@example.com에게: 서버 점검
