// бірнеше маршрутқа ортақ көмекші функциялар
const db = require("./db");

// браузер x-user-id тақырыбында қолданушы id жібереді
async function current_user(req) {
  const id = Number(req.headers["x-user-id"]);
  if (!id) return null;
  const result = await db.query("select * from users where id = $1", [id]);
  return result.rows[0] || null;
}

// тек кірген қолданушыға рұқсат
async function only_user(req, res, next) {
  const user = await current_user(req);
  if (!user) return res.status(401).json({ ok: false, error: "алдымен жүйеге кіріңіз" });
  req.user = user;
  next();
}

// тек әкімшіге рұқсат
async function only_admin(req, res, next) {
  const user = await current_user(req);
  if (!user || user.role !== "admin") {
    return res.status(403).json({ ok: false, error: "бұл әрекет тек әкімшіге рұқсат етілген" });
  }
  req.user = user;
  next();
}

// бос жолды тексеру
function is_empty(value) {
  return String(value || "").trim() === "";
}

module.exports = { current_user, only_user, only_admin, is_empty };
