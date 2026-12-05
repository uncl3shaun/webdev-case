// әкімші беттеріне ортақ: бүйір мәзір және рұқсатты тексеру

var admin_links = [
  ["/admin", "Басқару тақтасы", "grid"],
  ["/admin-movies", "Фильмдер", "film"],
  ["/admin-movie", "Фильм қосу", "plus"],
  ["/admin-genres", "Жанрлар", "tag"],
  ["/admin-users", "Қолданушылар", "users"],
  ["/admin-reviews", "Пікірлер", "chat"],
  ["/admin-messages", "Хабарламалар", "mail"],
  ["/admin-news", "Жаңалықтар", "news"]
];

function render_admin_nav() {
  var nav = document.getElementById("admin-nav");
  nav.appendChild(el("p", "panel-title", "Әкімші"));
  admin_links.forEach(function (link) {
    var a = el("a", location.pathname === link[0] ? "is-active" : "");
    a.href = link[0];
    a.innerHTML = icons[link[2]];
    a.appendChild(el("span", "", link[1]));
    nav.appendChild(a);
  });
  var back = el("a");
  back.href = "/";
  back.innerHTML = icons.home;
  back.appendChild(el("span", "", "Сайтқа оралу"));
  nav.appendChild(back);
}

// әкімші болмаса бет мазмұнын жасырамыз; true қайтарса — тоқтау керек
function admin_guard() {
  render_admin_nav();
  return need_admin(document.getElementById("admin-content"));
}

// кестеге бір жол қосу көмекшісі
function td(content) {
  var cell = el("td");
  if (typeof content === "string" || typeof content === "number") cell.textContent = content;
  else if (content) cell.appendChild(content);
  return cell;
}

// кіші батырма
function small_btn(text, cls, handler) {
  var b = el("button", "btn btn-small " + cls, text);
  b.addEventListener("click", handler);
  return b;
}
