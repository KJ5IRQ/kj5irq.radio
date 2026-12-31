/* Sample text shows on this machine and never on the live site.

   `npm run dev` and `npm run build:draft` show it. `npm run build`, which is
   what the deploy runs, leaves it out, and scripts/check-samples.mjs rejects
   the build if any gets through. */
export const showSamples = import.meta.env.DEV || process.env.DRAFT === '1';
