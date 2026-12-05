// әкімші: фильм қосу және өзгерту формасы

var edit_id = Number(param("id")) || null;

// өріс мәнін алу/қою үшін қысқа функциялар
function val(id) { return document.getElementById(id).value; }
function set_val(id, value) { document.getElementById(id).value = value === null || value === undefined ? "" : value; }

function update_preview() {
  var src = val("f-poster") || "/img/posters/p1.jpg";
  document.getElementById("f-poster-preview").src = src;
}

function load_genres(selected) {
  return api("/api/genres").then(function (data) {
    var box = document.getElementById("f-genres");
    box.textContent = "";
    data.items.forEach(function (g) {
      var label = el("label", "check");
      var input = el("input");
      input.type = "checkbox";
      input.value = g.slug;
      input.checked = selected.indexOf(g.slug) !== -1;
      label.appendChild(input);
      label.appendChild(document.createTextNode(" " + g.name));
      box.appendChild(label);
    });
  });
}

function fill(m) {
  document.getElementById("f-heading").textContent = "Өзгерту: " + m.title;
  set_val("f-title", m.title);
  set_val("f-original", m.original_title);
  set_val("f-kind", m.kind);
  set_val("f-year", m.year);
  set_val("f-duration", m.duration);
  set_val("f-seasons", m.seasons);
  set_val("f-age", m.age);
  set_val("f-rating", m.rating);
  set_val("f-country", m.country);
  set_val("f-director", m.director);
  set_val("f-tagline", m.tagline);
  set_val("f-description", m.description);
  set_val("f-trailer", m.trailer);
  set_val("f-poster", m.poster);
  set_val("f-backdrop", m.backdrop);
  document.getElementById("f-featured").checked = m.is_featured;
  document.getElementById("f-free").checked = m.is_free;
  update_preview();
}

// формадан объект жинау
function collect() {
  var genres = [];
  document.querySelectorAll("#f-genres input:checked").forEach(function (x) { genres.push(x.value); });
  return {
    title: val("f-title").trim(),
    original_title: val("f-original").trim(),
    kind: val("f-kind"),
    year: Number(val("f-year")),
    duration: Number(val("f-duration")) || 0,
    seasons: Number(val("f-seasons")) || 0,
    age: val("f-age"),
    rating: Number(val("f-rating")) || 0,
    country: val("f-country").trim(),
    director: val("f-director").trim(),
    tagline: val("f-tagline").trim(),
    description: val("f-description").trim(),
    trailer: val("f-trailer").trim(),
    poster: val("f-poster").trim(),
    backdrop: val("f-backdrop").trim(),
    is_featured: document.getElementById("f-featured").checked,
    is_free: document.getElementById("f-free").checked,
    genres: genres
  };
}

// клиенттік тексеру
function check(m) {
  var errors = [];
  if (is_empty(m.title)) errors.push("атауы міндетті");
  if (!m.year || m.year < 1900 || m.year > 2030) errors.push("жылы 1900–2030 аралығында");
  if (m.rating < 0 || m.rating > 10) errors.push("рейтинг 0–10 аралығында");
  if (m.description.length < 10) errors.push("сипаттама кемінде 10 таңба");
  if (m.kind === "series" && m.seasons < 1) errors.push("сериалда кемінде 1 маусым");
  if (!m.genres.length) errors.push("кемінде бір жанр таңдаңыз");
  return errors;
}

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;

  if (edit_id) {
    api("/api/movies/" + edit_id).then(function (data) {
      if (!data.ok) { toast("Фильм табылмады", "error"); return; }
      fill(data.item);
      load_genres(data.item.genres.map(function (g) { return g.slug; }));
    });
  } else {
    set_val("f-year", new Date().getFullYear());
    load_genres([]);
  }

  document.getElementById("f-poster").addEventListener("input", update_preview);
  document.getElementById("f-random-art").addEventListener("click", function () {
    var n = Math.floor(Math.random() * 48) + 1;
    set_val("f-poster", "/img/posters/p" + n + ".jpg");
    set_val("f-backdrop", "/img/backdrops/b" + n + ".jpg");
    update_preview();
  });

  document.getElementById("movie-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var box = document.getElementById("f-errors");
    var m = collect();
    var errors = check(m);
    if (errors.length) return show_errors(box, errors);
    hide_box(box);
    var req = edit_id
      ? api("/api/movies/" + edit_id, { method: "PATCH", body: m })
      : api("/api/movies", { method: "POST", body: m });
    req.then(function (data) {
      if (!data.ok) return show_errors(box, data.errors || [data.error]);
      toast(edit_id ? "Өзгерістер сақталды" : "Фильм қосылды");
      setTimeout(function () { location.href = "/title?id=" + data.id; }, 600);
    });
  });
});
