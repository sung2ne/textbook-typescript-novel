interface Config {
  host?: string;
  port?: number;
}

function buildUrl(config: Config): string {
  const host = config.host ?? "localhost";
  const port = config.port ?? 3000;
  return `http://${host}:${port}`;
}

function validateConfig(config: Config): string {
  if (!config.host || !config.port) {
    // host 또는 port가 없거나 falsy입니다
    return "설정이 불완전합니다.";
  }

  // 이 줄에 도달하면 host와 port 둘 다 truthy 값입니다
  // TypeScript는 config.host와 config.port가 각각 string, number임을 압니다
  return `연결: ${config.host}:${config.port}`;
}

console.log(buildUrl({ host: "example.com", port: 8080 }));
// http://example.com:8080
console.log(validateConfig({ host: "example.com" }));
// 설정이 불완전합니다.
console.log(validateConfig({ host: "example.com", port: 8080 }));
// 연결: example.com:8080
