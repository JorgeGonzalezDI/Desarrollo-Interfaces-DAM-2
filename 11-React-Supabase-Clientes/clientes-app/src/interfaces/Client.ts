// Fila de la tabla clients de Supabase
export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  created_at: string;
}

// Lo que manda el formulario: sin id ni created_at, que los pone la base de datos
export type NewClient = Omit<Client, 'id' | 'created_at'>;
