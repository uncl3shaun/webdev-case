// kinox сервері: express + postgresql
const express = require("express");
const path = require("path");
const config = require("./config");

const app = express();

// json денесін оқу
app.use(express.json());

// public қалтасындағы беттер: /movies сілтемесі movies.html файлын ашады
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

// api маршруттары
app.use(require("./routes/auth"));
app.use(require("./routes/movies"));
app.use(require("./routes/catalog"));
app.use(require("./routes/reviews"));
app.use(require("./routes/me"));
app.use(require("./routes/users"));
app.use(require("./routes/messages"));

// табылмаған api сұранысы
app.use("/api", function (req, res) {
  res.status(404).json({ ok: false, error: "мұндай api жоқ" });
});

// табылмаған бет — 404.html
app.use(function (req, res) {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// серверде қате болса
app.use(function (err, req, res, next) {
  console.error(err.message);
  res.status(500).json({ ok: false, error: "сервер қатесі: " + err.message });
});

app.listen(config.port, function () {
  console.log("kinox іске қосылды: http://localhost:" + config.port);
});
