import { useState } from 'react';

import type { NewClient } from '../interfaces/Client';

// Componente hijo: el formulario no sabe nada de Supabase.
// Cuando se envía, le pasa los datos al padre con onSubmit y el padre decide qué hacer.
interface ClientFormProps {
  saving: boolean;
  onSubmit: (client: NewClient) => Promise<boolean>;
}

const emptyForm = { name: '', email: '', phone: '', city: '' };

const ClientForm: React.FC<ClientFormProps> = ({ saving, onSubmit }) => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.name.trim() === '' || form.email.trim() === '') {
      setError('El nombre y el email son obligatorios.');
      return;
    }
    setError(null);
    const saved = await onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      city: form.city.trim() || null,
    });
    if (saved) setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-body">
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Nombre *</label>
        <input id="name" name="name" className="form-control" value={form.name} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email *</label>
        <input id="email" name="email" type="email" className="form-control" value={form.email} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="phone" className="form-label">Teléfono</label>
        <input id="phone" name="phone" className="form-control" value={form.phone} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="city" className="form-label">Ciudad</label>
        <input id="city" name="city" className="form-control" value={form.city} onChange={handleChange} />
      </div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Guardando...' : 'Guardar cliente'}
      </button>
    </form>
  );
};

export default ClientForm;
