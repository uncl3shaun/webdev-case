// менің тізімім: таңдаулы фильмдер, сұрыптау, алып тастау

var items = [];
var sort = "added";

function render() {
  var box = document.getElementById("results");
  box.textContent = "";
  var list = items.slice();
  // клиентте сұрыптау
  if (sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
  if (sort === "title") list.sort(function (a, b) { return a.title.localeCompare(b.title); });
  document.getElementById("result-count").textContent = list.length + " туынды тізімде";
  if (!list.length) {
    box.appendChild(empty_state("Тізім бос", "Фильм бетіндегі «Тізімге қосу» батырмасын басыңыз — ол осында пайда болады.", "Каталогқа өту", "/movies"));
    return;
  }
  list.forEach(function (m) {
    var card = movie_card(m, { meta: "қосылды: " + time_ago(m.added_at) });
    var remove = el("button", "card-remove");
    remove.title = "Тізімнен алу";
    remove.innerHTML = icons.close;
    remove.addEventListener("click", function (e) {
      e.preventDefault();
      api("/api/favorites/" + m.id, { method: "DELETE" }).then(function () {
        items = items.filter(function (x) { return x.id !== m.id; });
        toast("«" + m.title + "» тізімнен алынды");
        render();
      });
    });
    card.querySelector(".card-poster").appendChild(remove);
    box.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("results");
  if (need_login(box, "Өз тізіміңізді көру үшін жүйеге кіріңіз.")) return;
  show_skeletons(box, 6);
  api("/api/favorites").then(function (data) {
    items = data.items;
    render();
  });
  var sorts = document.getElementById("sort-buttons");
  sorts.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    sorts.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    sort = b.getAttribute("data-sort");
    render();
  });
});
