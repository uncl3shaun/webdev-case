// каталог: жанрлар, актерлер, жинақтар, тарифтер, жаңалықтар, іздеу, статистика
const express = require("express");
const db = require("../db");
const { only_admin, is_empty } = require("../helpers");
const { card_fields } = require("./movies");

const router = express.Router();

// барлық жанрлар фильм санымен
router.get("/api/genres", async function (req, res) {
  const result = await db.query(
    `select g.id, g.name, g.slug, g.description, count(mg.movie_id)::int as movies,
       (select m.backdrop from movie_genres x join movies m on m.id = x.movie_id
        where x.genre_id = g.id order by m.views desc limit 1) as cover
     from genres g left join movie_genres mg on mg.genre_id = g.id
     group by g.id order by movies desc, g.name`
  );
  res.json({ ok: true, items: result.rows });
});

// бір жанр
router.get("/api/genres/:slug", async function (req, res) {
  const result = await db.query("select * from genres where slug = $1", [req.params.slug]);
  if (!result.rows[0]) return res.status(404).json({ ok: false, error: "жанр табылмады" });
  res.json({ ok: true, item: result.rows[0] });
});

// әкімші: жанр қосу
router.post("/api/genres", only_admin, async function (req, res) {
  const name = String(req.body.name || "").trim();
  const slug = String(req.body.slug || "").trim().toLowerCase();
  const errors = [];
  if (name.length < 2) errors.push("атауы кемінде 2 таңба");
  if (!/^[a-z0-9-]+$/.test(slug)) errors.push("slug тек латын әріптері, сандар және - болады");
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });
  const exists = await db.query("select id from genres where slug = $1", [slug]);
  if (exists.rows.length) return res.status(400).json({ ok: false, errors: ["мұндай slug бар"] });
  const result = await db.query(
    "insert into genres (name, slug, description) values ($1, $2, $3) returning id",
    [name, slug, req.body.description || ""]
  );
  res.status(201).json({ ok: true, id: result.rows[0].id });
});

// әкімші: жанрды өзгерту
router.patch("/api/genres/:id", only_admin, async function (req, res) {
  const name = String(req.body.name || "").trim();
  if (name.length < 2) return res.status(400).json({ ok: false, errors: ["атауы кемінде 2 таңба"] });
  await db.query("update genres set name = $2, description = $3 where id = $1",
    [Number(req.params.id), name, req.body.description || ""]);
  res.json({ ok: true });
});

// әкімші: жанрды жою
router.delete("/api/genres/:id", only_admin, async function (req, res) {
  await db.query("delete from genres where id = $1", [Number(req.params.id)]);
  res.json({ ok: true });
});

// актерлер тізімі
router.get("/api/people", async function (req, res) {
  const params = [];
  let where = "";
  if (req.query.q) {
    params.push("%" + req.query.q.trim() + "%");
    where = "where p.name ilike $1";
  }
  const result = await db.query(
    `select p.id, p.name, p.country, p.photo, count(mp.movie_id)::int as movies,
       (select string_agg(m.title, ', ') from movie_people x join movies m on m.id = x.movie_id where x.person_id = p.id) as known_for
     from people p left join movie_people mp on mp.person_id = p.id ` + where +
    " group by p.id order by movies desc, p.name",
    params
  );
  res.json({ ok: true, items: result.rows });
});

// бір актер және оның фильмдері
router.get("/api/people/:id", async function (req, res) {
  const id = Number(req.params.id);
  const person = await db.query("select * from people where id = $1", [id]);
  if (!person.rows[0]) return res.status(404).json({ ok: false, error: "актер табылмады" });
  const movies = await db.query(
    "select " + card_fields + ", mp.character from movie_people mp join movies m on m.id = mp.movie_id where mp.person_id = $1 order by m.year desc",
    [id]
  );
  const item = person.rows[0];
  item.movies = movies.rows;
  res.json({ ok: true, item: item });
});

// жинақтар тізімі
router.get("/api/collections", async function (req, res) {
  const result = await db.query(
    `select c.*, count(cm.movie_id)::int as movies,
       (select array_agg(m.poster order by m.rating desc) from collection_movies x
        join movies m on m.id = x.movie_id where x.collection_id = c.id) as posters
     from collections c left join collection_movies cm on cm.collection_id = c.id
     group by c.id order by c.id`
  );
  res.json({ ok: true, items: result.rows });
});

// бір жинақ және оның фильмдері
router.get("/api/collections/:slug", async function (req, res) {
  const result = await db.query("select * from collections where slug = $1", [req.params.slug]);
  const item = result.rows[0];
  if (!item) return res.status(404).json({ ok: false, error: "жинақ табылмады" });
  const movies = await db.query(
    "select " + card_fields + " from collection_movies cm join movies m on m.id = cm.movie_id where cm.collection_id = $1 order by m.year",
    [item.id]
  );
  item.movies = movies.rows;
  res.json({ ok: true, item: item });
});

// тарифтер
router.get("/api/plans", async function (req, res) {
  const result = await db.query(
    "select p.*, (select count(*)::int from users u where u.plan_id = p.id) as users from plans p order by price"
  );
  res.json({ ok: true, items: result.rows });
});

// жаңалықтар
router.get("/api/news", async function (req, res) {
  const limit = Math.min(Number(req.query.limit) || 20, 50);
  const result = await db.query(
    "select id, title, summary, image, movie_id, created_at from news order by created_at desc limit $1",
    [limit]
  );
  res.json({ ok: true, items: result.rows });
});

// бір жаңалық
router.get("/api/news/:id", async function (req, res) {
  const result = await db.query(
    "select n.*, m.title as movie_title from news n left join movies m on m.id = n.movie_id where n.id = $1",
    [Number(req.params.id)]
  );
  if (!result.rows[0]) return res.status(404).json({ ok: false, error: "жаңалық табылмады" });
  res.json({ ok: true, item: result.rows[0] });
});

// әкімші: жаңалық қосу
router.post("/api/news", only_admin, async function (req, res) {
  const errors = [];
  if (is_empty(req.body.title)) errors.push("тақырыбы міндетті");
  if (String(req.body.body || "").trim().length < 20) errors.push("мәтін кемінде 20 таңба");
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });
  const result = await db.query(
    "insert into news (title, summary, body, image) values ($1, $2, $3, $4) returning id",
    [req.body.title.trim(), req.body.summary || "", req.body.body.trim(), req.body.image || "/img/backdrops/b12.jpg"]
  );
  res.status(201).json({ ok: true, id: result.rows[0].id });
});

// әкімші: жаңалықты жою
router.delete("/api/news/:id", only_admin, async function (req, res) {
  await db.query("delete from news where id = $1", [Number(req.params.id)]);
  res.json({ ok: true });
});

// жалпы іздеу: фильмдер, актерлер, жинақтар
router.get("/api/search", async function (req, res) {
  const q = String(req.query.q || "").trim();
  if (q.length < 2) return res.json({ ok: true, movies: [], people: [], collections: [] });
  const like = "%" + q + "%";
  const movies = await db.query(
    "select " + card_fields + ` from movies m
     where m.title ilike $1 or m.original_title ilike $1 or replace(m.original_title, '''', '') ilike $1
       or m.other_titles ilike $1 or m.director ilike $1
       or exists (select 1 from movie_people mp join people p on p.id = mp.person_id where mp.movie_id = m.id and p.name ilike $1)
     order by m.views desc limit 24`,
    [like]
  );
  const people = await db.query("select id, name, country, photo from people where name ilike $1 order by name limit 12", [like]);
  const collections = await db.query("select id, title, slug, cover from collections where title ilike $1 limit 6", [like]);
  res.json({ ok: true, movies: movies.rows, people: people.rows, collections: collections.rows });
});

// әкімші панелі үшін статистика
router.get("/api/stats", async function (req, res) {
  const counts = await db.query(
    `select (select count(*)::int from movies where kind = 'movie') as movies,
            (select count(*)::int from movies where kind = 'series') as series,
            (select count(*)::int from movies where kind = 'cartoon') as cartoons,
            (select count(*)::int from episodes) as episodes,
            (select count(*)::int from users) as users,
            (select count(*)::int from reviews) as reviews,
            (select count(*)::int from favorites) as favorites,
            (select count(*)::int from messages where status <> 'done') as open_messages,
            (select coalesce(sum(views), 0)::int from movies) as views,
            (select coalesce(sum(p.price), 0)::int from users u join plans p on p.id = u.plan_id) as income`
  );
  const top = await db.query("select id, title, views, rating::float as rating, poster from movies order by views desc limit 5");
  const by_genre = await db.query(
    `select g.name, count(*)::int as total from movie_genres mg join genres g on g.id = mg.genre_id
     group by g.name order by total desc limit 8`
  );
  const latest = await db.query("select id, username, display_name, color, created_at from users order by created_at desc, id desc limit 5");
  res.json({ ok: true, counts: counts.rows[0], top: top.rows, by_genre: by_genre.rows, latest: latest.rows });
});

module.exports = router;
