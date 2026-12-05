// әкімші: жаңалық жариялау және жою

function load() {
  api("/api/news?limit=50").then(function (data) {
    var list = document.getElementById("an-list");
    list.textContent = "";
    data.items.forEach(function (n) {
      var row = el("div", "list-row");
      var main = el("a", "list-main");
      main.href = "/article?id=" + n.id;
      var img = el("img", "list-thumb wide");
      img.src = n.image;
      img.alt = "";
      main.appendChild(img);
      var text = el("div");
      text.appendChild(el("div", "list-title", n.title));
      text.appendChild(el("span", "list-sub", format_date(n.created_at)));
      main.appendChild(text);
      row.appendChild(main);
      row.appendChild(el("span"));
      row.appendChild(small_btn("Жою", "btn-danger", function () {
        confirm_box("Жаңалық жойылсын ба?", n.title, "Жою").then(function (yes) {
          if (!yes) return;
          api("/api/news/" + n.id, { method: "DELETE" }).then(function () {
            toast("Жаңалық жойылды");
            load();
          });
        });
      }));
      list.appendChild(row);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;
  var select = document.getElementById("n-image");
  for (var i = 1; i <= 48; i++) select.appendChild(new Option("Фон №" + i, "/img/backdrops/b" + i + ".jpg"));
  load();
  document.getElementById("news-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var box = document.getElementById("n-errors");
    var body = {
      title: document.getElementById("n-title").value.trim(),
      summary: document.getElementById("n-summary").value.trim(),
      body: document.getElementById("n-body").value.trim(),
      image: select.value
    };
    var errors = [];
    if (is_empty(body.title)) errors.push("тақырыбы міндетті");
    if (body.body.length < 20) errors.push("мәтін кемінде 20 таңба");
    if (errors.length) return show_errors(box, errors);
    api("/api/news", { method: "POST", body: body }).then(function (data) {
      if (!data.ok) return show_errors(box, data.errors || [data.error]);
      hide_box(box);
      e.target.reset();
      toast("Жаңалық жарияланды");
      load();
    });
  });
});
