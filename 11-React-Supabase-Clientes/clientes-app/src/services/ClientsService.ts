import { supabase } from '../config/supabase';
import type { Client, NewClient } from '../interfaces/Client';

// Las páginas no hablan con Supabase directamente, pasan por este servicio
// (como el ClientsService de Angular).
export class ClientsService {
  static async getClients(): Promise<Client[]> {
    const { data, error } = await supabase.from('clients').select('*').order('id', { ascending: true });
    if (error) throw new Error(error.message);
    return data as Client[];
  }

  static async addClient(client: NewClient): Promise<void> {
    const { error } = await supabase.from('clients').insert([client]);
    if (error) throw new Error(error.message);
  }
}
