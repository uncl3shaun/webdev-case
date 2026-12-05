// postgresql қосылымы
const { Pool } = require("pg");
const config = require("./config");

// pool — бірнеше қосылымды бірге ұстайтын объект
const pool = new Pool(config.db);

// сұраныс жіберудің қысқа жолы: db.query("select ...", [параметрлер])
module.exports = pool;
