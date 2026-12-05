// бір жаңалық беті

document.addEventListener("DOMContentLoaded", function () {
  var id = Number(param("id"));
  api("/api/news/" + id).then(function (data) {
    if (!data.ok) { location.href = "/news"; return; }
    var n = data.item;
    document.title = n.title + " — KINOX";
    document.getElementById("hero-kicker").textContent = format_date(n.created_at);
    document.getElementById("hero-title").textContent = n.title;
    document.getElementById("hero-lead").textContent = n.summary;
    document.getElementById("hero-bg").src = n.image;
    document.querySelector(".crumbs").appendChild(el("span", "", n.title));

    // мәтінді абзацтарға бөлу
    var body = document.getElementById("a-body");
    n.body.split(/\n\s*\n/).forEach(function (part) {
      body.appendChild(el("p", "", part.trim()));
    });

    if (n.movie_id) {
      var link = el("a", "btn btn-primary", "«" + n.movie_title + "» бетіне өту");
      link.href = "/title?id=" + n.movie_id;
      document.getElementById("a-movie").appendChild(link);
    }
  });

  api("/api/news?limit=4").then(function (data) {
    var box = document.getElementById("more-news");
    data.items.filter(function (n) { return n.id !== id; }).slice(0, 3).forEach(function (n) {
      var a = el("a", "news-card");
      a.href = "/article?id=" + n.id;
      var pic = el("div", "news-img");
      var img = el("img");
      img.src = n.image;
      img.alt = "";
      pic.appendChild(img);
      a.appendChild(pic);
      var b = el("div", "news-body");
      b.appendChild(el("time", "", format_date(n.created_at)));
      b.appendChild(el("h3", "", n.title));
      a.appendChild(b);
      box.appendChild(a);
    });
  });
});
