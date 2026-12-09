import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const body = req.body || {};
    const review_id = Number(body.review_id);
    const visitor_id = typeof body.visitor_id === 'string' ? body.visitor_id.slice(0, 64) : '';
    const reaction = body.reaction === 'dislike' ? 'dislike' : body.reaction === 'like' ? 'like' : null;

    if (!Number.isInteger(review_id) || review_id <= 0) {
      return res.status(400).json({ error: 'review_id', message: 'Avis invalide.' });
    }
    if (!visitor_id) {
      return res.status(400).json({ error: 'visitor_id', message: 'Visiteur invalide.' });
    }
    if (!reaction) {
      return res.status(400).json({ error: 'reaction', message: 'Réaction invalide.' });
    }

    const { data: existing, error: fetchError } = await supabase
      .from('review_reactions')
      .select('id, reaction')
      .eq('review_id', review_id)
      .eq('visitor_id', visitor_id)
      .maybeSingle();
    if (fetchError) throw fetchError;

    if (existing) {
      if (existing.reaction === reaction) {
        const { error } = await supabase.from('review_reactions').delete().eq('id', existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('review_reactions')
          .update({ reaction })
          .eq('id', existing.id);
        if (error) throw error;
      }
    } else {
      const { error } = await supabase
        .from('review_reactions')
        .insert({ review_id, visitor_id, reaction });
      if (error) throw error;
    }

    const { data: counts, error: countError } = await supabase
      .from('review_reactions')
      .select('reaction')
      .eq('review_id', review_id);
    if (countError) throw countError;

    const likes = (counts || []).filter((row) => row.reaction === 'like').length;
    const dislikes = (counts || []).filter((row) => row.reaction === 'dislike').length;

    await supabase.from('patient_reviews').update({ likes, dislikes }).eq('id', review_id);

    return res.status(200).json({ ok: true, likes, dislikes, reaction });
  } catch (err) {
    console.error('reactions API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
