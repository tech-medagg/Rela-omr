import { departments, doctors, packages } from '../server/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const query = String(req.query?.q || '').toLowerCase().trim();
  const words = query.split(/\s+/).filter((word) => word.length > 2);
  if (query.includes('cardio') || query.includes('heart')) words.push('cardiology');
  if (query.includes('maternity')) words.push('obstetrics');
  const matches = (value) => Boolean(query) && words.some((word) => String(value).toLowerCase().includes(word));
  return res.status(200).json({
    departments: departments.filter((item) => matches(`${item.name} ${item.short_desc}`)),
    doctors: doctors.filter((item) => matches(item.role_title)),
    packages: packages.filter((item) => matches(item.name)),
  });
}
