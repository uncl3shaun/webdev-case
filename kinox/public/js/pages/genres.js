// жанрлар беті: әр жанр — суретті плитка

document.addEventListener("DOMContentLoaded", function () {
  api("/api/genres").then(function (data) {
    var box = document.getElementById("tiles");
    data.items.forEach(function (g) {
      var a = el("a", "tile reveal");
      a.href = "/genre?slug=" + g.slug;
      if (g.cover) {
        var img = el("img");
        img.src = g.cover;
        img.alt = "";
        img.loading = "lazy";
        a.appendChild(img);
      }
      a.appendChild(el("span", "badge tile-count", g.movies + " туынды"));
      a.appendChild(el("h3", "", g.name));
      a.appendChild(el("p", "", g.description));
      box.appendChild(a);
    });
    observe_reveal();
  });
});
