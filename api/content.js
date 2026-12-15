// Vercel serverless function: GET /api/content (same data as the Express server).
import { content } from '../server/src/content.js';

export default function handler(_req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=86400');
  res.status(200).json(content);
}
