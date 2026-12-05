// әкімші: пікірлер модерациясы

function load() {
  api("/api/reviews?limit=200").then(function (data) {
    var body = document.getElementById("ar-body");
    body.textContent = "";
    data.items.forEach(function (r) {
      var tr = el("tr");
      var link = el("a", "", r.movie_title);
      link.href = "/title?id=" + r.movie_id;
      tr.appendChild(td(link));
      tr.appendChild(td("@" + r.username));
      tr.appendChild(td(el("span", r.score >= 8 ? "tag tag-green" : r.score >= 5 ? "tag tag-gold" : "tag tag-wine", r.score + "/10")));
      var text = el("span", "", r.body.length > 90 ? r.body.slice(0, 90) + "…" : r.body);
      tr.appendChild(td(text));
      var actions = el("div", "actions");
      actions.appendChild(small_btn("Жою", "btn-danger", function () {
        confirm_box("Пікір жойылсын ба?", "«" + r.body.slice(0, 60) + "…»", "Жою").then(function (yes) {
          if (!yes) return;
          api("/api/reviews/" + r.id, { method: "DELETE" }).then(function (res) {
            if (!res.ok) return toast(error_text(res), "error");
            toast("Пікір жойылды");
            load();
          });
        });
      }));
      tr.appendChild(td(actions));
      body.appendChild(tr);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;
  load();
});
