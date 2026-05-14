# Arquitectura evolucionada

Esta version migra el MVP estatico a Next.js manteniendo los flujos existentes:

- `app/page.jsx`: cliente React con inicio, mapa, logbook, pronostico, perfil y admin.
- `app/api/*`: API routes Node que simulan backend.
- `lib/shared/catalog.js`: dataset semilla y contratos de datos.
- `lib/shared/calculations.js`: calculos reutilizables para IA mock, BiteScore y distancia.
- `lib/server/store.js`: repositorio mock en memoria; es el punto a reemplazar por Supabase/PostgreSQL.
- `docs/postgis-schema.sql`: esquema de referencia para PostgreSQL + PostGIS.

## Como evolucionar cada capa

1. Frontend web: ya usa Next.js. Si se prioriza mobile, una app Expo puede consumir los mismos endpoints.
2. Backend: mover la logica de `lib/server/store.js` a NestJS o Supabase Edge Functions.
3. Base de datos: implementar `docs/postgis-schema.sql` y reemplazar busquedas mock por consultas `ST_DWithin`.
4. Auth: reemplazar la sesion demo por Supabase Auth/Auth0/Firebase y validar `userId` del token.
5. Storage: reemplazar dataURL por subida a Supabase Storage/S3/Cloudinary.
6. IA: reemplazar `/api/ai/estimate` por un servicio de vision calibrado con especies y fotos locales.

La idea es que el MVP siga corriendo hoy, pero con contratos parecidos a una arquitectura productiva.
