// іздеу беті: фильмдер, актерлер және жинақтар

function run_search(q) {
  var box = document.getElementById("search-page-results");
  box.textContent = "";
  if (q.length < 2) {
    box.appendChild(el("p", "muted", "Кемінде 2 әріп жазыңыз."));
    return;
  }
  history.replaceState(null, "", "/search?q=" + encodeURIComponent(q));
  document.getElementById("hero-title").textContent = "«" + q + "»";
  api("/api/search?q=" + encodeURIComponent(q)).then(function (data) {
    var total = data.movies.length + data.people.length + data.collections.length;
    document.getElementById("hero-lead").textContent = total ? "Табылды: " + total + " нәтиже" : "Ештеңе табылмады";
    if (!total) {
      box.appendChild(empty_state("Ештеңе табылмады", "Атауын басқаша жазып көріңіз немесе каталогты қараңыз.", "Каталогқа өту", "/movies"));
      return;
    }
    if (data.movies.length) {
      box.appendChild(section_head("Фильмдер мен сериалдар", data.movies.length));
      var grid = el("div", "cards-grid");
      grid.style.marginBottom = "3rem";
      data.movies.forEach(function (m) { grid.appendChild(movie_card(m)); });
      box.appendChild(grid);
    }
    if (data.people.length) {
      box.appendChild(section_head("Актерлер", data.people.length));
      var people = el("div", "cast-grid");
      people.style.marginBottom = "3rem";
      data.people.forEach(function (p) { people.appendChild(person_card({ id: p.id, name: p.name, photo: p.photo }, p.country)); });
      box.appendChild(people);
    }
    if (data.collections.length) {
      box.appendChild(section_head("Жинақтар", data.collections.length));
      var chips = el("div", "chips");
      data.collections.forEach(function (c) {
        var a = el("a", "chip", c.title);
        a.href = "/collection?slug=" + c.slug;
        chips.appendChild(a);
      });
      box.appendChild(chips);
    }
    observe_reveal();
  });
}

function section_head(title, count) {
  var head = el("div", "section-head");
  var d = el("div");
  d.appendChild(el("p", "kicker", count + " нәтиже"));
  d.appendChild(el("h2", "", title));
  head.appendChild(d);
  return head;
}

document.addEventListener("DOMContentLoaded", function () {
  var input = document.getElementById("search-page-q");
  var q = param("q") || "";
  input.value = q;
  if (q) run_search(q);
  document.getElementById("search-page-form").addEventListener("submit", function (e) {
    e.preventDefault();
    run_search(input.value.trim());
  });
});
