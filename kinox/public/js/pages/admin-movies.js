// әкімші: фильмдер кестесі, іздеу, жою

var state = { q: "", kind: "" };
var q_timer = null;

function load() {
  var url = "/api/movies?limit=100&sort=added" + (state.kind ? "&kind=" + state.kind : "") + (state.q ? "&q=" + encodeURIComponent(state.q) : "");
  api(url).then(function (data) {
    var body = document.getElementById("am-body");
    body.textContent = "";
    data.items.forEach(function (m) {
      var tr = el("tr");
      var main = el("div", "cell-main");
      var img = el("img");
      img.dataset.kind = "poster";
      img.src = m.poster;
      img.alt = "";
      main.appendChild(img);
      var text = el("div");
      var link = el("a", "", m.title);
      link.href = "/title?id=" + m.id;
      text.appendChild(el("b")).appendChild(link);
      text.appendChild(el("small", "", "#" + m.id + " · " + (m.genres || "жанрсыз")));
      main.appendChild(text);
      tr.appendChild(td(main));
      tr.appendChild(td(el("span", { movie: "tag tag-wine", series: "tag tag-moon", cartoon: "tag tag-gold" }[m.kind], kind_names[m.kind])));
      tr.appendChild(td(String(m.year)));
      tr.appendChild(td("★ " + m.rating.toFixed(1)));
      tr.appendChild(td(format_num(m.views)));
      var actions = el("div", "actions");
      var edit = el("a", "btn btn-small btn-ghost", "Өзгерту");
      edit.href = "/admin-movie?id=" + m.id;
      actions.appendChild(edit);
      actions.appendChild(small_btn("Жою", "btn-danger", function () {
        confirm_box("«" + m.title + "» жойылсын ба?", "Онымен байланысты пікірлер, бөлімдер және тарих та өшеді.", "Жою").then(function (yes) {
          if (!yes) return;
          api("/api/movies/" + m.id, { method: "DELETE" }).then(function (res) {
            if (!res.ok) return toast(error_text(res), "error");
            toast("Фильм жойылды");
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
  document.getElementById("am-q").addEventListener("input", function (e) {
    clearTimeout(q_timer);
    q_timer = setTimeout(function () { state.q = e.target.value.trim(); load(); }, 250);
  });
  var kinds = document.getElementById("kind-buttons");
  kinds.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    kinds.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    state.kind = b.getAttribute("data-kind");
    load();
  });
});
