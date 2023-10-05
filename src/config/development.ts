export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  db: string;
}

// interface RedisConfig {
//   host: string;
//   port: number;
// }

export interface AppConfig {
  database: DatabaseConfig;
  // redis?: RedisConfig;
}

export default (): AppConfig => {
  return {
    database: {
      host: process.env.DATABASE_HOST ?? '',
      port: parseInt(process.env.DATABASE_PORT!, 10) ?? 5432,
      username: process.env.DATABASE_USER ?? '',
      password: process.env.DATABASE_PASS ?? '',
      db: process.env.DATABASE_DB ?? '',
    },
  };
};
