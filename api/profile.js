import supabase, { databaseConfigured, databaseUnavailable, fallbackProfile } from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!databaseConfigured) {
    if (req.method === 'GET') return res.status(200).json(fallbackProfile);
    return res.status(503).json(databaseUnavailable);
  }

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('profile_meta')
        .select('*')
        .order('id', { ascending: true })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return res.status(200).json(data || null);
    }

    if (req.method === 'PUT') {
      const {
        id,
        display_name,
        tagline,
        marathi_badge,
        bio,
        instagram_handle,
        book_title,
        book_author,
        book_platform,
        book_breadcrumb,
        book_snippet,
        book_price,
        book_rating,
        book_reviews_count,
        book_shipping_note,
      } = req.body || {};

      if (!display_name || !String(display_name).trim()) {
        return res.status(400).json({ error: 'Display name is required' });
      }

      const payload = {
        display_name: String(display_name).trim(),
        tagline: tagline ? String(tagline).trim() : '',
        marathi_badge: marathi_badge ? String(marathi_badge).trim() : 'Full-Stack Profile',
        bio: bio ? String(bio).trim() : '',
        instagram_handle: instagram_handle ? String(instagram_handle).trim() : '@shlok_magdum97',
        book_title: book_title ? String(book_title).trim() : 'Magic and the Real World',
        book_author: book_author ? String(book_author).trim() : 'Shlok Magdum',
        book_platform: book_platform ? String(book_platform).trim() : 'BriBooks',
        book_breadcrumb: book_breadcrumb ? String(book_breadcrumb).trim() : '',
        book_snippet: book_snippet ? String(book_snippet).trim() : '',
        book_price: book_price ? String(book_price).trim() : '',
        book_rating: book_rating ? String(book_rating).trim() : '',
        book_reviews_count: Number.isFinite(Number(book_reviews_count)) ? Number(book_reviews_count) : 4,
        book_shipping_note: book_shipping_note ? String(book_shipping_note).trim() : '',
        updated_at: new Date().toISOString(),
      };

      let targetId = id;
      if (!targetId) {
        const existing = await supabase
          .from('profile_meta')
          .select('id')
          .order('id', { ascending: true })
          .limit(1)
          .maybeSingle();
        if (existing.error) throw existing.error;
        targetId = existing.data?.id;
      }

      if (targetId) {
        const { data, error } = await supabase
          .from('profile_meta')
          .update(payload)
          .eq('id', targetId)
          .select()
          .single();
        if (error) throw error;
        return res.status(200).json(data);
      } else {
        const { data, error } = await supabase
          .from('profile_meta')
          .insert({ ...payload, book_image_url: '/images/bribooks-listing.svg' })
          .select()
          .single();
        if (error) throw error;
        return res.status(200).json(data);
      }
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Profile API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
