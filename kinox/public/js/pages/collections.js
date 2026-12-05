// жинақтар беті

document.addEventListener("DOMContentLoaded", function () {
  api("/api/collections").then(function (data) {
    var box = document.getElementById("collections-grid");
    data.items.forEach(function (c) {
      var a = el("a", "collection-card reveal");
      a.href = "/collection?slug=" + c.slug;
      var cover = el("div", "collection-cover");
      var img = el("img");
      img.src = c.cover;
      img.alt = "";
      img.loading = "lazy";
      cover.appendChild(img);
      var stack = el("div", "poster-stack");
      (c.posters || []).slice(0, 3).forEach(function (p) {
        var pi = el("img");
        pi.dataset.kind = "poster";
        pi.src = p;
        pi.alt = "";
        stack.appendChild(pi);
      });
      cover.appendChild(stack);
      a.appendChild(cover);
      var body = el("div", "collection-body");
      body.appendChild(el("span", "tag tag-wine", c.movies + " туынды"));
      var h = el("h3", "", c.title);
      h.style.marginTop = ".7rem";
      body.appendChild(h);
      body.appendChild(el("p", "", c.description));
      a.appendChild(body);
      box.appendChild(a);
    });
    observe_reveal();
  });
});
