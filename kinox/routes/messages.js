// қолдау қызметі: хабарламалар (create, read, update, delete)
const express = require("express");
const db = require("../db");
const { only_admin } = require("../helpers");

const router = express.Router();
const topics = ["question", "bug", "idea", "payment", "other"];
const statuses = ["new", "in_progress", "done"];

// хабарлама жіберу (кез келген адам)
router.post("/api/messages", async function (req, res) {
  const name = String(req.body.name || "").trim();
  const topic = String(req.body.topic || "").trim();
  const message = String(req.body.message || "").trim();
  const errors = [];
  if (name.length < 2) errors.push("аты: кемінде 2 таңба");
  if (topics.indexOf(topic) === -1) errors.push("тақырып: тізімнен таңдаңыз");
  if (message.length < 10) errors.push("хабарлама: кемінде 10 таңба");
  if (message.length > 1000) errors.push("хабарлама: 1000 таңбадан аспауы керек");
  if (errors.length) return res.status(400).json({ ok: false, errors: errors });

  const result = await db.query(
    "insert into messages (name, topic, message) values ($1, $2, $3) returning id",
    [name, topic, message]
  );
  res.status(201).json({ ok: true, id: result.rows[0].id });
});

// әкімші: барлық хабарламалар
router.get("/api/messages", only_admin, async function (req, res) {
  const params = [];
  let where = "";
  if (req.query.status) {
    params.push(req.query.status);
    where = "where status = $1";
  }
  const result = await db.query("select * from messages " + where + " order by created_at desc", params);
  res.json({ ok: true, items: result.rows, count: result.rows.length });
});

// әкімші: мәртебені өзгерту
router.patch("/api/messages/:id", only_admin, async function (req, res) {
  const status = String(req.body.status || "");
  if (statuses.indexOf(status) === -1) {
    return res.status(400).json({ ok: false, errors: ["мәртебе: new, in_progress немесе done"] });
  }
  const result = await db.query("update messages set status = $2 where id = $1", [Number(req.params.id), status]);
  if (!result.rowCount) return res.status(404).json({ ok: false, error: "хабарлама табылмады" });
  res.json({ ok: true, status: status });
});

// әкімші: жою
router.delete("/api/messages/:id", only_admin, async function (req, res) {
  const result = await db.query("delete from messages where id = $1", [Number(req.params.id)]);
  if (!result.rowCount) return res.status(404).json({ ok: false, error: "хабарлама табылмады" });
  res.json({ ok: true, deleted: Number(req.params.id) });
});

module.exports = router;
