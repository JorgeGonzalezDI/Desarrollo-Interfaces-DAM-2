# Clientes App (Ionic + React + Supabase)

Aplicación de Desarrollo de Interfaces (2º DAM) que lee y añade clientes en una tabla de Supabase.
Usa Bootstrap para la tabla, el formulario y la barra de navegación, y está desplegada en Vercel.

## Páginas

- **Ver clientes** (`/clients`): tabla con los clientes de Supabase y detalle del seleccionado.
- **Añadir clientes** (`/new-client`): formulario para insertar un cliente.
- **About** (`/about`): descripción, imagen webp y vídeo de YouTube.

## Puesta en marcha

1. Ejecuta `supabase/clients.sql` en el SQL Editor de Supabase.
2. Copia `.env.example` como `.env` y pon la URL y la clave de tu proyecto.
3. `npm install` y `npm run dev` (o `ionic serve`).

En Vercel hay que crear las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_KEY`.
