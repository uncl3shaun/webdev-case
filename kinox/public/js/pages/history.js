// көру тарихы: жалғастыру карточкалары және толық тізім

function load() {
  api("/api/history").then(function (data) {
    var unfinished = data.items.filter(function (m) { return m.progress < 100; });
    var grid = document.getElementById("continue-grid");
    grid.textContent = "";
    document.getElementById("continue-head").classList.toggle("is-hidden", !unfinished.length);
    unfinished.forEach(function (m) {
      var sub = m.ep_season ? m.ep_season + "-маусым, " + m.ep_num + "-бөлім · " + m.progress + "%" : m.progress + "% көрілді";
      grid.appendChild(wide_card(m, m.progress, sub));
    });

    var list = document.getElementById("history-list");
    list.textContent = "";
    document.getElementById("clear-history").classList.toggle("is-hidden", !data.items.length);
    if (!data.items.length) {
      list.appendChild(empty_state("Тарих бос", "Кез келген фильмді көре бастаңыз — ол осында сақталады.", "Танымал фильмдер", "/movies"));
      return;
    }
    data.items.forEach(function (m) {
      var row = el("div", "list-row");
      var main = el("a", "list-main");
      main.href = "/title?id=" + m.id;
      var img = el("img", "list-thumb");
      img.dataset.kind = "poster";
      img.src = m.poster;
      img.alt = "";
      main.appendChild(img);
      var text = el("div");
      text.appendChild(el("div", "list-title", m.title));
      text.appendChild(el("span", "list-sub", time_ago(m.watched_at) + (m.ep_season ? " · " + m.ep_season + "-маусым, " + m.ep_num + "-бөлім" : "")));
      main.appendChild(text);
      row.appendChild(main);
      row.appendChild(el("span", m.progress >= 100 ? "tag tag-green" : "tag tag-wine", m.progress >= 100 ? "Көрілді" : m.progress + "%"));
      var del = el("button", "btn btn-ghost btn-small", "Өшіру");
      del.addEventListener("click", function () {
        api("/api/history/" + m.id, { method: "DELETE" }).then(function () {
          toast("Тарихтан өшірілді");
          load();
        });
      });
      row.appendChild(del);
      list.appendChild(row);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (need_login(document.getElementById("history-box"), "Көру тарихын көру үшін жүйеге кіріңіз.")) return;
  load();
  document.getElementById("clear-history").addEventListener("click", function () {
    confirm_box("Бүкіл тарихты тазалау керек пе?", "Жалғастыру нүктелері де өшіріледі.", "Тазалау").then(function (yes) {
      if (!yes) return;
      api("/api/history", { method: "DELETE" }).then(function (data) {
        toast(data.deleted + " жазба өшірілді");
        load();
      });
    });
  });
});
