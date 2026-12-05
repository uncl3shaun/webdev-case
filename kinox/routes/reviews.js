// пікірлер: оқу, жазу, өзгерту, жою
const express = require("express");
const db = require("../db");
const { only_user } = require("../helpers");

const router = express.Router();

// пікірлер тізімі: /api/reviews?movie_id=1 немесе ?user_id=2
router.get("/api/reviews", async function (req, res) {
  const where = [];
  const params = [];
  if (req.query.movie_id) {
    params.push(Number(req.query.movie_id));
    where.push("r.movie_id = $" + params.length);
  }
  if (req.query.user_id) {
    params.push(Number(req.query.user_id));
    where.push("r.user_id = $" + params.length);
  }
  if (req.query.min_score) {
    params.push(Number(req.query.min_score));
    where.push("r.score >= $" + params.length);
  }
  const where_sql = where.length ? "where " + where.join(" and ") : "";
  const order_sql = req.query.sort === "score" ? "r.score desc, r.created_at desc" : "r.created_at desc";
  const limit = Math.min(Number(req.query.limit) || 50, 200);

  const result = await db.query(
    `select r.id, r.movie_id, r.user_id, r.score, r.body, r.created_at,
            u.username, u.display_name, u.color,
            m.title as movie_title, m.poster as movie_poster, m.year as movie_year
     from reviews r
     join users u on u.id = r.user_id
     join movies m on m.id = r.movie_id ` + where_sql +
    " order by " + order_sql + " limit " + limit,
    params
  );
  res.json({ ok: true, items: result.rows, count: result.rows.length });
});

// пікір мәтінін тексеру
function check_review(score, body) {
  const errors = [];
  if (!(score >= 1 && score <= 10)) errors.push("баға 1 мен 10 арасында болуы керек");
  if (body.length < 10) errors.push("пікір кемінде 10 таңба болуы керек");
  if (body.length > 2000) errors.push("пікір 2000 таңбадан аспауы керек");
  return errors;
}

// жаңа пікір жазу
router.post("/api/reviews", only_user, async function (req, res) {
  const movie_id = Number(req.body.movie_id);
  const score = Number(req.body.score);
  const body = String(req.body.body || "").trim();
  const errors = check_review(score, body);
  if (!movie_id) errors.push("фильм көрсетілмеген");

  // бір фильмге бір пікір ғана
  const exists = await db.query("select id from reviews where movie_id = $1 and user_id = $2", [movie_id, req.user.id]);
  if (exists.rows.length) errors.push("сіз бұл фильмге пікір жазып қойғансыз, оны өзгертуге болады");
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  const result = await db.query(
    "insert into reviews (movie_id, user_id, score, body) values ($1, $2, $3, $4) returning id",
    [movie_id, req.user.id, score, body]
  );
  res.status(201).json({ ok: true, id: result.rows[0].id });
});

// пікірді өзгерту (иесі немесе әкімші)
router.patch("/api/reviews/:id", only_user, async function (req, res) {
  const id = Number(req.params.id);
  const old = await db.query("select * from reviews where id = $1", [id]);
  const row = old.rows[0];
  if (!row) return res.status(404).json({ ok: false, error: "пікір табылмады" });
  if (row.user_id !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ ok: false, error: "бұл сіздің пікіріңіз емес" });
  }
  const score = req.body.score !== undefined ? Number(req.body.score) : row.score;
  const body = req.body.body !== undefined ? String(req.body.body).trim() : row.body;
  const errors = check_review(score, body);
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  await db.query("update reviews set score = $2, body = $3 where id = $1", [id, score, body]);
  res.json({ ok: true, id: id, score: score, body: body });
});

// пікірді жою (иесі немесе әкімші)
router.delete("/api/reviews/:id", only_user, async function (req, res) {
  const id = Number(req.params.id);
  const old = await db.query("select user_id from reviews where id = $1", [id]);
  if (!old.rows[0]) return res.status(404).json({ ok: false, error: "пікір табылмады" });
  if (old.rows[0].user_id !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ ok: false, error: "бұл сіздің пікіріңіз емес" });
  }
  await db.query("delete from reviews where id = $1", [id]);
  res.json({ ok: true, deleted: id });
});

module.exports = router;
