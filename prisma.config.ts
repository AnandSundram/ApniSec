import 'dotenv/config';
import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    // This tells Prisma to look for your Supabase URL in the .env file
    url: process.env.DATABASE_URL,
  },
});
