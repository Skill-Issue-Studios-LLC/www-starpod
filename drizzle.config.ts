import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './node_modules/@starpod/turso/src/schema.ts',
  // Keeps `db:push` from offering to drop tables that aren't Starpod's.
  tablesFilter: [
    'Episode',
    'Person',
    'HostOrGuest',
    'Sponsor',
    'SponsorForEpisode'
  ],
  out: './drizzle',
  dialect: 'turso',
  dbCredentials: {
    url: process.env.ASTRO_DB_REMOTE_URL!,
    authToken: process.env.ASTRO_DB_APP_TOKEN!
  }
});
