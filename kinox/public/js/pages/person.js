// бір актердің беті: статистика және фильмография

document.addEventListener("DOMContentLoaded", function () {
  api("/api/people/" + Number(param("id"))).then(function (data) {
    if (!data.ok) { location.href = "/people"; return; }
    var p = data.item;
    document.title = p.name + " — KINOX";
    var av = document.getElementById("p-avatar");
    set_photo(av, p);
    document.getElementById("p-name").textContent = p.name;
    document.getElementById("p-sub").textContent = p.country + " · " + p.movies.length + " туынды KINOX каталогында";
    if (p.movies[0]) document.getElementById("hero-bg").src = p.movies[0].backdrop;

    // орташа рейтинг пен жылдар аралығы
    var sum = 0;
    var years = p.movies.map(function (m) { sum += m.rating; return m.year; });
    var stats = document.getElementById("p-stats");
    [
      [String(p.movies.length), "туынды"],
      [p.movies.length ? (sum / p.movies.length).toFixed(1) : "—", "орташа рейтинг"],
      [years.length ? Math.min.apply(null, years) + "–" + Math.max.apply(null, years) : "—", "жылдар"],
      [p.country, "елі"]
    ].forEach(function (s, i) {
      var box = el("div", "stat" + (i === 1 ? " accent" : ""));
      box.appendChild(el("b", "", s[0]));
      box.appendChild(el("span", "", s[1]));
      stats.appendChild(box);
    });

    var grid = document.getElementById("p-movies");
    p.movies.forEach(function (m) {
      grid.appendChild(movie_card(m, { meta: "рөлі: " + m.character }));
    });
  });
});
