// менің профилім: статистика, профильді өзгерту формасы

var colors = ["#b23a44", "#7d97b0", "#c08a3e", "#6aa287", "#b0577d", "#8a76c4", "#4f9bb0", "#d0663f", "#5f6b7a", "#a08a5c"];
var chosen_color = "";

function fill_head(user) {
  var av = document.getElementById("pr-avatar");
  av.textContent = initials(user.display_name);
  av.style.background = user.color;
  document.getElementById("pr-name").textContent = user.display_name;
  document.getElementById("pr-kicker").textContent = user.role === "admin" ? "Әкімші" : "Көрермен";
  document.getElementById("pr-sub").textContent = "@" + user.username + " · " + format_date(user.created_at) + " бастап KINOX-та";
  document.getElementById("pr-plan").textContent = (user.plan_name || "Тегін") + (user.plan_price ? " · " + format_num(user.plan_price) + " ₸" : "");
  document.getElementById("pr-public").href = "/user?u=" + user.username;
}

function load_stats(user) {
  api("/api/users/" + user.username).then(function (data) {
    var s = data.item.stats;
    var box = document.getElementById("pr-stats");
    box.textContent = "";
    [
      [s.watched, "көрген туынды"],
      [Math.round(s.minutes / 60) + " сағ", "көру уақыты"],
      [s.favorites, "тізімде"],
      [s.reviews, "пікір"],
      [s.avg_score ? s.avg_score.toFixed(1) : "—", "орташа бағам"]
    ].forEach(function (x, i) {
      var st = el("div", "stat" + (i === 1 ? " accent" : ""));
      st.appendChild(el("b", "", String(x[0])));
      st.appendChild(el("span", "", x[1]));
      box.appendChild(st);
    });
  });
}

function fill_form(user) {
  document.getElementById("pr-display").value = user.display_name;
  var bio = document.getElementById("pr-bio");
  bio.value = user.bio;
  document.getElementById("pr-counter").textContent = bio.value.length + " / 300";
  chosen_color = user.color;
  var box = document.getElementById("pr-colors");
  box.textContent = "";
  colors.forEach(function (c) {
    var b = el("button", c === chosen_color ? "is-active" : "");
    b.type = "button";
    b.style.background = c;
    b.addEventListener("click", function () {
      chosen_color = c;
      box.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      document.getElementById("pr-avatar").style.background = c;
    });
    box.appendChild(b);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var user = get_user();
  if (need_login(document.getElementById("profile-box"), "Профильді көру үшін жүйеге кіріңіз.")) return;
  fill_head(user);
  fill_form(user);
  load_stats(user);

  document.getElementById("pr-bio").addEventListener("input", function (e) {
    document.getElementById("pr-counter").textContent = e.target.value.length + " / 300";
  });

  document.getElementById("profile-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var box = document.getElementById("pr-errors");
    var display_name = document.getElementById("pr-display").value.trim();
    var bio = document.getElementById("pr-bio").value.trim();
    if (display_name.length < 2) return show_errors(box, ["атыңыз кемінде 2 таңба болуы керек"]);
    hide_box(box);
    api("/api/me", { method: "PATCH", body: { display_name: display_name, bio: bio, color: chosen_color } }).then(function (data) {
      if (!data.ok) return show_errors(box, data.errors || [data.error]);
      set_user(data.user);
      fill_head(data.user);
      toast("Профиль сақталды");
    });
  });
});
