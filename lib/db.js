import { neon } from '@neondatabase/serverless';
export const sql = (...a) => neon(process.env.DATABASE_URL)(...a);
