import { supabase, supabaseInfo } from './supabase';

// Reto 1: comprueba la conexión al arrancar y lo saca por la consola del navegador
export async function checkConnection(): Promise<void> {
  const { count, error } = await supabase.from('clients').select('*', { count: 'exact', head: true });

  if (error) {
    console.error('Error de conexión con Supabase:', error.message);
    return;
  }

  console.log('Conexión correcta');
  console.log('Datos de la conexión:', {
    url: supabaseInfo.url,
    tabla: 'clients',
    registros: count,
  });
}
