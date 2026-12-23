import supabase, { databaseConfigured, databaseUnavailable } from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!databaseConfigured) {
    if (req.method === 'GET') return res.status(200).json([]);
    return res.status(503).json(databaseUnavailable);
  }

  try {
    if (req.method === 'GET') {
      const { category, status, search } = req.query || {};
      let query = supabase
        .from('games')
        .select('*')
        .order('is_favorite', { ascending: false })
        .order('id', { ascending: true });

      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      if (status && status !== 'All') {
        query = query.eq('status', status);
      }

      const { data, error } = await query;
      if (error) throw error;

      let result = data || [];
      if (search && String(search).trim()) {
        const term = String(search).trim().toLowerCase();
        result = result.filter(
          (g) =>
            g.title?.toLowerCase().includes(term) ||
            g.franchise?.toLowerCase().includes(term) ||
            g.platform?.toLowerCase().includes(term) ||
            g.sub_type?.toLowerCase().includes(term)
        );
      }
      return res.status(200).json(result);
    }

    if (req.method === 'POST') {
      const {
        title,
        category,
        sub_type,
        franchise,
        platform,
        release_year,
        status,
        rating,
        is_favorite,
        notes,
        accent_color,
      } = req.body || {};

      if (!title || !String(title).trim()) {
        return res.status(400).json({ error: 'Game title is required' });
      }
      if (!category || !String(category).trim()) {
        return res.status(400).json({ error: 'Category is required' });
      }

      const parsedYear = release_year ? Number(release_year) : null;
      const parsedRating = rating !== '' && rating !== null && rating !== undefined ? Number(rating) : null;

      const { data, error } = await supabase
        .from('games')
        .insert({
          title: String(title).trim(),
          category: String(category).trim(),
          sub_type: sub_type ? String(sub_type).trim() : 'Classic',
          franchise: franchise ? String(franchise).trim() : String(category).trim(),
          platform: platform ? String(platform).trim() : 'PC / Console',
          release_year: Number.isFinite(parsedYear) ? parsedYear : null,
          status: status ? String(status).trim() : 'Completed',
          rating: Number.isFinite(parsedRating) ? Math.max(0, Math.min(10, parsedRating)) : null,
          is_favorite: Boolean(is_favorite),
          notes: notes ? String(notes).trim() : '',
          accent_color: accent_color ? String(accent_color).trim() : '#F5A524',
        })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const { id, ...fields } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Game id is required' });
      }

      const updatePayload = {};
      if (fields.title !== undefined) {
        if (!String(fields.title).trim()) {
          return res.status(400).json({ error: 'Game title cannot be empty' });
        }
        updatePayload.title = String(fields.title).trim();
      }
      if (fields.category !== undefined) updatePayload.category = String(fields.category).trim();
      if (fields.sub_type !== undefined) updatePayload.sub_type = String(fields.sub_type).trim();
      if (fields.franchise !== undefined) updatePayload.franchise = String(fields.franchise).trim();
      if (fields.platform !== undefined) updatePayload.platform = String(fields.platform).trim();
      if (fields.status !== undefined) updatePayload.status = String(fields.status).trim();
      if (fields.notes !== undefined) updatePayload.notes = String(fields.notes).trim();
      if (fields.accent_color !== undefined) updatePayload.accent_color = String(fields.accent_color).trim();
      if (fields.is_favorite !== undefined) updatePayload.is_favorite = Boolean(fields.is_favorite);
      if (fields.release_year !== undefined) {
        const y = Number(fields.release_year);
        updatePayload.release_year = fields.release_year !== '' && fields.release_year !== null && Number.isFinite(y) ? y : null;
      }
      if (fields.rating !== undefined) {
        const r = Number(fields.rating);
        updatePayload.rating = fields.rating !== '' && fields.rating !== null && Number.isFinite(r)
          ? Math.max(0, Math.min(10, r))
          : null;
      }

      const { data, error } = await supabase
        .from('games')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Game id is required' });
      }
      const { error } = await supabase.from('games').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true, id });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Games API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
