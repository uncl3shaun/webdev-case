// қолданушылар: қауымдастық, жария профиль, әкімші басқаруы
const express = require("express");
const db = require("../db");
const { only_admin } = require("../helpers");
const { card_fields } = require("./movies");

const router = express.Router();

// барлық қолданушылар белсенділігімен
router.get("/api/users", async function (req, res) {
  const result = await db.query(
    `select u.id, u.username, u.display_name, u.role, u.bio, u.color, u.created_at, p.name as plan_name,
       (select count(*)::int from reviews r where r.user_id = u.id) as reviews,
       (select count(*)::int from favorites f where f.user_id = u.id) as favorites,
       (select count(*)::int from history h where h.user_id = u.id) as watched
     from users u left join plans p on p.id = u.plan_id
     order by reviews desc, u.id`
  );
  res.json({ ok: true, items: result.rows });
});

// бір қолданушының жария профилі
router.get("/api/users/:username", async function (req, res) {
  const result = await db.query(
    `select u.id, u.username, u.display_name, u.role, u.bio, u.color, u.created_at, p.name as plan_name
     from users u left join plans p on p.id = u.plan_id where u.username = $1`,
    [req.params.username]
  );
  const user = result.rows[0];
  if (!user) return res.status(404).json({ ok: false, error: "қолданушы табылмады" });

  const favorites = await db.query(
    "select " + card_fields + " from favorites f join movies m on m.id = f.movie_id where f.user_id = $1 order by f.created_at desc",
    [user.id]
  );
  const stats = await db.query(
    `select (select count(*)::int from reviews where user_id = $1) as reviews,
            (select round(avg(score), 1)::float from reviews where user_id = $1) as avg_score,
            (select count(*)::int from favorites where user_id = $1) as favorites,
            (select count(*)::int from history where user_id = $1) as watched,
            (select coalesce(sum(m.duration * m.progress_part), 0)::int from (
               select mm.duration, h.progress / 100.0 as progress_part from history h join movies mm on mm.id = h.movie_id where h.user_id = $1
             ) m) as minutes`,
    [user.id]
  );
  user.favorites = favorites.rows;
  user.stats = stats.rows[0];
  res.json({ ok: true, item: user });
});

// әкімші: рөлді өзгерту
router.patch("/api/users/:id", only_admin, async function (req, res) {
  const role = req.body.role;
  if (["user", "admin"].indexOf(role) === -1) {
    return res.status(400).json({ ok: false, errors: ["рөл user немесе admin болуы керек"] });
  }
  await db.query("update users set role = $2 where id = $1", [Number(req.params.id), role]);
  res.json({ ok: true });
});

// әкімші: қолданушыны жою
router.delete("/api/users/:id", only_admin, async function (req, res) {
  const id = Number(req.params.id);
  if (id === req.user.id) return res.status(400).json({ ok: false, errors: ["өзіңізді жоя алмайсыз"] });
  await db.query("delete from users where id = $1", [id]);
  res.json({ ok: true, deleted: id });
});

module.exports = router;
