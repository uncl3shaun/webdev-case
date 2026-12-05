// фильмдер: тізім, бір фильм, ұқсас фильмдер және әкімші crud
const express = require("express");
const db = require("../db");
const { current_user, only_admin, is_empty } = require("../helpers");

const router = express.Router();

// карточкаға керек өрістер (барлық тізімдерде бірдей)
const card_fields = `m.id, m.title, m.original_title, m.kind, m.year, m.duration, m.seasons, m.age,
  m.poster, m.backdrop, m.rating::float as rating, m.views, m.is_free, m.is_featured, m.tagline,
  (select string_agg(g.name, ', ' order by g.name) from movie_genres mg
     join genres g on g.id = mg.genre_id where mg.movie_id = m.id) as genres`;

// сұрыптау түрлері
const sorts = {
  popular: "m.views desc",
  rating: "m.rating desc, m.views desc",
  new: "m.year desc, m.id desc",
  old: "m.year asc, m.id asc",
  title: "m.title asc",
  added: "m.created_at desc, m.id desc"
};

// фильмдер тізімі сүзгілермен: /api/movies?kind=movie&genre=drama&sort=rating&q=...
router.get("/api/movies", async function (req, res) {
  const where = [];
  const params = [];

  // әр сүзгі where тізіміне шарт және params тізіміне мән қосады
  if (req.query.kind) {
    params.push(req.query.kind);
    where.push("m.kind = $" + params.length);
  }
  if (req.query.genre) {
    params.push(req.query.genre);
    where.push("exists (select 1 from movie_genres mg join genres g on g.id = mg.genre_id where mg.movie_id = m.id and g.slug = $" + params.length + ")");
  }
  if (req.query.year_from) {
    params.push(Number(req.query.year_from));
    where.push("m.year >= $" + params.length);
  }
  if (req.query.year_to) {
    params.push(Number(req.query.year_to));
    where.push("m.year <= $" + params.length);
  }
  if (req.query.min_rating) {
    params.push(Number(req.query.min_rating));
    where.push("m.rating >= $" + params.length);
  }
  if (req.query.free === "1") where.push("m.is_free = true");
  if (req.query.featured === "1") where.push("m.is_featured = true");
  if (req.query.q) {
    // қазақша атауы, ағылшынша атауы (апострофсыз да), басқа атаулары және режиссер бойынша
    params.push("%" + req.query.q.trim() + "%");
    const n = "$" + params.length;
    where.push("(m.title ilike " + n + " or m.original_title ilike " + n + " or replace(m.original_title, '''', '') ilike " + n +
      " or m.other_titles ilike " + n + " or m.director ilike " + n + ")");
  }

  const where_sql = where.length ? "where " + where.join(" and ") : "";
  const order_sql = sorts[req.query.sort] || sorts.popular;
  const limit = Math.min(Number(req.query.limit) || 24, 100);
  const offset = Number(req.query.offset) || 0;

  const total = await db.query("select count(*)::int as total from movies m " + where_sql, params);
  const result = await db.query(
    "select " + card_fields + " from movies m " + where_sql +
    " order by " + order_sql + " limit " + limit + " offset " + offset,
    params
  );
  res.json({ ok: true, items: result.rows, count: result.rows.length, total: total.rows[0].total });
});

// кездейсоқ фильм
router.get("/api/movies/random", async function (req, res) {
  const result = await db.query("select id from movies order by random() limit 1");
  res.json({ ok: true, id: result.rows[0] ? result.rows[0].id : null });
});

// бір фильм толық ақпаратымен
router.get("/api/movies/:id", async function (req, res) {
  const id = Number(req.params.id);
  const result = await db.query("select *, rating::float as rating from movies where id = $1", [id]);
  const movie = result.rows[0];
  if (!movie) return res.status(404).json({ ok: false, error: "фильм табылмады" });

  // жанрлар
  const genres = await db.query(
    "select g.id, g.name, g.slug from movie_genres mg join genres g on g.id = mg.genre_id where mg.movie_id = $1 order by g.name",
    [id]
  );
  // актерлер
  const cast = await db.query(
    "select p.id, p.name, p.country, p.photo, mp.character from movie_people mp join people p on p.id = mp.person_id where mp.movie_id = $1 order by p.id",
    [id]
  );
  // сериал бөлімдері
  const episodes = await db.query(
    "select id, season, num, title, duration from episodes where movie_id = $1 order by season, num",
    [id]
  );
  // статистика: пікір саны, орташа баға, таңдаулыға қосқандар
  const stats = await db.query(
    `select (select count(*)::int from reviews where movie_id = $1) as reviews,
            (select round(avg(score), 1)::float from reviews where movie_id = $1) as user_score,
            (select count(*)::int from favorites where movie_id = $1) as favorites`,
    [id]
  );

  // кірген қолданушыға қатысты ақпарат
  const user = await current_user(req);
  let is_favorite = false;
  let progress = null;
  let can_watch = movie.is_free;
  if (user) {
    const fav = await db.query("select 1 from favorites where user_id = $1 and movie_id = $2", [user.id, id]);
    is_favorite = fav.rows.length > 0;
    const hist = await db.query("select progress, episode_id from history where user_id = $1 and movie_id = $2", [user.id, id]);
    progress = hist.rows[0] || null;
    const plan = await db.query("select price from plans where id = $1", [user.plan_id]);
    if (plan.rows[0] && plan.rows[0].price > 0) can_watch = true;
  }

  movie.genres = genres.rows;
  movie.cast = cast.rows;
  movie.episodes = episodes.rows;
  movie.stats = stats.rows[0];
  movie.is_favorite = is_favorite;
  movie.progress = progress;
  movie.can_watch = can_watch;
  movie.logged_in = !!user;
  res.json({ ok: true, item: movie });
});

// ұқсас фильмдер: ортақ жанрлары көп фильмдер
router.get("/api/movies/:id/similar", async function (req, res) {
  const id = Number(req.params.id);
  const result = await db.query(
    "select " + card_fields + `, count(*) as common
     from movies m
     join movie_genres mg on mg.movie_id = m.id
     where m.id <> $1 and mg.genre_id in (select genre_id from movie_genres where movie_id = $1)
     group by m.id
     order by common desc, m.rating desc
     limit 12`,
    [id]
  );
  res.json({ ok: true, items: result.rows });
});

// қаралым санын бірге арттыру
router.post("/api/movies/:id/view", async function (req, res) {
  await db.query("update movies set views = views + 1 where id = $1", [Number(req.params.id)]);
  res.json({ ok: true });
});

// фильм формасын тексеру (қосу және өзгерту үшін ортақ)
function check_movie(body) {
  const errors = [];
  const year = Number(body.year);
  const rating = Number(body.rating || 0);
  if (is_empty(body.title)) errors.push("атауы міндетті");
  if (["movie", "series", "cartoon"].indexOf(body.kind) === -1) errors.push("түрі дұрыс емес");
  if (!year || year < 1900 || year > 2030) errors.push("жылы 1900 мен 2030 арасында болуы керек");
  if (rating < 0 || rating > 10) errors.push("рейтинг 0 мен 10 арасында болуы керек");
  if (String(body.description || "").trim().length < 10) errors.push("сипаттама кемінде 10 таңба болуы керек");
  if (body.kind === "series" && !(Number(body.seasons) > 0)) errors.push("сериалда кемінде 1 маусым болуы керек");
  return errors;
}

// фильм жанрларын қайта жазу
async function save_genres(movie_id, slugs) {
  await db.query("delete from movie_genres where movie_id = $1", [movie_id]);
  for (let i = 0; i < (slugs || []).length; i++) {
    await db.query(
      "insert into movie_genres (movie_id, genre_id) select $1, id from genres where slug = $2",
      [movie_id, slugs[i]]
    );
  }
}

// әкімші: жаңа фильм қосу
router.post("/api/movies", only_admin, async function (req, res) {
  const b = req.body;
  const errors = check_movie(b);
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  const result = await db.query(
    `insert into movies (title, original_title, kind, year, duration, seasons, age, country, director,
       tagline, description, poster, backdrop, trailer, rating, is_featured, is_free)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17) returning id`,
    [b.title.trim(), b.original_title || "", b.kind, Number(b.year), Number(b.duration) || 0,
     Number(b.seasons) || 0, b.age || "12+", b.country || "", b.director || "", b.tagline || "",
     b.description.trim(), b.poster || "", b.backdrop || "", b.trailer || "", Number(b.rating) || 0,
     !!b.is_featured, !!b.is_free]
  );
  const id = result.rows[0].id;

  // сурет берілмесе дайын суреттердің бірін аламыз
  const n = ((id - 1) % 48) + 1;
  await db.query("update movies set poster = '/img/posters/p' || $2 || '.jpg' where id = $1 and poster = ''", [id, n]);
  await db.query("update movies set backdrop = '/img/backdrops/b' || $2 || '.jpg' where id = $1 and backdrop = ''", [id, n]);

  // сериал болса бөлімдерді автоматты жасаймыз
  if (b.kind === "series") {
    await db.query(
      `insert into episodes (movie_id, season, num, title, duration)
       select $1, s, e, e || '-бөлім', $2 from generate_series(1, $3::int) s, generate_series(1, 8) e`,
      [id, Number(b.duration) || 45, Number(b.seasons)]
    );
  }
  await save_genres(id, b.genres);
  res.status(201).json({ ok: true, id: id });
});

// әкімші: фильмді өзгерту
router.patch("/api/movies/:id", only_admin, async function (req, res) {
  const id = Number(req.params.id);
  const old = await db.query("select * from movies where id = $1", [id]);
  if (!old.rows[0]) return res.status(404).json({ ok: false, error: "фильм табылмады" });

  // жіберілмеген өрістер ескі мәнінде қалады
  const b = Object.assign({}, old.rows[0], req.body);
  const errors = check_movie(b);
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  await db.query(
    `update movies set title=$2, original_title=$3, kind=$4, year=$5, duration=$6, seasons=$7, age=$8,
       country=$9, director=$10, tagline=$11, description=$12, poster=$13, backdrop=$14, trailer=$15,
       rating=$16, is_featured=$17, is_free=$18
     where id = $1`,
    [id, b.title.trim(), b.original_title, b.kind, Number(b.year), Number(b.duration) || 0,
     Number(b.seasons) || 0, b.age, b.country, b.director, b.tagline, b.description.trim(),
     b.poster, b.backdrop, b.trailer, Number(b.rating) || 0, !!b.is_featured, !!b.is_free]
  );
  if (req.body.genres) await save_genres(id, req.body.genres);
  res.json({ ok: true, id: id });
});

// әкімші: фильмді жою
router.delete("/api/movies/:id", only_admin, async function (req, res) {
  const result = await db.query("delete from movies where id = $1", [Number(req.params.id)]);
  if (!result.rowCount) return res.status(404).json({ ok: false, error: "фильм табылмады" });
  res.json({ ok: true, deleted: Number(req.params.id) });
});

module.exports = router;
module.exports.card_fields = card_fields;
