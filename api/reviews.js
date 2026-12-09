import supabase from './db-client.js';

function clean(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('patient_reviews')
        .select('id, author, text, rating, photo_url, likes, dislikes, created_at')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const body = req.body || {};
      const author = clean(body.author, 80);
      const text = clean(body.text, 1200);
      const rating = Math.max(1, Math.min(5, Number(body.rating) || 5));
      const photo_url = clean(body.photo_url, 500);

      if (author.length < 2) {
        return res.status(400).json({ error: 'author', message: 'Nom requis.' });
      }
      if (text.length < 5) {
        return res.status(400).json({ error: 'text', message: 'Avis trop court.' });
      }
      if (photo_url && !/^https?:\/\//.test(photo_url)) {
        return res.status(400).json({ error: 'photo', message: 'Image invalide.' });
      }

      const { data, error } = await supabase
        .from('patient_reviews')
        .insert({ author, text, rating, photo_url: photo_url || null })
        .select('id, author, text, rating, photo_url, likes, dislikes, created_at')
        .single();
      if (error) throw error;
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('reviews API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
