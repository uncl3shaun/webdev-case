// пікірлер ленті: соңғылары, ең жоғары баға, тек 10/10

var filter = "new";

function load() {
  var url = "/api/reviews?limit=100";
  if (filter === "best") url += "&sort=score";
  if (filter === "ten") url += "&min_score=10";
  api(url).then(function (data) {
    var box = document.getElementById("reviews-grid");
    box.textContent = "";
    document.getElementById("result-count").textContent = data.count + " пікір";
    data.items.forEach(function (r) {
      box.appendChild(review_card(r, { show_movie: true, on_delete: load }));
    });
    observe_reveal();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.getElementById("filter-buttons");
  buttons.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    buttons.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    filter = b.getAttribute("data-filter");
    load();
  });
  load();
});
