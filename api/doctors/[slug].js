import { doctors } from '../../server/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const doctor = doctors.find((item) => item.slug === req.query.slug);
  return doctor
    ? res.status(200).json(doctor)
    : res.status(404).json({ error: 'Specialist not found' });
}
