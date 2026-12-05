// кірген қолданушының жеке деректері: таңдаулылар, тарих, профиль, тариф
const express = require("express");
const db = require("../db");
const { only_user } = require("../helpers");
const { card_fields } = require("./movies");
const { load_user } = require("./auth");

const router = express.Router();

// менің тізімім
router.get("/api/favorites", only_user, async function (req, res) {
  const result = await db.query(
    "select " + card_fields + ", f.created_at as added_at from favorites f join movies m on m.id = f.movie_id where f.user_id = $1 order by f.created_at desc",
    [req.user.id]
  );
  res.json({ ok: true, items: result.rows, count: result.rows.length });
});

// тізімге қосу
router.post("/api/favorites", only_user, async function (req, res) {
  const movie_id = Number(req.body.movie_id);
  if (!movie_id) return res.status(400).json({ ok: false, errors: ["фильм көрсетілмеген"] });
  await db.query(
    "insert into favorites (user_id, movie_id) values ($1, $2) on conflict do nothing",
    [req.user.id, movie_id]
  );
  res.status(201).json({ ok: true, movie_id: movie_id });
});

// тізімнен алып тастау
router.delete("/api/favorites/:movie_id", only_user, async function (req, res) {
  await db.query("delete from favorites where user_id = $1 and movie_id = $2", [req.user.id, Number(req.params.movie_id)]);
  res.json({ ok: true });
});

// көру тарихы
router.get("/api/history", only_user, async function (req, res) {
  const result = await db.query(
    "select " + card_fields + `, h.progress, h.watched_at, e.season as ep_season, e.num as ep_num
     from history h join movies m on m.id = h.movie_id
     left join episodes e on e.id = h.episode_id
     where h.user_id = $1 order by h.watched_at desc`,
    [req.user.id]
  );
  res.json({ ok: true, items: result.rows, count: result.rows.length });
});

// тарихқа жазу немесе жаңарту (upsert)
router.post("/api/history", only_user, async function (req, res) {
  const movie_id = Number(req.body.movie_id);
  const episode_id = req.body.episode_id ? Number(req.body.episode_id) : null;
  const progress = Math.max(0, Math.min(100, Number(req.body.progress) || 0));
  if (!movie_id) return res.status(400).json({ ok: false, errors: ["фильм көрсетілмеген"] });
  await db.query(
    `insert into history (user_id, movie_id, episode_id, progress) values ($1, $2, $3, $4)
     on conflict (user_id, movie_id) do update set episode_id = $3, progress = $4, watched_at = now()`,
    [req.user.id, movie_id, episode_id, progress]
  );
  res.json({ ok: true });
});

// бір фильмді тарихтан өшіру
router.delete("/api/history/:movie_id", only_user, async function (req, res) {
  await db.query("delete from history where user_id = $1 and movie_id = $2", [req.user.id, Number(req.params.movie_id)]);
  res.json({ ok: true });
});

// бүкіл тарихты тазалау
router.delete("/api/history", only_user, async function (req, res) {
  const result = await db.query("delete from history where user_id = $1", [req.user.id]);
  res.json({ ok: true, deleted: result.rowCount });
});

// профильді өзгерту
router.patch("/api/me", only_user, async function (req, res) {
  const display_name = String(req.body.display_name !== undefined ? req.body.display_name : req.user.display_name).trim();
  const bio = String(req.body.bio !== undefined ? req.body.bio : req.user.bio).trim();
  const color = String(req.body.color || req.user.color);
  const errors = [];
  if (display_name.length < 2) errors.push("атыңыз кемінде 2 таңба болуы керек");
  if (bio.length > 300) errors.push("өзіңіз туралы 300 таңбадан аспауы керек");
  if (!/^#[0-9a-f]{6}$/i.test(color)) errors.push("түс дұрыс емес");
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  await db.query("update users set display_name = $2, bio = $3, color = $4 where id = $1",
    [req.user.id, display_name, bio, color.toLowerCase()]);
  res.json({ ok: true, user: await load_user(req.user.id) });
});

// тарифті ауыстыру
router.patch("/api/me/plan", only_user, async function (req, res) {
  const plan_id = Number(req.body.plan_id);
  const plan = await db.query("select id from plans where id = $1", [plan_id]);
  if (!plan.rows[0]) return res.status(400).json({ ok: false, errors: ["тариф табылмады"] });
  await db.query("update users set plan_id = $2 where id = $1", [req.user.id, plan_id]);
  res.json({ ok: true, user: await load_user(req.user.id) });
});

module.exports = router;
