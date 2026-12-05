// фильм беті: толық ақпарат, бөлімдер, актерлер, пікірлер, ұқсас фильмдер

var movie_id = Number(param("id"));
var movie = null;
var my_review = null;

function load_movie() {
  api("/api/movies/" + movie_id).then(function (data) {
    if (!data.ok) {
      document.getElementById("main").textContent = "";
      var wrap = el("div", "wrap");
      wrap.style.paddingTop = "10rem";
      wrap.appendChild(empty_state("Фильм табылмады", "Мүмкін, ол каталогтан алынып тасталған.", "Каталогқа оралу", "/movies"));
      document.getElementById("main").appendChild(wrap);
      return;
    }
    movie = data.item;
    render_head();
    render_info();
    render_episodes();
    render_cast();
  });
}

// жоғарғы бөлік: фон, постер, атау, бағалар, батырмалар
function render_head() {
  var m = movie;
  document.title = m.title + " (" + m.year + ") — KINOX";
  document.getElementById("t-backdrop").src = m.backdrop;
  document.getElementById("t-poster").src = m.poster;
  document.getElementById("t-poster").alt = m.title;

  var crumbs = document.getElementById("t-crumbs");
  var home = el("a", "", "Басты");
  home.href = "/";
  var section = el("a", "", { movie: "Фильмдер", series: "Сериалдар", cartoon: "Мультфильмдер" }[m.kind]);
  section.href = "/" + { movie: "movies", series: "series", cartoon: "cartoons" }[m.kind];
  crumbs.appendChild(home);
  crumbs.appendChild(el("span")).appendChild(section);
  crumbs.appendChild(el("span", "", m.title));

  var meta = document.getElementById("t-meta");
  meta.appendChild(el("span", "rated", m.age));
  var parts = [kind_names[m.kind], m.genres.map(function (g) { return g.name; }).join(", "), format_duration(m), m.year];
  parts.forEach(function (p) {
    meta.appendChild(el("span", "dot"));
    meta.appendChild(document.createTextNode(p));
  });
  if (m.is_free) {
    meta.appendChild(el("span", "dot"));
    meta.appendChild(el("span", "tag tag-moon", "Тегін"));
  }

  document.getElementById("t-title").textContent = m.title;
  document.getElementById("t-original").textContent = m.original_title;

  // бағалар
  var scores = document.getElementById("t-scores");
  scores.textContent = "";
  [
    [m.rating.toFixed(1), "KINOX рейтингі", "gold", "/10"],
    [m.stats.user_score ? m.stats.user_score.toFixed(1) : "—", "көрермен бағасы", "", m.stats.user_score ? "/10" : ""],
    [String(m.stats.reviews), "пікір", ""],
    [format_num(m.views), "қаралым", ""],
    [String(m.stats.favorites), "тізімде", ""]
  ].forEach(function (s) {
    var box = el("div", "score");
    var num = el("b", s[2], s[0]);
    // рейтингтен кейін кішкентай /10 жазамыз
    if (s[3]) num.appendChild(el("small", "", s[3]));
    box.appendChild(num);
    box.appendChild(el("span", "", s[1]));
    scores.appendChild(box);
  });

  render_actions();
}

// әрекет батырмалары
function render_actions() {
  var m = movie;
  var box = document.getElementById("t-actions");
  box.textContent = "";

  var watch = el("a", "btn btn-primary");
  watch.href = "/watch?id=" + m.id;
  watch.innerHTML = icons.play;
  var label = "Көру";
  if (m.progress && m.progress.progress > 0 && m.progress.progress < 100) label = "Жалғастыру · " + m.progress.progress + "%";
  if (m.kind === "series" && !m.progress) label = "1-бөлімнен бастау";
  watch.appendChild(el("span", "", label));
  box.appendChild(watch);

  var trailer = el("button", "btn btn-ghost");
  trailer.innerHTML = icons.film;
  trailer.appendChild(el("span", "", "Трейлер"));
  trailer.addEventListener("click", function () { open_trailer(m); });
  box.appendChild(trailer);

  var fav = el("button", "btn " + (m.is_favorite ? "is-on" : "btn-ghost"));
  fav.innerHTML = m.is_favorite ? icons.check : icons.plus;
  fav.appendChild(el("span", "", m.is_favorite ? "Тізімде" : "Тізімге қосу"));
  fav.addEventListener("click", toggle_favorite);
  box.appendChild(fav);

  if (is_admin()) {
    var edit = el("a", "btn btn-moon");
    edit.href = "/admin-movie?id=" + m.id;
    edit.innerHTML = icons.edit;
    edit.appendChild(el("span", "", "Өзгерту"));
    box.appendChild(edit);
  }
}

// таңдаулыға қосу немесе алып тастау
function toggle_favorite() {
  if (!get_user()) return open_login();
  var req = movie.is_favorite
    ? api("/api/favorites/" + movie.id, { method: "DELETE" })
    : api("/api/favorites", { method: "POST", body: { movie_id: movie.id } });
  req.then(function (data) {
    if (!data.ok) return toast(error_text(data), "error");
    movie.is_favorite = !movie.is_favorite;
    movie.stats.favorites += movie.is_favorite ? 1 : -1;
    toast(movie.is_favorite ? "«" + movie.title + "» тізімге қосылды" : "Тізімнен алынды");
    render_head_scores_only();
    render_actions();
  });
}

function render_head_scores_only() {
  var boxes = document.querySelectorAll("#t-scores .score b");
  if (boxes[4]) boxes[4].textContent = String(movie.stats.favorites);
}

// сюжет пен ақпарат кестесі
function render_info() {
  var m = movie;
  document.getElementById("t-tagline").textContent = m.tagline;
  document.getElementById("t-desc").textContent = m.description;
  var facts = document.getElementById("t-facts");
  function add(label, value) {
    facts.appendChild(el("dt", "", label));
    var dd = el("dd");
    if (typeof value === "string") dd.textContent = value;
    else dd.appendChild(value);
    facts.appendChild(dd);
  }
  add("Түрі", kind_names[m.kind]);
  add("Режиссер", m.director || "—");
  add("Елі", m.country || "—");
  add("Жылы", String(m.year));
  add(m.kind === "series" ? "Маусым" : "Ұзақтығы", m.kind === "series" ? m.seasons + " маусым, " + m.episodes.length + " бөлім" : format_duration(m));
  var genres = el("span");
  m.genres.forEach(function (g, i) {
    var a = el("a", "", g.name);
    a.href = "/genre?slug=" + g.slug;
    if (i) genres.appendChild(document.createTextNode(", "));
    genres.appendChild(a);
  });
  add("Жанры", genres);
  add("Жас шегі", m.age);
  add("Қолжетімділік", m.is_free ? "Тегін" : "Жазылым бойынша");
}

// сериал бөлімдері маусым қойындыларымен
function render_episodes() {
  if (!movie.episodes.length) return;
  document.getElementById("episodes-section").classList.remove("is-hidden");
  var tabs = document.getElementById("season-tabs");
  for (var s = 1; s <= movie.seasons; s++) {
    var t = el("button", "tab", s + "-маусым");
    t.setAttribute("data-season", s);
    tabs.appendChild(t);
  }
  tabs.addEventListener("click", function (e) {
    var t = e.target.closest(".tab");
    if (t) show_season(Number(t.getAttribute("data-season")));
  });
  show_season(1);
}

function show_season(season) {
  document.querySelectorAll("#season-tabs .tab").forEach(function (t) {
    t.classList.toggle("is-active", Number(t.getAttribute("data-season")) === season);
  });
  var list = document.getElementById("episodes-list");
  list.textContent = "";
  movie.episodes.filter(function (e) { return e.season === season; }).forEach(function (ep) {
    var a = el("a", "list-row");
    a.href = "/watch?id=" + movie.id + "&ep=" + ep.id;
    a.appendChild(el("span", "list-num", String(ep.num).padStart(2, "0")));
    var main = el("div", "list-main");
    var img = el("img", "list-thumb wide");
    img.src = movie.backdrop;
    img.alt = "";
    img.loading = "lazy";
    main.appendChild(img);
    var text = el("div");
    text.appendChild(el("div", "list-title", ep.title));
    text.appendChild(el("span", "list-sub", season + "-маусым · " + ep.duration + " мин"));
    main.appendChild(text);
    a.appendChild(main);
    var side = el("span", "tag tag-wine");
    side.innerHTML = icons.play.replace("<svg", '<svg width="12" height="12"');
    side.appendChild(document.createTextNode(" Көру"));
    a.appendChild(side);
    list.appendChild(a);
  });
}

// актерлер
function render_cast() {
  if (!movie.cast.length) return;
  document.getElementById("cast-section").classList.remove("is-hidden");
  var grid = document.getElementById("cast-grid");
  movie.cast.forEach(function (p) { grid.appendChild(person_card(p, p.name)); });
  observe_reveal();
}

// пікірлер
function load_reviews() {
  api("/api/reviews?movie_id=" + movie_id).then(function (data) {
    var grid = document.getElementById("reviews-grid");
    grid.textContent = "";
    var me = get_user();
    my_review = null;
    data.items.forEach(function (r) {
      if (me && r.user_id === me.id) my_review = r;
      grid.appendChild(review_card(r, { on_delete: load_reviews, on_edit: open_review_form }));
    });
    document.getElementById("reviews-sub").textContent = data.count ? data.count + " пікір жазылған" : "";
    if (!data.count) grid.appendChild(empty_state("Әзірге пікір жоқ", "Бірінші болып өз ойыңызды жазыңыз!", null));
    document.getElementById("write-review").textContent = my_review ? "Пікірімді өзгерту" : "Пікір жазу";
    observe_reveal();
  });
}

// пікір жазу терезесі (бұлыңғыр фонмен)
function open_review_form() {
  if (!get_user()) return open_login();
  var modal = document.getElementById("review-modal");
  if (modal) modal.remove();
  modal = make_modal("review-modal", "wide");
  var dialog = modal.querySelector(".modal-dialog");
  var score = my_review ? my_review.score : 0;

  dialog.appendChild(el("p", "kicker", my_review ? "Пікірді өзгерту" : "Жаңа пікір"));
  dialog.appendChild(el("h2", "", movie.title));
  dialog.appendChild(el("p", "lead", "Фильмге 1-ден 10-ға дейін баға беріп, ойыңызды жазыңыз."));

  var form = el("form", "form");
  form.noValidate = true;
  var f1 = el("div", "field");
  f1.appendChild(el("span", "label", "Бағаңыз"));
  var picker = el("div", "score-picker");
  for (var i = 1; i <= 10; i++) {
    var b = el("button", "", String(i));
    b.type = "button";
    b.setAttribute("data-score", i);
    if (i === score) b.classList.add("is-active");
    picker.appendChild(b);
  }
  picker.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    score = Number(b.getAttribute("data-score"));
    picker.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
  });
  f1.appendChild(picker);
  form.appendChild(f1);

  var f2 = el("div", "field");
  f2.appendChild(el("label", "", "Пікіріңіз"));
  var text = el("textarea", "textarea");
  text.maxLength = 2000;
  text.placeholder = "Не ұнады, не ұнамады? Кемінде 10 таңба.";
  text.value = my_review ? my_review.body : "";
  var counter = el("span", "counter", text.value.length + " / 2000");
  text.addEventListener("input", function () { counter.textContent = text.value.length + " / 2000"; });
  f2.appendChild(text);
  f2.appendChild(counter);
  form.appendChild(f2);

  var errors = el("div", "errors is-hidden");
  form.appendChild(errors);
  var submit = el("button", "btn btn-primary", my_review ? "Сақтау" : "Жариялау");
  submit.type = "submit";
  form.appendChild(submit);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // клиенттік тексеру
    var list = [];
    if (!score) list.push("баға таңдаңыз");
    if (text.value.trim().length < 10) list.push("пікір кемінде 10 таңба болуы керек");
    if (list.length) return show_errors(errors, list);

    var req = my_review
      ? api("/api/reviews/" + my_review.id, { method: "PATCH", body: { score: score, body: text.value } })
      : api("/api/reviews", { method: "POST", body: { movie_id: movie_id, score: score, body: text.value } });
    req.then(function (data) {
      if (!data.ok) return show_errors(errors, data.errors || [data.error]);
      close_modal(modal);
      toast(my_review ? "Пікір жаңартылды" : "Пікіріңіз жарияланды. Рақмет!");
      load_reviews();
    });
  });
  dialog.appendChild(form);
  open_modal(modal);
}

function load_similar() {
  api("/api/movies/" + movie_id + "/similar").then(function (data) {
    fill_row(document.getElementById("similar-row"), data.items, movie_card);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (!movie_id) { location.href = "/movies"; return; }
  load_movie();
  load_reviews();
  load_similar();
  document.getElementById("write-review").addEventListener("click", open_review_form);
});
