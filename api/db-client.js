import { createClient } from '@supabase/supabase-js';
import { triggerRestore } from './db-wake.js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

// Do not let a missing deployment variable crash the serverless module at import time.
export const databaseConfigured = Boolean(supabaseUrl && serviceRoleKey);

const supabase = databaseConfigured
  ? createClient(supabaseUrl, serviceRoleKey, {
    global: {
      fetch: async (url, options) => {
        const res = await fetch(url, options);
        if (!res.ok && res.status >= 500) triggerRestore();
        return res;
        },
      },
    })
  : null;

export const databaseUnavailable = {
  error:
    'Database is not configured. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to the deployment environment.',
  code: 'DATABASE_NOT_CONFIGURED',
};

export const fallbackProfile = {
  id: 1,
  display_name: 'Shlok Magdum',
  tagline: 'Author. Gamer. Soccer Player.',
  marathi_badge: 'Full-Stack Profile',
  bio: 'A personal archive of books, games, football memories, and community shoutouts.',
  instagram_handle: '@shlok_magdum97',
  location_label: '',
  book_title: 'Magic and the Real World',
  book_author: 'Shlok Magdum',
  book_platform: 'BriBooks',
  book_breadcrumb: '',
  book_snippet: '',
  book_price: '',
  book_rating: '5.0',
  book_reviews_count: 4,
  book_shipping_note: '',
  book_image_url: '/images/bribooks-listing.svg',
};

export default supabase;
