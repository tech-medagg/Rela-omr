import { packages } from '../server/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const tier = String(req.query?.tier || '');
  const result = tier ? packages.filter((item) => item.tier === tier) : packages;
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
  return res.status(200).json(result);
}