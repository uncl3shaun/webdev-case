// каталог беті (фильмдер, сериалдар, мультфильмдер): сүзгілер, сұрыптау, тағы жүктеу

var kind = document.body.getAttribute("data-kind");
var state = {
  genre: param("genre") || "",
  sort: param("sort") || "popular",
  year_from: "",
  year_to: "",
  min_rating: "",
  free: false,
  offset: 0
};
var page_size = 24;

// сүзгі күйінен url жасау
function build_url() {
  var p = new URLSearchParams();
  p.set("kind", kind);
  p.set("sort", state.sort);
  p.set("limit", page_size);
  p.set("offset", state.offset);
  if (state.genre) p.set("genre", state.genre);
  if (state.year_from) p.set("year_from", state.year_from);
  if (state.year_to) p.set("year_to", state.year_to);
  if (state.min_rating) p.set("min_rating", state.min_rating);
  if (state.free) p.set("free", "1");
  return "/api/movies?" + p.toString();
}

// нәтижелерді жүктеу; append = true болса тізімнің соңына қосамыз
function load(append) {
  var box = document.getElementById("results");
  if (!append) {
    state.offset = 0;
    show_skeletons(box, 12);
  }
  api(build_url()).then(function (data) {
    if (!append) box.textContent = "";
    data.items.forEach(function (m) { box.appendChild(movie_card(m)); });
    var shown = state.offset + data.items.length;
    var count = document.getElementById("result-count");
    count.textContent = "";
    count.appendChild(document.createTextNode("Табылды: "));
    count.appendChild(el("b", "", String(data.total)));
    if (!data.total) {
      box.appendChild(empty_state("Ештеңе табылмады", "Сүзгілерді өзгертіп көріңіз.", null));
    }
    document.getElementById("load-more").classList.toggle("is-hidden", shown >= data.total);
  });
}

// жанр чиптері
function load_genres() {
  api("/api/genres").then(function (data) {
    var box = document.getElementById("filter-genres");
    var all = el("button", "chip" + (state.genre ? "" : " is-active"), "Барлығы");
    all.setAttribute("data-value", "");
    box.appendChild(all);
    data.items.forEach(function (g) {
      var b = el("button", "chip" + (state.genre === g.slug ? " is-active" : ""), g.name);
      b.setAttribute("data-value", g.slug);
      box.appendChild(b);
    });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      box.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-active"); });
      b.classList.add("is-active");
      state.genre = b.getAttribute("data-value");
      load(false);
    });
  });
}

// жыл таңдау тізімдері
function fill_years() {
  var from = document.getElementById("filter-from");
  var to = document.getElementById("filter-to");
  from.appendChild(new Option("Бастап", ""));
  to.appendChild(new Option("Дейін", ""));
  for (var y = 2026; y >= 1960; y--) {
    from.appendChild(new Option(String(y), String(y)));
    to.appendChild(new Option(String(y), String(y)));
  }
  from.addEventListener("change", function () { state.year_from = from.value; load(false); });
  to.addEventListener("change", function () { state.year_to = to.value; load(false); });
}

document.addEventListener("DOMContentLoaded", function () {
  load_genres();
  fill_years();

  // рейтинг чиптері
  var rating = document.getElementById("filter-rating");
  rating.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    rating.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-active"); });
    b.classList.add("is-active");
    state.min_rating = b.getAttribute("data-value");
    load(false);
  });

  document.getElementById("filter-free").addEventListener("change", function (e) {
    state.free = e.target.checked;
    load(false);
  });

  // сұрыптау батырмалары
  var sorts = document.getElementById("sort-buttons");
  sorts.querySelectorAll("button").forEach(function (b) {
    b.classList.toggle("is-active", b.getAttribute("data-sort") === state.sort);
    b.addEventListener("click", function () {
      sorts.querySelectorAll("button").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      state.sort = b.getAttribute("data-sort");
      load(false);
    });
  });

  document.getElementById("load-more").addEventListener("click", function () {
    state.offset += page_size;
    load(true);
  });

  // сүзгіні тазалау — бетті параметрсіз қайта ашу
  document.getElementById("filter-reset").addEventListener("click", function () {
    location.href = location.pathname;
  });

  load(false);
});
