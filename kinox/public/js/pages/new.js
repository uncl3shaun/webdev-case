// жылдар бойынша күнтізбе (premiere шығу күнтізбесі стилінде)

document.addEventListener("DOMContentLoaded", function () {
  api("/api/movies?sort=new&limit=100").then(function (data) {
    var box = document.getElementById("years");
    var groups = {};
    var order = [];
    // фильмдерді жылы бойынша топтаймыз
    data.items.forEach(function (m) {
      if (!groups[m.year]) { groups[m.year] = []; order.push(m.year); }
      groups[m.year].push(m);
    });
    order.forEach(function (year) {
      var head = el("div", "section-head");
      var h = el("div");
      h.appendChild(el("p", "kicker", groups[year].length + " туынды"));
      h.appendChild(el("h2", "", String(year)));
      head.appendChild(h);
      box.appendChild(head);
      var list = el("div", "list");
      list.style.marginBottom = "3rem";
      groups[year].forEach(function (m) {
        var a = el("a", "list-row reveal");
        a.href = "/title?id=" + m.id;
        var main = el("div", "list-main");
        var img = el("img", "list-thumb");
        img.dataset.kind = "poster";
        img.src = m.poster;
        img.alt = "";
        img.loading = "lazy";
        main.appendChild(img);
        var text = el("div");
        text.appendChild(el("div", "list-title", m.title));
        text.appendChild(el("span", "list-sub", m.genres || ""));
        main.appendChild(text);
        a.appendChild(main);
        var tag_class = { movie: "tag tag-wine", series: "tag tag-moon", cartoon: "tag tag-gold" }[m.kind];
        a.appendChild(el("span", tag_class, kind_names[m.kind]));
        var side = el("div", "list-side", m.is_free ? "Тегін" : "Жазылым");
        side.appendChild(el("small", "", "★ " + m.rating.toFixed(1)));
        a.appendChild(side);
        list.appendChild(a);
      });
      box.appendChild(list);
    });
    observe_reveal();
  });
});
