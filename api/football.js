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
      const { data, error } = await supabase
        .from('football_entries')
        .select('*')
        .order('id', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const { title, entry_type, summary, intensity } = req.body || {};
      if (!title || !String(title).trim()) {
        return res.status(400).json({ error: 'Entry title is required' });
      }
      const { data, error } = await supabase
        .from('football_entries')
        .insert({
          title: String(title).trim(),
          entry_type: entry_type ? String(entry_type).trim() : 'Highlight',
          summary: summary ? String(summary).trim() : '',
          intensity: intensity ? String(intensity).trim() : 'Core',
        })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const { id, title, entry_type, summary, intensity } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Entry id is required' });
      }
      if (!title || !String(title).trim()) {
        return res.status(400).json({ error: 'Entry title is required' });
      }
      const { data, error } = await supabase
        .from('football_entries')
        .update({
          title: String(title).trim(),
          entry_type: entry_type ? String(entry_type).trim() : 'Highlight',
          summary: summary ? String(summary).trim() : '',
          intensity: intensity ? String(intensity).trim() : 'Core',
        })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Entry id is required' });
      }
      const { error } = await supabase.from('football_entries').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true, id });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Football API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
