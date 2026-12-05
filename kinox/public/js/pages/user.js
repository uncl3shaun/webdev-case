// басқа қолданушының жария профилі

function load_reviews(user) {
  api("/api/reviews?user_id=" + user.id).then(function (data) {
    var box = document.getElementById("u-reviews");
    box.textContent = "";
    document.getElementById("u-reviews-title").textContent = "Пікірлері (" + data.count + ")";
    if (!data.count) box.appendChild(empty_state("Әзірге пікір жоқ", user.display_name + " әлі пікір жазбаған.", null));
    data.items.forEach(function (r) {
      box.appendChild(review_card(r, { show_movie: true, on_delete: function () { load_reviews(user); } }));
    });
    observe_reveal();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var username = param("u");
  api("/api/users/" + encodeURIComponent(username)).then(function (data) {
    if (!data.ok) { location.href = "/users"; return; }
    var u = data.item;
    document.title = u.display_name + " — KINOX";
    var av = document.getElementById("u-avatar");
    av.textContent = initials(u.display_name);
    av.style.background = u.color;
    document.getElementById("u-name").textContent = u.display_name;
    document.getElementById("u-kicker").textContent = "@" + u.username + (u.role === "admin" ? " · әкімші" : "") + " · " + (u.plan_name || "Тегін");
    document.getElementById("u-bio").textContent = u.bio || "Өзі туралы әлі ештеңе жазбаған.";

    var s = u.stats;
    var stats = document.getElementById("u-stats");
    [[s.watched, "көрген"], [s.favorites, "тізімде"], [s.reviews, "пікір"], [s.avg_score ? s.avg_score.toFixed(1) : "—", "орташа баға"]].forEach(function (x, i) {
      var st = el("div", "stat" + (i === 3 ? " accent" : ""));
      st.appendChild(el("b", "", String(x[0])));
      st.appendChild(el("span", "", x[1]));
      stats.appendChild(st);
    });

    var fav = document.getElementById("u-favorites");
    if (u.favorites.length) fill_row(fav, u.favorites, movie_card);
    else fav.appendChild(el("p", "muted", "Тізім бос."));
    load_reviews(u);
  });
});
