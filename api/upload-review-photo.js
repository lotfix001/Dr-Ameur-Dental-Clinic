import supabase from './db-client.js';

const MAX_BYTES = 2 * 1024 * 1024;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { fileName, fileBase64, contentType } = req.body || {};
    if (!fileBase64 || !contentType) {
      return res.status(400).json({ error: 'Fichier manquant.' });
    }
    if (!/^image\/(jpeg|png|webp)$/.test(contentType)) {
      return res.status(400).json({ error: 'Format non autorisé.' });
    }

    const buffer = Buffer.from(fileBase64, 'base64');
    if (buffer.length > MAX_BYTES) {
      return res.status(400).json({ error: 'Image trop volumineuse (2 Mo max).' });
    }

    const ext = contentType === 'image/png' ? 'png' : contentType === 'image/webp' ? 'webp' : 'jpg';
    const path = `reviews/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage
      .from('review-photos')
      .upload(path, buffer, { contentType, upsert: false });
    if (error) throw error;

    const { data } = supabase.storage.from('review-photos').getPublicUrl(path);
    return res.status(200).json({ url: data.publicUrl });
  } catch (err) {
    console.error('upload API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
