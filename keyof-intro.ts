interface Config {
  host: string;
  port: number;
  debug: boolean;
}

type ConfigKey = keyof Config;
// ConfigKey의 타입은 "host" | "port" | "debug"

const key1: ConfigKey = "host";    // 가능
const key2: ConfigKey = "port";    // 가능
// const key3: ConfigKey = "url";  // 오류 — "url"은 Config의 키가 아닙니다
