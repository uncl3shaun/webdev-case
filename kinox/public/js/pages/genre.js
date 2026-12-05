// бір жанрдың беті: түр мен сұрыптау бойынша сүзу

var slug = param("slug");
var state = { kind: "", sort: "popular" };

function load() {
  var box = document.getElementById("results");
  show_skeletons(box, 12);
  var url = "/api/movies?limit=100&genre=" + encodeURIComponent(slug) + "&sort=" + state.sort + (state.kind ? "&kind=" + state.kind : "");
  api(url).then(function (data) {
    box.textContent = "";
    document.getElementById("result-count").textContent = "Табылды: " + data.total;
    data.items.forEach(function (m) { box.appendChild(movie_card(m)); });
    if (!data.total) box.appendChild(empty_state("Бұл бөлімде әзірге бос", "Басқа түрін таңдап көріңіз.", null));
    // фонға бірінші фильмнің суретін қоямыз
    if (data.items[0]) document.getElementById("hero-bg").src = data.items[0].backdrop;
  });
}

// сегменттелген батырмаларды іске қосу
function bind_segment(id, key) {
  var box = document.getElementById(id);
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    box.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    state[key] = b.getAttribute("data-" + key);
    load();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  api("/api/genres/" + encodeURIComponent(slug)).then(function (data) {
    if (!data.ok) { location.href = "/genres"; return; }
    document.title = data.item.name + " — KINOX";
    document.getElementById("hero-title").textContent = data.item.name;
    document.getElementById("hero-lead").textContent = data.item.description;
    var crumbs = document.querySelector(".crumbs");
    crumbs.appendChild(el("span", "", data.item.name));
  });
  bind_segment("kind-buttons", "kind");
  bind_segment("sort-buttons", "sort");
  load();
});
