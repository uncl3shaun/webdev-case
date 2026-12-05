// әкімші басқару тақтасы: статистика, топ фильмдер, жанрлар, жаңа қолданушылар

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;
  api("/api/stats").then(function (data) {
    var c = data.counts;
    var stats = document.getElementById("d-stats");
    [
      [c.movies, "фильм"], [c.series, "сериал"], [c.cartoons, "мультфильм"], [c.episodes, "бөлім"],
      [c.users, "қолданушы"], [c.reviews, "пікір"], [format_num(c.views), "қаралым"],
      [format_num(c.income) + " ₸", "айлық табыс"], [c.open_messages, "ашық хабарлама"]
    ].forEach(function (x, i) {
      var s = el("div", "stat" + (i === 7 ? " accent" : ""));
      s.appendChild(el("b", "", String(x[0])));
      s.appendChild(el("span", "", x[1]));
      stats.appendChild(s);
    });

    var top = document.getElementById("d-top");
    data.top.forEach(function (m, i) {
      var a = el("a", "list-row");
      a.href = "/title?id=" + m.id;
      a.appendChild(el("span", "list-num", String(i + 1)));
      var main = el("div", "list-main");
      var img = el("img", "list-thumb");
      img.dataset.kind = "poster";
      img.src = m.poster;
      img.alt = "";
      main.appendChild(img);
      main.appendChild(el("div", "list-title", m.title));
      a.appendChild(main);
      var side = el("div", "list-side", format_num(m.views));
      side.appendChild(el("small", "", "қаралым"));
      a.appendChild(side);
      top.appendChild(a);
    });

    // жанрлар бойынша жолақтар
    var bars = document.getElementById("d-genres");
    var max = data.by_genre.length ? data.by_genre[0].total : 1;
    data.by_genre.forEach(function (g) {
      var row = el("div", "bar");
      row.appendChild(el("span", "", g.name));
      var track = el("div", "bar-track");
      var fill = el("i");
      fill.style.width = (g.total / max * 100) + "%";
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el("b", "", String(g.total)));
      bars.appendChild(row);
    });

    var users = document.getElementById("d-users");
    data.latest.forEach(function (u) {
      var a = el("a", "list-row");
      a.href = "/user?u=" + u.username;
      a.style.gridTemplateColumns = "auto 1fr auto";
      var av = el("span", "avatar avatar-sm", initials(u.display_name));
      av.style.background = u.color;
      a.appendChild(av);
      a.appendChild(el("div", "list-title", u.display_name + " (@" + u.username + ")"));
      a.appendChild(el("span", "muted", time_ago(u.created_at)));
      users.appendChild(a);
    });
  });
});
