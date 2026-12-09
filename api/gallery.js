import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('gallery_items')
        .select('id, image_url, alt_fr, alt_ar, caption_fr, caption_ar, category_fr, category_ar, sort_order, featured')
        .order('featured', { ascending: false })
        .order('sort_order', { ascending: true });
      if (error) throw error;
      res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
      return res.status(200).json(data || []);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('gallery API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
