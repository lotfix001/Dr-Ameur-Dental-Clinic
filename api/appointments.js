import supabase from './db-client.js';

function clean(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'POST') {
      const body = req.body || {};
      const name = clean(body.name, 120);
      const phone = clean(body.phone, 40);
      const preferred_date = clean(body.preferred_date, 20);
      const preferred_time = clean(body.preferred_time, 10);
      const message = clean(body.message, 1000);
      const lang = clean(body.lang, 5) === 'ar' ? 'ar' : 'fr';

      if (name.length < 2) return res.status(400).json({ error: 'name', message: 'Le nom est requis.' });
      if (!/^[0-9+\s().-]{8,}$/.test(phone)) {
        return res.status(400).json({ error: 'phone', message: 'Numéro de téléphone invalide.' });
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(preferred_date)) {
        return res.status(400).json({ error: 'date', message: 'Date souhaitée invalide.' });
      }
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(preferred_time)) {
        return res.status(400).json({ error: 'time', message: 'Heure souhaitée invalide.' });
      }

      const { data, error } = await supabase
        .from('appointments')
        .insert({
          name,
          phone,
          preferred_date,
          preferred_time,
          message,
          lang,
          source: clean(body.source, 20) || 'website-form',
          status: 'new',
        })
        .select('id, name, preferred_date, preferred_time, created_at')
        .single();
      if (error) throw error;
      return res.status(201).json({ ok: true, appointment: data });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('appointments API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
