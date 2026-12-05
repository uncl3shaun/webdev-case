// жаңалықтар тізімі: біріншісі үлкен карточка

document.addEventListener("DOMContentLoaded", function () {
  api("/api/news").then(function (data) {
    var box = document.getElementById("news-grid");
    data.items.forEach(function (n, i) {
      var a = el("a", "news-card reveal" + (i === 0 ? " big" : ""));
      a.href = "/article?id=" + n.id;
      var pic = el("div", "news-img");
      var img = el("img");
      img.src = n.image;
      img.alt = "";
      img.loading = "lazy";
      pic.appendChild(img);
      a.appendChild(pic);
      var body = el("div", "news-body");
      body.appendChild(el("time", "", format_date(n.created_at)));
      body.appendChild(el("h3", "", n.title));
      body.appendChild(el("p", "", n.summary));
      a.appendChild(body);
      box.appendChild(a);
    });
    observe_reveal();
  });
});
