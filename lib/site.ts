// Vercel sets this to the production domain, custom or *.vercel.app, at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
