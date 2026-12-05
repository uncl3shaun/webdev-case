// кіру және тіркелу (құпиясөзсіз, тек логин)
const express = require("express");
const db = require("../db");
const { current_user, is_empty } = require("../helpers");

const router = express.Router();

// қолданушыны тарифімен бірге алу
async function load_user(id) {
  const result = await db.query(
    `select u.id, u.username, u.display_name, u.role, u.bio, u.color, u.plan_id, u.created_at,
            p.name as plan_name, p.price as plan_price
     from users u left join plans p on p.id = u.plan_id
     where u.id = $1`,
    [id]
  );
  return result.rows[0];
}

// кіру: тек логин жеткілікті
router.post("/api/login", async function (req, res) {
  const username = String(req.body.username || "").trim().toLowerCase();
  if (is_empty(username)) {
    return res.status(400).json({ ok: false, errors: ["логинді енгізіңіз"] });
  }
  const result = await db.query("select id from users where username = $1", [username]);
  if (result.rows.length === 0) {
    return res.status(404).json({ ok: false, errors: ["мұндай логин табылмады, алдымен тіркеліңіз"] });
  }
  const user = await load_user(result.rows[0].id);
  res.json({ ok: true, user: user });
});

// тіркелу
router.post("/api/signup", async function (req, res) {
  const username = String(req.body.username || "").trim().toLowerCase();
  const display_name = String(req.body.display_name || "").trim();
  const errors = [];

  // серверлік валидация
  if (username.length < 3) errors.push("логин кемінде 3 таңба болуы керек");
  if (username.length > 20) errors.push("логин 20 таңбадан аспауы керек");
  if (!/^[a-z0-9_]+$/.test(username)) errors.push("логинде тек латын әріптері, сандар және _ болады");
  if (display_name.length < 2) errors.push("атыңыз кемінде 2 таңба болуы керек");

  if (errors.length === 0) {
    const exists = await db.query("select id from users where username = $1", [username]);
    if (exists.rows.length > 0) errors.push("бұл логин бос емес, басқасын таңдаңыз");
  }
  if (errors.length) {
    return res.status(400).json({ ok: false, errors: errors });
  }

  // жаңа қолданушыға тегін тариф беріледі
  const colors = ["#b23a44", "#7d97b0", "#c08a3e", "#6aa287", "#b0577d", "#8a76c4", "#4f9bb0", "#d0663f"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const result = await db.query(
    "insert into users (username, display_name, color, plan_id) values ($1, $2, $3, 1) returning id",
    [username, display_name, color]
  );
  const user = await load_user(result.rows[0].id);
  res.status(201).json({ ok: true, user: user });
});

// қазіргі қолданушы туралы ақпарат
router.get("/api/me", async function (req, res) {
  const user = await current_user(req);
  if (!user) return res.json({ ok: true, user: null });
  res.json({ ok: true, user: await load_user(user.id) });
});

// қолданушыны жылдам ауыстыру тізімі (демо үшін ыңғайлы)
router.get("/api/quick-users", async function (req, res) {
  const result = await db.query(
    "select id, username, display_name, color, role from users order by role, id"
  );
  res.json({ ok: true, items: result.rows });
});

module.exports = router;
module.exports.load_user = load_user;
