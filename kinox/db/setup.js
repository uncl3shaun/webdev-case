// дерекқорды құру және бастапқы деректерді жүктеу: npm run db
const fs = require("fs");
const path = require("path");
const { Client } = require("pg");
const config = require("../config");

async function main() {
  // 1. postgres жүйелік базасына қосылып, kinox базасы бар-жоғын тексереміз
  const admin = new Client({ ...config.db, database: "postgres" });
  await admin.connect();
  const found = await admin.query("select 1 from pg_database where datname = $1", [config.db.database]);
  if (found.rows.length === 0) {
    await admin.query("create database " + config.db.database);
    console.log("база құрылды:", config.db.database);
  }
  await admin.end();

  // 2. kinox базасына қосылып, кестелер мен деректерді жүктейміз
  const client = new Client(config.db);
  await client.connect();
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  const seed = fs.readFileSync(path.join(__dirname, "seed.sql"), "utf8");
  await client.query("set client_min_messages to warning");
  await client.query(schema);
  console.log("кестелер құрылды");
  await client.query(seed);
  console.log("бастапқы деректер жүктелді");
  await client.end();
}

main().catch(function (err) {
  console.error("қате:", err.message);
  process.exit(1);
});
