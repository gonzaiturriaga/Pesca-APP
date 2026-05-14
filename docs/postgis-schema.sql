create extension if not exists postgis;

create table app_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  avatar_url text,
  approximate_location text,
  role text not null default 'user',
  created_at timestamptz not null default now()
);

create table species (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  scientific_name text,
  typical_length_cm int4range,
  typical_weight_kg numrange,
  notes text
);

create table regions (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table communes (
  id uuid primary key default gen_random_uuid(),
  region_id uuid not null references regions(id),
  name text not null
);

create table fishing_spots (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region_id uuid references regions(id),
  commune_id uuid references communes(id),
  type text not null,
  description text,
  recommended_fishing text,
  difficulty text,
  best_season text,
  accessibility text,
  safety_notes text,
  regulation_notes text,
  is_sensitive boolean not null default false,
  geom geography(point, 4326) not null,
  created_at timestamptz not null default now()
);

create index fishing_spots_geom_idx on fishing_spots using gist (geom);

create table spot_species (
  spot_id uuid not null references fishing_spots(id) on delete cascade,
  species_id uuid not null references species(id) on delete cascade,
  size_notes text,
  primary key (spot_id, species_id)
);

create table guides (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  photo_url text,
  region_id uuid references regions(id),
  commune_id uuid references communes(id),
  zone text,
  experience text,
  phone text,
  whatsapp text,
  socials jsonb not null default '{}'::jsonb,
  prices text,
  availability text,
  included_services text,
  languages text[],
  rating numeric(2,1),
  geom geography(point, 4326)
);

create index guides_geom_idx on guides using gist (geom);

create table catches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references app_users(id),
  spot_id uuid not null references fishing_spots(id),
  species_id uuid references species(id),
  catch_date date not null,
  catch_time time,
  technique text,
  comment text,
  photo_url text,
  privacy text not null default 'water',
  ai_estimate_json jsonb not null default '{}'::jsonb,
  geom geography(point, 4326),
  created_at timestamptz not null default now()
);

create index catches_geom_idx on catches using gist (geom);
create index catches_created_at_idx on catches (created_at desc);

create table likes (
  user_id uuid not null references app_users(id) on delete cascade,
  catch_id uuid not null references catches(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, catch_id)
);

create table comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references app_users(id),
  entity_type text not null,
  entity_id uuid not null,
  body text not null,
  status text not null default 'visible',
  created_at timestamptz not null default now()
);

create table follows (
  follower_id uuid not null references app_users(id) on delete cascade,
  following_id uuid not null references app_users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id)
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references app_users(id),
  entity_type text not null,
  entity_id uuid not null,
  reason text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

-- Radio query example:
-- select *
-- from fishing_spots
-- where st_dwithin(geom, st_makepoint(:lng, :lat)::geography, :radius_meters)
-- order by st_distance(geom, st_makepoint(:lng, :lat)::geography);
