import { doctors } from '../server/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { q, dept, avail } = req.query || {};
  let result = doctors;
  if (q) {
    const query = String(q).toLowerCase();
    result = result.filter((doctor) => `${doctor.role_title} ${doctor.department}`.toLowerCase().includes(query));
  }
  if (dept) result = result.filter((doctor) => doctor.department_slug === String(dept));
  if (avail === 'sunday') result = result.filter((doctor) => doctor.sunday_clinic);
  return res.status(200).json(result);
}
