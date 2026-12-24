import { departments } from '../../server/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const department = departments.find((item) => item.slug === req.query.slug);
  return department
    ? res.status(200).json(department)
    : res.status(404).json({ error: 'Department not found' });
}
