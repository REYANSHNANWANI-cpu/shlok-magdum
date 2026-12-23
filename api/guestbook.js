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
        .from('guestbook_posts')
        .select('*')
        .order('cheers', { ascending: false })
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const { author_name, topic_tag, message } = req.body || {};
      if (!author_name || !String(author_name).trim()) {
        return res.status(400).json({ error: 'Name is required' });
      }
      if (!message || !String(message).trim()) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const { data, error } = await supabase
        .from('guestbook_posts')
        .insert({
          author_name: String(author_name).trim().slice(0, 60),
          topic_tag: topic_tag ? String(topic_tag).trim() : 'Shoutout',
          message: String(message).trim().slice(0, 400),
          cheers: 1,
        })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const { id, action, message } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Post id is required' });
      }

      if (action === 'cheer') {
        const { data: current, error: fetchErr } = await supabase
          .from('guestbook_posts')
          .select('cheers')
          .eq('id', id)
          .single();
        if (fetchErr) throw fetchErr;
        const nextCheers = (current?.cheers || 0) + 1;
        const { data, error } = await supabase
          .from('guestbook_posts')
          .update({ cheers: nextCheers })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return res.status(200).json(data);
      }

      if (!message || !String(message).trim()) {
        return res.status(400).json({ error: 'Message cannot be empty' });
      }

      const { data, error } = await supabase
        .from('guestbook_posts')
        .update({ message: String(message).trim().slice(0, 400) })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) {
        return res.status(400).json({ error: 'Post id is required' });
      }
      const { error } = await supabase.from('guestbook_posts').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true, id });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Guestbook API error:', err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
