// көрермендер қауымдастығы

document.addEventListener("DOMContentLoaded", function () {
  api("/api/users").then(function (data) {
    var box = document.getElementById("users-grid");
    data.items.forEach(function (u) {
      var a = el("a", "member reveal");
      a.href = "/user?u=" + u.username;
      var head = el("div", "review-head");
      var av = el("span", "avatar avatar-lg", initials(u.display_name));
      av.style.background = u.color;
      av.style.width = "64px";
      av.style.height = "64px";
      av.style.fontSize = "1.7rem";
      var who = el("div");
      who.appendChild(el("h3", "", u.display_name));
      who.appendChild(el("small", "muted", "@" + u.username + (u.role === "admin" ? " · әкімші" : "")));
      head.appendChild(av);
      head.appendChild(who);
      a.appendChild(head);
      a.appendChild(el("p", "muted", u.bio || "Өзі туралы әлі жазбаған."));
      var chips = el("div", "chips");
      chips.appendChild(el("span", "tag tag-wine", u.reviews + " пікір"));
      chips.appendChild(el("span", "tag tag-moon", u.favorites + " тізімде"));
      chips.appendChild(el("span", "tag tag-gold", u.plan_name || "Тегін"));
      a.appendChild(chips);
      box.appendChild(a);
    });
    observe_reveal();
  });
});
