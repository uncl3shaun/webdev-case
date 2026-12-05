// әкімші: қолданушылар, рөлді ауыстыру, жою

function load() {
  api("/api/users").then(function (data) {
    var me = get_user();
    var body = document.getElementById("au-body");
    body.textContent = "";
    data.items.forEach(function (u) {
      var tr = el("tr");
      var main = el("div", "cell-main");
      var av = el("span", "avatar avatar-sm", initials(u.display_name));
      av.style.background = u.color;
      main.appendChild(av);
      var text = el("div");
      var link = el("a", "", u.display_name);
      link.href = "/user?u=" + u.username;
      text.appendChild(el("b")).appendChild(link);
      text.appendChild(el("small", "", "@" + u.username + " · " + format_date(u.created_at)));
      main.appendChild(text);
      tr.appendChild(td(main));
      tr.appendChild(td(u.plan_name || "—"));
      tr.appendChild(td(String(u.reviews)));
      tr.appendChild(td(String(u.favorites)));

      // рөлді таңдау тізімі
      var select = el("select", "select");
      select.style.padding = ".4rem 2rem .4rem .7rem";
      select.appendChild(new Option("user", "user"));
      select.appendChild(new Option("admin", "admin"));
      select.value = u.role;
      select.disabled = me && me.id === u.id;
      select.addEventListener("change", function () {
        api("/api/users/" + u.id, { method: "PATCH", body: { role: select.value } }).then(function (res) {
          if (!res.ok) return toast(error_text(res), "error");
          toast(u.display_name + " енді " + select.value);
        });
      });
      tr.appendChild(td(select));

      var actions = el("div", "actions");
      if (!me || me.id !== u.id) {
        actions.appendChild(small_btn("Жою", "btn-danger", function () {
          confirm_box(u.display_name + " жойылсын ба?", "Оның пікірлері, тізімі және тарихы да өшеді.", "Жою").then(function (yes) {
            if (!yes) return;
            api("/api/users/" + u.id, { method: "DELETE" }).then(function (res) {
              if (!res.ok) return toast(error_text(res), "error");
              toast("Қолданушы жойылды");
              load();
            });
          });
        }));
      }
      tr.appendChild(td(actions));
      body.appendChild(tr);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;
  load();
});
