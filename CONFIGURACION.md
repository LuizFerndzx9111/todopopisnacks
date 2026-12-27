# Configuración opcional avanzada (TodoPopiSnacks)

La página ya funciona completa al abrirla o subirla a GitHub Pages / cualquier servidor.
Si deseas activar **visitas globales de todos los visitantes** y **sincronización automática de nuevas fotos de Instagram**, sigue estos pasos:

## 1. Conteo global automático y tabla detallada (Supabase gratis opcional)

- **Conteo global listo sin configurar nada:** la página suma y muestra automáticamente las visitas y visitantes únicos desde cualquier teléfono o modo incógnito usando `abacus.jasoncameron.dev` (visible tocando el logo de **TodoPopiSnacks**).
- **Tabla detallada global (IP, sector y teléfono de todos los dispositivos):** para ver en la tabla inferior el historial de *todos* los visitantes desde cualquier teléfono en una sola base privada:

1. Crea un proyecto gratis en [Supabase](https://supabase.com/).
2. Ve a **SQL Editor** y ejecuta este script:

```sql
create table if not exists public.page_visits (
  id bigint generated always as identity primary key,
  visit_id text not null unique,
  visitor_id text not null,
  visited_at timestamptz not null default now(),
  ip text,
  country text,
  region text,
  city text,
  sector text,
  accuracy_type text,
  accuracy_meters double precision,
  lat double precision,
  lon double precision,
  device text
);

alter table public.page_visits enable row level security;

create policy "Permitir insertar visitas" on public.page_visits
  for insert to anon with check (true);

create policy "Permitir leer visitas" on public.page_visits
  for select to anon using (true);

create policy "Permitir actualizar GPS de visita" on public.page_visits
  for update to anon using (true) with check (true);
```

3. En **Project Settings → API**, copia tu **Project URL** y **anon public key** y pégalos en `app.js`:

```js
supabaseUrl: 'https://TU-PROYECTO.supabase.co',
supabaseAnonKey: 'TU_ANON_KEY',
```

## 2. Sincronizar automáticamente fotos nuevas de @todopopisnacks

Por seguridad de Instagram (CORS y bloqueo de inicio de sesión), los navegadores no pueden leer el perfil de Instagram directamente sin API.
- **Sin configurar nada:** la página baraja y rota automáticamente todas las fotos locales de `@todopopisnacks` cada vez que alguien entra.
- **Con sincronización en vivo:** crea un feed JSON gratuito en [Behold.so](https://behold.so/) conectando `@todopopisnacks`, copia tu URL JSON y pégala en `app.js`:

```js
instagramFeedUrl: 'https://feeds.behold.so/TU_FEED_ID',
```

## 3. Cambiar la música de fondo ambiente por un MP3 propio

La web incluye música ambiente generada directamente por el navegador (sin archivos externos). Si prefieres usar tu propia pista, coloca un archivo en:

`assets/audio/ambient.mp3`

La página lo detectará y lo reproducirá automáticamente en lugar del sintetizador.
