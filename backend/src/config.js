import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envPath)) process.loadEnvFile(envPath);

const env = process.env;

// Nilai bawaan mengikuti instalasi XAMPP standar, sama seperti config/database.php versi lama.
export const config = {
  host: env.HOST || '127.0.0.1',
  port: Number(env.PORT) || 3000,
  db: {
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT) || 3306,
    database: env.DB_NAME || 'agenda_perumdam',
    user: env.DB_USER || 'root',
    password: env.DB_PASS || '',
  },
};
