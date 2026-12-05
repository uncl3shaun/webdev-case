// әкімші: жанрлар — қосу, атын өзгерту, жою

function load() {
  api("/api/genres").then(function (data) {
    var body = document.getElementById("ag-body");
    body.textContent = "";
    data.items.forEach(function (g) {
      var tr = el("tr");
      var name = el("input", "input");
      name.value = g.name;
      name.style.padding = ".45rem .7rem";
      tr.appendChild(td(name));
      tr.appendChild(td(g.slug));
      tr.appendChild(td(String(g.movies)));
      var desc = el("input", "input");
      desc.value = g.description;
      desc.style.padding = ".45rem .7rem";
      tr.appendChild(td(desc));
      var actions = el("div", "actions");
      actions.appendChild(small_btn("Сақтау", "btn-ghost", function () {
        api("/api/genres/" + g.id, { method: "PATCH", body: { name: name.value, description: desc.value } }).then(function (res) {
          if (!res.ok) return toast(error_text(res), "error");
          toast("Жанр сақталды");
        });
      }));
      actions.appendChild(small_btn("Жою", "btn-danger", function () {
        confirm_box("«" + g.name + "» жанры жойылсын ба?", "Фильмдер өшпейді, тек осы жанрмен байланысы жойылады.", "Жою").then(function (yes) {
          if (!yes) return;
          api("/api/genres/" + g.id, { method: "DELETE" }).then(function () {
            toast("Жанр жойылды");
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
  document.getElementById("genre-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var box = document.getElementById("g-errors");
    var body = {
      name: document.getElementById("g-name").value.trim(),
      slug: document.getElementById("g-slug").value.trim().toLowerCase(),
      description: document.getElementById("g-desc").value.trim()
    };
    api("/api/genres", { method: "POST", body: body }).then(function (data) {
      if (!data.ok) return show_errors(box, data.errors || [data.error]);
      hide_box(box);
      e.target.reset();
      toast("Жанр қосылды");
      load();
    });
  });
});
