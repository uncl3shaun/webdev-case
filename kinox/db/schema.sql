-- kinox дерекқорының кестелері
-- pgadmin ішінде query tool арқылы немесе npm run db командасымен іске қосылады

-- ескі кестелерді өшіру (қайта құру үшін)
drop table if exists messages cascade;
drop table if exists news cascade;
drop table if exists collection_movies cascade;
drop table if exists collections cascade;
drop table if exists history cascade;
drop table if exists favorites cascade;
drop table if exists reviews cascade;
drop table if exists episodes cascade;
drop table if exists movie_people cascade;
drop table if exists people cascade;
drop table if exists movie_genres cascade;
drop table if exists genres cascade;
drop table if exists movies cascade;
drop table if exists users cascade;
drop table if exists plans cascade;

-- жазылым тарифтері
create table plans (
  id serial primary key,
  name text not null,
  price integer not null default 0,
  quality text not null default 'hd',
  screens integer not null default 1,
  features text not null default ''
);

-- қолданушылар (тек логин, құпиясөз жоқ)
create table users (
  id serial primary key,
  username text not null unique,
  display_name text not null,
  role text not null default 'user',
  bio text not null default '',
  color text not null default '#b23a44',
  plan_id integer references plans(id) on delete set null,
  created_at timestamp not null default now()
);

-- жанрлар
create table genres (
  id serial primary key,
  name text not null,
  slug text not null unique,
  description text not null default ''
);

-- фильмдер, сериалдар және мультфильмдер бір кестеде
create table movies (
  id serial primary key,
  title text not null,
  original_title text not null default '',
  other_titles text not null default '', -- басқа атаулары, мысалы fnaf
  kind text not null default 'movie',
  year integer not null,
  duration integer not null default 0,
  seasons integer not null default 0,
  age text not null default '12+',
  country text not null default '',
  director text not null default '',
  tagline text not null default '',
  description text not null default '',
  poster text not null default '',
  backdrop text not null default '',
  trailer text not null default '',
  rating numeric(3,1) not null default 0,
  views integer not null default 0,
  is_featured boolean not null default false,
  is_free boolean not null default false,
  created_at timestamp not null default now()
);

-- фильм мен жанр байланысы (көп-көпке)
create table movie_genres (
  movie_id integer not null references movies(id) on delete cascade,
  genre_id integer not null references genres(id) on delete cascade,
  primary key (movie_id, genre_id)
);

-- актерлер
create table people (
  id serial primary key,
  name text not null,
  country text not null default '',
  photo text not null default '',
  bio text not null default ''
);

-- фильмдегі рөлдер
create table movie_people (
  movie_id integer not null references movies(id) on delete cascade,
  person_id integer not null references people(id) on delete cascade,
  character text not null default '',
  primary key (movie_id, person_id)
);

-- сериал бөлімдері
create table episodes (
  id serial primary key,
  movie_id integer not null references movies(id) on delete cascade,
  season integer not null default 1,
  num integer not null default 1,
  title text not null,
  duration integer not null default 45
);

-- пікірлер (бір қолданушы бір фильмге бір пікір)
create table reviews (
  id serial primary key,
  movie_id integer not null references movies(id) on delete cascade,
  user_id integer not null references users(id) on delete cascade,
  score integer not null check (score between 1 and 10),
  body text not null,
  created_at timestamp not null default now(),
  unique (movie_id, user_id)
);

-- таңдаулылар (менің тізімім)
create table favorites (
  user_id integer not null references users(id) on delete cascade,
  movie_id integer not null references movies(id) on delete cascade,
  created_at timestamp not null default now(),
  primary key (user_id, movie_id)
);

-- көру тарихы
create table history (
  id serial primary key,
  user_id integer not null references users(id) on delete cascade,
  movie_id integer not null references movies(id) on delete cascade,
  episode_id integer references episodes(id) on delete set null,
  progress integer not null default 0,
  watched_at timestamp not null default now(),
  unique (user_id, movie_id)
);

-- жинақтар (подборкалар)
create table collections (
  id serial primary key,
  title text not null,
  slug text not null unique,
  description text not null default '',
  cover text not null default ''
);

create table collection_movies (
  collection_id integer not null references collections(id) on delete cascade,
  movie_id integer not null references movies(id) on delete cascade,
  primary key (collection_id, movie_id)
);

-- жаңалықтар
create table news (
  id serial primary key,
  title text not null,
  summary text not null default '',
  body text not null default '',
  image text not null default '',
  movie_id integer references movies(id) on delete set null,
  created_at timestamp not null default now()
);

-- қолдау қызметіне хабарламалар
create table messages (
  id serial primary key,
  name text not null,
  topic text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamp not null default now()
);
