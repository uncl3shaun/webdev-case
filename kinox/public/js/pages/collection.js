// бір жинақтың беті

document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("results");
  show_skeletons(box, 8);
  api("/api/collections/" + encodeURIComponent(param("slug"))).then(function (data) {
    if (!data.ok) { location.href = "/collections"; return; }
    var c = data.item;
    document.title = c.title + " — KINOX";
    document.getElementById("hero-title").textContent = c.title;
    document.getElementById("hero-lead").textContent = c.description;
    document.getElementById("hero-bg").src = c.cover;
    document.querySelector(".crumbs").appendChild(el("span", "", c.title));
    document.getElementById("result-count").textContent = c.movies.length + " туынды";
    box.textContent = "";
    c.movies.forEach(function (m) { box.appendChild(movie_card(m)); });
  });
});
