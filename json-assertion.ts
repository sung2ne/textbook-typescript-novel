interface Config {
  host: string;
  port: number;
  debug: boolean;
}

const configJson = '{"host":"localhost","port":3000,"debug":true}';
const config = JSON.parse(configJson) as Config;

console.log(`${config.host}:${config.port}`);   // localhost:3000
