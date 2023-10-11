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
      host: process.env.DATABASE_HOST ?? '127.0.0.1',
      port: parseInt(process.env.DATABASE_PORT!, 10) ?? 5432,
      username: process.env.DATABASE_USER ?? 'postgres',
      password: process.env.DATABASE_PASS ?? 'supersecret',
      db: process.env.DATABASE_DB ?? 'postgres',
    },
  };
};
