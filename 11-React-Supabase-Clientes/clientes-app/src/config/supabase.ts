import { createClient } from '@supabase/supabase-js';

// Las claves vienen del archivo .env (en local) o de las variables de entorno de Vercel.
// En Vite solo llegan al navegador las variables que empiezan por VITE_.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY as string | undefined;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_KEY en el archivo .env');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
export const supabaseInfo = { url: supabaseUrl };
