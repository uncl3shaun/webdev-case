// басты бет: хиро слайдері, қатарлар, топ-10, жинақтар, пікірлер, жаңалықтар

var featured = [];
var hero_index = 0;
var hero_timer = null;

// хиродағы фильмді көрсету
function show_hero(i) {
  var m = featured[i];
  if (!m) return;
  hero_index = i;
  var img = document.getElementById("hero-img");
  img.classList.add("is-fading");
  setTimeout(function () {
    img.src = m.backdrop;
    img.classList.remove("is-fading");
  }, 350);

  // мета жолы: жас шегі, жанр, ұзақтығы, жылы, рейтинг
  var meta = document.getElementById("hero-meta");
  meta.textContent = "";
  meta.appendChild(el("span", "rated", m.age));
  [kind_names[m.kind], (m.genres || "").split(", ")[0], format_duration(m), m.year].forEach(function (part) {
    meta.appendChild(el("span", "dot"));
    meta.appendChild(document.createTextNode(part));
  });
  meta.appendChild(el("span", "dot"));
  meta.appendChild(el("span", "star", "★ " + m.rating.toFixed(1)));

  var title = document.getElementById("hero-title");
  title.textContent = m.title;
  title.appendChild(el("em", "", m.tagline));
  document.getElementById("hero-desc").textContent = m.description;
  document.getElementById("hero-watch").href = "/watch?id=" + m.id;
  document.getElementById("hero-more").href = "/title?id=" + m.id;
  document.getElementById("hero-billing").textContent =
    "KINOX ұсынады · «" + m.title + "» · " + kind_names[m.kind].toLowerCase() + " · " + (m.genres || "") + " · " + m.year + " · " + m.age;

  // нүктелерді жаңарту
  var dots = document.querySelectorAll("#hero-dots button");
  dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
}

function start_hero_timer() {
  clearInterval(hero_timer);
  hero_timer = setInterval(function () {
    show_hero((hero_index + 1) % featured.length);
  }, 7000);
}

function load_hero() {
  api("/api/movies?featured=1&sort=popular&limit=6").then(function (data) {
    featured = data.items;
    var dots = document.getElementById("hero-dots");
    featured.forEach(function (m, i) {
      var b = el("button");
      b.setAttribute("aria-label", m.title);
      b.addEventListener("click", function () { show_hero(i); start_hero_timer(); });
      dots.appendChild(b);
    });
    show_hero(0);
    start_hero_timer();
  });
  document.getElementById("hero-trailer").addEventListener("click", function () {
    if (featured[hero_index]) open_trailer(featured[hero_index]);
  });
}

// көлденең қатарды api-дан толтыру
function load_row(id, url) {
  var track = document.getElementById(id);
  show_skeletons(track, 8);
  api(url).then(function (data) {
    fill_row(track, data.items, movie_card);
  });
}

// көруді жалғастыру (тек кірген қолданушыға)
function load_continue() {
  if (!get_user()) return;
  api("/api/history").then(function (data) {
    var items = data.items.filter(function (m) { return m.progress < 100; });
    if (!items.length) return;
    document.getElementById("continue-section").classList.remove("is-hidden");
    fill_row(document.getElementById("continue-row"), items, function (m) {
      var sub = m.ep_season ? m.ep_season + "-маусым, " + m.ep_num + "-бөлім · " + m.progress + "%" : m.progress + "% көрілді";
      return wide_card(m, m.progress, sub);
    });
  });
}

function load_genres() {
  api("/api/genres").then(function (data) {
    var box = document.getElementById("genre-chips");
    data.items.forEach(function (g) {
      var a = el("a", "chip", g.name + " ");
      a.href = "/genre?slug=" + g.slug;
      a.appendChild(el("small", "", String(g.movies)));
      box.appendChild(a);
    });
  });
}

// топ-10 тізімі (premiere шығу күнтізбесі стилінде)
function load_top() {
  api("/api/movies?sort=rating&limit=10").then(function (data) {
    var box = document.getElementById("top-list");
    data.items.forEach(function (m, i) {
      box.appendChild(top_row(m, i + 1));
    });
    observe_reveal();
  });
}

function top_row(m, n) {
  var a = el("a", "list-row reveal");
  a.href = "/title?id=" + m.id;
  a.appendChild(el("span", "list-num", String(n).padStart(2, "0")));
  var main = el("div", "list-main");
  var img = el("img", "list-thumb");
  img.dataset.kind = "poster";
  img.src = m.poster;
  img.alt = "";
  img.loading = "lazy";
  main.appendChild(img);
  var text = el("div");
  text.appendChild(el("div", "list-title", m.title));
  text.appendChild(el("span", "list-sub", kind_names[m.kind] + " · " + m.year + " · " + (m.genres || "")));
  main.appendChild(text);
  a.appendChild(main);
  var side = el("div", "list-side", "★ " + m.rating.toFixed(1));
  side.appendChild(el("small", "", format_num(m.views) + " қаралым"));
  a.appendChild(side);
  return a;
}

function collection_card(c) {
  var a = el("a", "collection-card reveal");
  a.href = "/collection?slug=" + c.slug;
  var cover = el("div", "collection-cover");
  var img = el("img");
  img.src = c.cover;
  img.alt = "";
  img.loading = "lazy";
  cover.appendChild(img);
  var stack = el("div", "poster-stack");
  (c.posters || []).slice(0, 3).forEach(function (p) {
    var pi = el("img");
    pi.dataset.kind = "poster";
    pi.src = p;
    pi.alt = "";
    pi.loading = "lazy";
    stack.appendChild(pi);
  });
  cover.appendChild(stack);
  a.appendChild(cover);
  var body = el("div", "collection-body");
  body.appendChild(el("h3", "", c.title));
  body.appendChild(el("p", "", c.movies + " туынды · " + c.description));
  a.appendChild(body);
  return a;
}

function load_collections() {
  api("/api/collections").then(function (data) {
    var box = document.getElementById("collections-grid");
    data.items.slice(0, 3).forEach(function (c) { box.appendChild(collection_card(c)); });
    observe_reveal();
  });
}

function load_qazaq() {
  var track = document.getElementById("qazaq-row");
  api("/api/collections/qazaq").then(function (data) {
    fill_row(track, data.item.movies, movie_card);
  });
}

function load_reviews() {
  api("/api/reviews?limit=3").then(function (data) {
    var box = document.getElementById("reviews-grid");
    data.items.forEach(function (r) { box.appendChild(review_card(r, { show_movie: true })); });
    observe_reveal();
  });
}

function news_card(n) {
  var a = el("a", "news-card reveal");
  a.href = "/article?id=" + n.id;
  var pic = el("div", "news-img");
  var img = el("img");
  img.src = n.image;
  img.alt = "";
  img.loading = "lazy";
  pic.appendChild(img);
  a.appendChild(pic);
  var body = el("div", "news-body");
  body.appendChild(el("time", "", format_date(n.created_at)));
  body.appendChild(el("h3", "", n.title));
  body.appendChild(el("p", "", n.summary));
  a.appendChild(body);
  return a;
}

function load_news() {
  api("/api/news?limit=3").then(function (data) {
    var box = document.getElementById("news-grid");
    data.items.forEach(function (n) { box.appendChild(news_card(n)); });
    observe_reveal();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  load_hero();
  load_continue();
  load_row("popular-row", "/api/movies?kind=movie&sort=popular&limit=16");
  load_genres();
  load_row("series-row", "/api/movies?kind=series&sort=rating&limit=16");
  load_top();
  load_collections();
  load_qazaq();
  load_row("cartoons-row", "/api/movies?kind=cartoon&sort=rating&limit=16");
  load_reviews();
  load_news();
});
