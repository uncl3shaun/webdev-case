// топ-100 беті: нөмірленген тізім

var state = { kind: "", sort: "rating" };

function load() {
  var box = document.getElementById("top-list");
  box.textContent = "";
  api("/api/movies?limit=100&sort=" + state.sort + (state.kind ? "&kind=" + state.kind : "")).then(function (data) {
    data.items.forEach(function (m, i) {
      var a = el("a", "list-row reveal");
      a.href = "/title?id=" + m.id;
      a.appendChild(el("span", "list-num", String(i + 1).padStart(2, "0")));
      var main = el("div", "list-main");
      var img = el("img", "list-thumb");
      img.dataset.kind = "poster";
      img.src = m.poster;
      img.alt = "";
      img.loading = "lazy";
      main.appendChild(img);
      var text = el("div");
      text.appendChild(el("div", "list-title", m.title));
      text.appendChild(el("span", "list-sub", (m.original_title ? m.original_title + " · " : "") + kind_names[m.kind] + " · " + m.year + " · " + (m.genres || "")));
      main.appendChild(text);
      a.appendChild(main);
      var side = el("div", "list-side", "★ " + m.rating.toFixed(1));
      side.appendChild(el("small", "", format_num(m.views) + " қаралым"));
      a.appendChild(side);
      box.appendChild(a);
    });
    observe_reveal();
  });
}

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
  bind_segment("kind-buttons", "kind");
  bind_segment("sort-buttons", "sort");
  load();
});
