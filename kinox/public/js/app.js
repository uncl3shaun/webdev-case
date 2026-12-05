// барлық беттерге ортақ скрипт: api, қолданушы, шапка, табан, модальдар, карточкалар

// svg белгішелер
var icons = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.5-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.5-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5C19 15.5 12 20 12 20Z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h13l-4-4M17 17H4l4 4"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/></svg>',
  tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v11H4z"/><path d="M9 21h6M8 3l4 3 4-3"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.6-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.2 2.5 3.6 5.5"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 5h13v14H6a2 2 0 0 1-2-2Z"/><path d="M17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5"/></svg>',
  dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3Z"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
  back10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5.5v13l10-6.5Z"/><rect x="17" y="5" width="2.5" height="14" rx="1"/></svg>'
};

// ---- кішкентай көмекшілер ----

// элемент жасау: el("div", "card", "мәтін")
function el(tag, cls, text) {
  var node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

// белгішесі бар элемент
function icon_el(name, tag) {
  var node = document.createElement(tag || "span");
  node.innerHTML = icons[name];
  return node.firstChild;
}

// url параметрін алу: param("id")
function param(name) {
  return new URLSearchParams(location.search).get(name);
}

// бос жолды тексеру
function is_empty(value) {
  return String(value || "").trim() === "";
}

// түрлердің қазақша атауы
var kind_names = { movie: "Фильм", series: "Сериал", cartoon: "Мультфильм" };

// ұзақтықты әдемі жазу: 169 -> 2 сағ 49 мин
function format_duration(m) {
  if (!m) return "";
  if (m.kind === "series") return m.seasons + " маусым";
  var h = Math.floor(m.duration / 60);
  var min = m.duration % 60;
  return (h ? h + " сағ " : "") + (min ? min + " мин" : "");
}

var months = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];

// күнді жазу: 4 желтоқсан 2026
function format_date(value) {
  var d = new Date(value);
  return d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
}

// қанша уақыт бұрын
function time_ago(value) {
  var sec = Math.floor((Date.now() - new Date(value).getTime()) / 1000);
  if (sec < 60) return "жаңа ғана";
  if (sec < 3600) return Math.floor(sec / 60) + " минут бұрын";
  if (sec < 86400) return Math.floor(sec / 3600) + " сағат бұрын";
  if (sec < 86400 * 30) return Math.floor(sec / 86400) + " күн бұрын";
  return format_date(value);
}

// сандарды бөліп жазу: 12500 -> 12 500
function format_num(n) {
  return String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// аттың бас әріптері: "Райан Гослинг" -> "РГ"
function initials(name) {
  var parts = String(name || "?").trim().split(/\s+/);
  var result = parts[0].charAt(0);
  if (parts.length > 1) result += parts[parts.length - 1].charAt(0);
  return result.toUpperCase();
}

// аттан тұрақты түс алу
function name_hue(name) {
  var sum = 0;
  for (var i = 0; i < name.length; i++) sum += name.charCodeAt(i) * (i + 1);
  return sum % 360;
}

// сурет жүктелмесе (интернет жоқ т.б.) ескі салынған суретке ауысу
// data-kind="poster" -> /img/posters, актер фотосы -> жасырамыз, қалғаны фон -> /img/backdrops
document.addEventListener("error", function (e) {
  var img = e.target;
  if (!img || img.tagName !== "IMG" || img.src.indexOf(location.origin) === 0) return;
  var n = name_hue(img.src) % 48 + 1;
  if (img.dataset.kind === "poster") img.src = "/img/posters/p" + n + ".jpg";
  else if (img.className === "cast-photo" || img.className === "avatar-photo") img.remove();
  else img.src = "/img/backdrops/b" + n + ".jpg";
}, true);

// ---- қолданушы (localStorage ішінде сақталады) ----

function get_user() {
  var raw = localStorage.getItem("kinox_user");
  return raw ? JSON.parse(raw) : null;
}

function set_user(user) {
  if (user) localStorage.setItem("kinox_user", JSON.stringify(user));
  else localStorage.removeItem("kinox_user");
}

function is_admin() {
  var user = get_user();
  return !!(user && user.role === "admin");
}

// ---- api: серверге fetch сұранысы ----

function api(url, options) {
  options = options || {};
  var headers = { "content-type": "application/json" };
  var user = get_user();
  if (user) headers["x-user-id"] = String(user.id);
  return fetch(url, {
    method: options.method || "GET",
    headers: headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  }).then(function (r) {
    return r.json().then(function (data) {
      data.status = r.status;
      return data;
    });
  });
}

// қате мәтінін алу
function error_text(data) {
  if (data.errors) return data.errors.join(", ");
  return data.error || "белгісіз қате";
}

// ---- toast хабарламалары ----

function toast(text, type) {
  var stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = el("div", "toast-stack");
    document.body.appendChild(stack);
  }
  var item = el("div", "toast" + (type === "error" ? " error" : ""), text);
  stack.appendChild(item);
  setTimeout(function () {
    item.classList.add("is-leaving");
    setTimeout(function () { item.remove(); }, 300);
  }, 3200);
}

// қателер тізімін форма ішінде көрсету
function show_errors(box, list) {
  box.textContent = "";
  box.className = "errors";
  var ul = el("ul");
  for (var i = 0; i < list.length; i++) {
    ul.appendChild(el("li", "", list[i]));
  }
  box.appendChild(ul);
  box.classList.remove("is-hidden");
}

function hide_box(box) {
  box.textContent = "";
  box.classList.add("is-hidden");
}

// ---- модаль терезелер ----

var open_modals = [];

// модаль жасау: content — ішкі элемент
function make_modal(id, dialog_class) {
  var modal = document.getElementById(id);
  if (modal) return modal;
  modal = el("div", "modal");
  modal.id = id;
  var dialog = el("div", "modal-dialog " + (dialog_class || ""));
  var close = el("button", "modal-close");
  close.type = "button";
  close.setAttribute("aria-label", "жабу");
  close.innerHTML = icons.close;
  close.addEventListener("click", function () { close_modal(modal); });
  dialog.appendChild(close);
  modal.appendChild(dialog);
  // фонды басқанда жабылады
  modal.addEventListener("click", function (e) {
    if (e.target === modal) close_modal(modal);
  });
  document.body.appendChild(modal);
  return modal;
}

function open_modal(modal) {
  modal.classList.add("is-open");
  document.body.classList.add("no-scroll");
  open_modals.push(modal);
  var first = modal.querySelector("input, textarea, select");
  if (first) setTimeout(function () { first.focus(); }, 60);
}

function close_modal(modal) {
  modal.classList.remove("is-open");
  open_modals = open_modals.filter(function (m) { return m !== modal; });
  if (open_modals.length === 0) document.body.classList.remove("no-scroll");
  var frame = modal.querySelector("iframe");
  if (frame) frame.remove();
}

// esc батырмасы ең үстіңгі модальді жабады
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && open_modals.length) close_modal(open_modals[open_modals.length - 1]);
  // "/" батырмасы іздеуді ашады
  var typing = /input|textarea|select/i.test(document.activeElement.tagName);
  if (e.key === "/" && !typing) {
    e.preventDefault();
    open_search();
  }
});

// растау терезесі (confirm орнына)
function confirm_box(title, text, ok_text) {
  return new Promise(function (resolve) {
    var modal = make_modal("confirm-modal");
    var dialog = modal.querySelector(".modal-dialog");
    var old = dialog.querySelector(".modal-body");
    if (old) old.remove();
    var body = el("div", "modal-body");
    body.appendChild(el("p", "kicker", "Растау"));
    body.appendChild(el("h2", "", title));
    body.appendChild(el("p", "lead", text));
    var row = el("div", "form-row");
    var yes = el("button", "btn btn-primary", ok_text || "Иә, жалғастыру");
    var no = el("button", "btn btn-ghost", "Болдырмау");
    yes.addEventListener("click", function () { close_modal(modal); resolve(true); });
    no.addEventListener("click", function () { close_modal(modal); resolve(false); });
    row.appendChild(yes);
    row.appendChild(no);
    body.appendChild(row);
    dialog.appendChild(body);
    open_modal(modal);
  });
}

// ---- кіру, тіркелу және қолданушыны ауыстыру ----

function after_login(user, text) {
  set_user(user);
  toast(text || "Қош келдіңіз, " + user.display_name + "!");
  setTimeout(function () { location.reload(); }, 500);
}

function open_login() {
  var modal = document.getElementById("login-modal");
  if (!modal) {
    modal = make_modal("login-modal");
    var dialog = modal.querySelector(".modal-dialog");
    dialog.insertAdjacentHTML("beforeend",
      '<p class="kicker">Кіру</p>' +
      '<h2>Қайта оралуыңызбен!</h2>' +
      '<p class="lead">Құпиясөз керек емес — тек логиніңізді жазыңыз.</p>' +
      '<form class="form" id="login-form" novalidate>' +
      '  <div class="field"><label for="login-username">Логин</label>' +
      '  <input class="input" id="login-username" autocomplete="off" placeholder="мысалы: yernar"></div>' +
      '  <div class="errors is-hidden" id="login-errors"></div>' +
      '  <button class="btn btn-primary btn-block" type="submit">Кіру</button>' +
      '</form>' +
      '<p class="panel-title" style="margin-top:1.6rem">немесе бір басумен кіріңіз</p>' +
      '<div class="quick-users" id="login-quick"></div>' +
      '<p class="modal-foot">Аккаунтыңыз жоқ па? <a data-open="signup">Тіркелу</a></p>');

    // форманы жіберу
    dialog.querySelector("#login-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("login-errors");
      var username = document.getElementById("login-username").value.trim();
      if (is_empty(username)) return show_errors(box, ["логинді енгізіңіз"]);
      api("/api/login", { method: "POST", body: { username: username } }).then(function (data) {
        if (!data.ok) return show_errors(box, data.errors || [data.error]);
        after_login(data.user);
      });
    });
    fill_quick_users(dialog.querySelector("#login-quick"));
  }
  close_all_modals();
  open_modal(modal);
}

function open_signup() {
  var modal = document.getElementById("signup-modal");
  if (!modal) {
    modal = make_modal("signup-modal");
    var dialog = modal.querySelector(".modal-dialog");
    dialog.insertAdjacentHTML("beforeend",
      '<p class="kicker">Тіркелу</p>' +
      '<h2>KINOX-қа қосылыңыз</h2>' +
      '<p class="lead">Логин мен атыңызды жазыңыз — болды. Тегін тариф бірден қосылады.</p>' +
      '<form class="form" id="signup-form" novalidate>' +
      '  <div class="field"><label for="signup-username">Логин</label>' +
      '  <input class="input" id="signup-username" autocomplete="off" placeholder="латынша: aidar_01">' +
      '  <span class="field-hint">3–20 таңба: a-z, 0-9 және _</span></div>' +
      '  <div class="field"><label for="signup-name">Атыңыз</label>' +
      '  <input class="input" id="signup-name" autocomplete="off" placeholder="Айдар"></div>' +
      '  <div class="errors is-hidden" id="signup-errors"></div>' +
      '  <button class="btn btn-primary btn-block" type="submit">Тіркелу</button>' +
      '</form>' +
      '<p class="modal-foot">Аккаунтыңыз бар ма? <a data-open="login">Кіру</a></p>');

    dialog.querySelector("#signup-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("signup-errors");
      var username = document.getElementById("signup-username").value.trim().toLowerCase();
      var display_name = document.getElementById("signup-name").value.trim();

      // клиенттік валидация
      var errors = [];
      if (username.length < 3) errors.push("логин кемінде 3 таңба");
      if (!/^[a-z0-9_]*$/.test(username)) errors.push("логинде тек a-z, 0-9 және _");
      if (display_name.length < 2) errors.push("атыңыз кемінде 2 таңба");
      if (errors.length) return show_errors(box, errors);

      api("/api/signup", { method: "POST", body: { username: username, display_name: display_name } }).then(function (data) {
        if (!data.ok) return show_errors(box, data.errors || [data.error]);
        after_login(data.user, "Тіркелу сәтті өтті! Қош келдіңіз, " + data.user.display_name);
      });
    });
  }
  close_all_modals();
  open_modal(modal);
}

// демо үшін: қолданушыны бір басумен ауыстыру
function open_switch() {
  var modal = document.getElementById("switch-modal");
  if (!modal) {
    modal = make_modal("switch-modal", "wide");
    var dialog = modal.querySelector(".modal-dialog");
    dialog.insertAdjacentHTML("beforeend",
      '<p class="kicker moon">Демо режимі</p>' +
      '<h2>Қолданушыны ауыстыру</h2>' +
      '<p class="lead">Көрсетілім кезінде әр түрлі рөлдерді тез тексеру үшін.</p>' +
      '<div class="quick-users" id="switch-list"></div>');
    fill_quick_users(dialog.querySelector("#switch-list"));
  }
  close_all_modals();
  open_modal(modal);
}

function fill_quick_users(box) {
  api("/api/quick-users").then(function (data) {
    var me = get_user();
    data.items.forEach(function (u) {
      var btn = el("button", "quick-user" + (me && me.id === u.id ? " is-current" : ""));
      btn.type = "button";
      var av = el("span", "avatar avatar-sm", initials(u.display_name));
      av.style.background = u.color;
      var text = el("span");
      text.appendChild(el("b", "", u.display_name));
      text.appendChild(el("small", "", "@" + u.username + (u.role === "admin" ? " · әкімші" : "")));
      btn.appendChild(av);
      btn.appendChild(text);
      btn.addEventListener("click", function () {
        api("/api/login", { method: "POST", body: { username: u.username } }).then(function (res) {
          if (res.ok) after_login(res.user);
        });
      });
      box.appendChild(btn);
    });
  });
}

function logout() {
  set_user(null);
  toast("Сіз жүйеден шықтыңыз");
  setTimeout(function () { location.href = "/"; }, 400);
}

function close_all_modals() {
  open_modals.slice().forEach(close_modal);
}

// data-open атрибуты бар кез келген батырма модаль ашады
document.addEventListener("click", function (e) {
  var target = e.target.closest("[data-open]");
  if (!target) return;
  e.preventDefault();
  var what = target.getAttribute("data-open");
  if (what === "login") open_login();
  if (what === "signup") open_signup();
  if (what === "switch") open_switch();
  if (what === "search") open_search();
  if (what === "logout") logout();
  if (what === "random") go_random();
});

// кездейсоқ фильмге өту
function go_random() {
  api("/api/movies/random").then(function (data) {
    if (data.id) location.href = "/title?id=" + data.id;
  });
}

// ---- іздеу терезесі ----

var search_timer = null;

function open_search() {
  var modal = document.getElementById("search-modal");
  if (!modal) {
    modal = make_modal("search-modal", "search");
    var dialog = modal.querySelector(".modal-dialog");
    dialog.insertAdjacentHTML("beforeend",
      '<p class="kicker">Іздеу</p>' +
      '<form id="search-form" class="search-box">' + icons.search +
      '  <input class="input" id="search-input" autocomplete="off" placeholder="Фильм, сериал, актер немесе режиссер...">' +
      '</form>' +
      '<p class="search-hint">Кемінде 2 әріп жазыңыз. Enter — барлық нәтижелер беті.</p>' +
      '<div class="search-results" id="search-results"></div>');

    var input = dialog.querySelector("#search-input");
    input.addEventListener("input", function () {
      clearTimeout(search_timer);
      search_timer = setTimeout(function () { live_search(input.value); }, 250);
    });
    dialog.querySelector("#search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (input.value.trim().length >= 2) location.href = "/search?q=" + encodeURIComponent(input.value.trim());
    });
  }
  close_all_modals();
  open_modal(modal);
}

function live_search(q) {
  var box = document.getElementById("search-results");
  if (q.trim().length < 2) { box.textContent = ""; return; }
  api("/api/search?q=" + encodeURIComponent(q.trim())).then(function (data) {
    box.textContent = "";
    if (!data.movies.length && !data.people.length) {
      box.appendChild(el("p", "muted", "Ештеңе табылмады. Басқа сөзбен көріңіз."));
      return;
    }
    data.movies.slice(0, 6).forEach(function (m) {
      var a = el("a", "search-item");
      a.href = "/title?id=" + m.id;
      var img = el("img");
      img.dataset.kind = "poster";
      img.src = m.poster;
      img.alt = "";
      var text = el("span");
      text.appendChild(el("b", "", m.title));
      text.appendChild(el("small", "", kind_names[m.kind] + " · " + m.year + " · " + (m.genres || "")));
      a.appendChild(img);
      a.appendChild(text);
      box.appendChild(a);
    });
    data.people.slice(0, 3).forEach(function (p) {
      var a = el("a", "search-item");
      a.href = "/person?id=" + p.id;
      var av = el("span", "avatar");
      set_photo(av, p);
      var text = el("span");
      text.appendChild(el("b", "", p.name));
      text.appendChild(el("small", "", "Актер · " + p.country));
      a.appendChild(av);
      a.appendChild(text);
      box.appendChild(a);
    });
    var all = el("a", "see-all", "Барлық нәтижелер ");
    all.href = "/search?q=" + encodeURIComponent(q.trim());
    all.insertAdjacentHTML("beforeend", icons.arrow);
    all.style.marginTop = "1rem";
    box.appendChild(all);
  });
}

// ---- трейлер терезесі ----

function open_trailer(movie) {
  var modal = document.getElementById("trailer-modal");
  if (modal) modal.remove();
  modal = el("div", "modal");
  modal.id = "trailer-modal";
  var box = el("div", "lightbox-dialog");
  var close = el("button", "modal-close");
  close.innerHTML = icons.close;
  close.addEventListener("click", function () { close_modal(modal); });
  box.appendChild(close);

  if (movie.trailer) {
    // youtube id берілсе — нағыз трейлер
    var frame = el("iframe");
    frame.src = "https://www.youtube.com/embed/" + movie.trailer + "?autoplay=1";
    frame.allow = "autoplay; encrypted-media; fullscreen";
    box.appendChild(frame);
  } else {
    // трейлер жоқ болса — premiere сияқты сурет пен ойнату батырмасы
    var img = el("img");
    img.src = movie.backdrop;
    img.alt = "";
    var play = el("a", "lightbox-play");
    play.href = "/watch?id=" + movie.id;
    play.innerHTML = icons.play;
    var cap = el("div", "lightbox-caption");
    cap.appendChild(el("b", "", movie.title + " — ресми трейлер"));
    cap.appendChild(el("span", "", "2:24 · HD · көру үшін басыңыз"));
    box.appendChild(img);
    box.appendChild(play);
    box.appendChild(cap);
  }
  modal.appendChild(box);
  modal.addEventListener("click", function (e) { if (e.target === modal) close_modal(modal); });
  document.body.appendChild(modal);
  open_modal(modal);
}

// ---- карточкалар ----

// фильм карточкасы
function movie_card(m, opts) {
  opts = opts || {};
  var a = el("a", "card");
  a.href = "/title?id=" + m.id;

  var poster = el("div", "card-poster");
  var img = el("img");
  img.dataset.kind = "poster";
  img.src = m.poster;
  img.alt = m.title;
  img.loading = "lazy";
  poster.appendChild(img);

  // үстіңгі белгілер: рейтинг пен жас шегі
  var badges = el("div", "card-badges");
  var rate = el("span", "badge badge-rating " + (m.rating >= 8.5 ? "high" : "mid"), "★ " + Number(m.rating).toFixed(1));
  badges.appendChild(rate);
  if (m.is_free) badges.appendChild(el("span", "badge badge-free", "Тегін"));
  else badges.appendChild(el("span", "badge", m.age));
  poster.appendChild(badges);

  // постер үстіндегі атау
  var name = el("div", "card-name", m.title);
  name.appendChild(el("small", "", kind_names[m.kind] + " · " + m.year));
  poster.appendChild(name);

  var play = el("span", "card-play");
  play.innerHTML = icons.play;
  poster.appendChild(play);

  if (opts.progress !== undefined) {
    var bar = el("div", "progress");
    var fill = el("i");
    fill.style.width = opts.progress + "%";
    bar.appendChild(fill);
    poster.appendChild(bar);
  }
  a.appendChild(poster);

  var meta = opts.meta || [m.year, (m.genres || "").split(", ").slice(0, 2).join(", ")].join(" · ");
  a.appendChild(el("p", "card-meta", meta));
  return a;
}

// кең карточка (жалғастыру, тарих)
function wide_card(m, progress, sub) {
  var a = el("a", "card wide-card");
  a.href = "/watch?id=" + m.id;
  var poster = el("div", "card-poster");
  var img = el("img");
  img.src = m.backdrop;
  img.alt = m.title;
  img.loading = "lazy";
  poster.appendChild(img);
  var name = el("div", "card-name", m.title);
  name.appendChild(el("small", "", sub || (progress + "% көрілді")));
  poster.appendChild(name);
  var play = el("span", "card-play");
  play.innerHTML = icons.play;
  poster.appendChild(play);
  var bar = el("div", "progress");
  var fill = el("i");
  fill.style.width = progress + "%";
  bar.appendChild(fill);
  poster.appendChild(bar);
  a.appendChild(poster);
  return a;
}

// актер карточкасы (фотосурет, жүктелмесе монограмма қалады)
function person_card(p, sub) {
  var a = el("a", "cast-card reveal");
  a.href = "/person?id=" + p.id;
  var frame = el("div", "cast-frame");
  var hue = name_hue(p.name);
  frame.style.background = "radial-gradient(120% 90% at 30% 10%, hsl(" + hue + " 40% 30%), hsl(" + ((hue + 40) % 360) + " 30% 12%))";
  frame.appendChild(el("span", "mono", initials(p.name)));
  if (p.photo) {
    var img = el("img", "cast-photo");
    img.src = p.photo;
    img.alt = p.name;
    img.loading = "lazy";
    frame.appendChild(img);
  }
  a.appendChild(frame);
  a.appendChild(el("p", "cast-char", p.character || p.name));
  a.appendChild(el("span", "cast-actor", sub || p.name));
  return a;
}

// дөңгелек аватарға актердің фотосын қою
function set_photo(av, p) {
  av.textContent = initials(p.name);
  av.style.background = "hsl(" + name_hue(p.name) + " 35% 32%)";
  if (p.photo) {
    var img = el("img", "avatar-photo");
    img.src = p.photo;
    img.alt = "";
    av.appendChild(img);
  }
}

// пікір карточкасы
function review_card(r, opts) {
  opts = opts || {};
  var box = el("article", "review reveal");
  var head = el("div", "review-head");
  var av = el("a", "avatar", initials(r.display_name));
  av.href = "/user?u=" + r.username;
  av.style.background = r.color;
  var who = el("div");
  var name = el("a", "", r.display_name);
  name.href = "/user?u=" + r.username;
  who.appendChild(el("b")).appendChild(name);
  who.appendChild(el("small", "", "@" + r.username + " · " + time_ago(r.created_at)));
  var score = el("div", "review-score", String(r.score));
  score.appendChild(el("small", "", "/10"));
  head.appendChild(av);
  head.appendChild(who);
  head.appendChild(score);
  box.appendChild(head);
  box.appendChild(el("p", "review-body", "«" + r.body + "»"));

  if (opts.show_movie) {
    var mv = el("a", "review-movie");
    mv.href = "/title?id=" + r.movie_id;
    var img = el("img");
    img.dataset.kind = "poster";
    img.src = r.movie_poster;
    img.alt = "";
    mv.appendChild(img);
    mv.appendChild(el("span", "", r.movie_title + " · " + r.movie_year));
    box.appendChild(mv);
  }

  // өз пікірін немесе әкімші кез келгенін өшіре алады
  var me = get_user();
  if (me && (me.id === r.user_id || me.role === "admin") && opts.on_delete) {
    var actions = el("div", "review-actions");
    if (me.id === r.user_id && opts.on_edit) {
      var edit = el("button", "btn btn-ghost btn-small", "Өзгерту");
      edit.addEventListener("click", function () { opts.on_edit(r); });
      actions.appendChild(edit);
    }
    var del = el("button", "btn btn-danger btn-small", "Жою");
    del.addEventListener("click", function () {
      confirm_box("Пікірді жою керек пе?", "Бұл әрекетті қайтару мүмкін емес.", "Жою").then(function (yes) {
        if (!yes) return;
        api("/api/reviews/" + r.id, { method: "DELETE" }).then(function (data) {
          if (!data.ok) return toast(error_text(data), "error");
          toast("Пікір жойылды");
          opts.on_delete(r);
        });
      });
    });
    actions.appendChild(del);
    box.appendChild(actions);
  }
  return box;
}

// көлденең қатарды толтыру (бағыттауыш батырмаларымен)
function fill_row(track, items, maker) {
  track.textContent = "";
  items.forEach(function (item) { track.appendChild(maker(item)); });
  var wrap = track.parentNode;
  if (wrap.classList.contains("row-wrap") && !wrap.querySelector(".row-arrow")) {
    var prev = el("button", "row-arrow prev");
    prev.innerHTML = icons.left;
    var next = el("button", "row-arrow next");
    next.innerHTML = icons.right;
    prev.addEventListener("click", function () { track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" }); });
    wrap.appendChild(prev);
    wrap.appendChild(next);
  }
}

// жүктелу кезінде бос карточкалар көрсету
function show_skeletons(box, count) {
  box.textContent = "";
  for (var i = 0; i < (count || 8); i++) box.appendChild(el("div", "skeleton"));
}

// бос күй блогы
function empty_state(title, text, button_text, button_href) {
  var box = el("div", "empty");
  box.insertAdjacentHTML("beforeend", icons.film);
  box.appendChild(el("h3", "", title));
  box.appendChild(el("p", "", text));
  if (button_text) {
    var a = el("a", "btn btn-primary", button_text);
    if (button_href && button_href.charAt(0) === "#") a.setAttribute("data-open", button_href.slice(1));
    else a.href = button_href || "/";
    box.appendChild(a);
  }
  return box;
}

// кіру талап етілетін беттер үшін
function need_login(box, text) {
  if (get_user()) return false;
  box.textContent = "";
  box.appendChild(empty_state("Алдымен кіріңіз", text || "Бұл бетті көру үшін жүйеге кіру керек. Құпиясөз қажет емес.", "Кіру", "#login"));
  return true;
}

// әкімші беттері үшін
function need_admin(box) {
  if (is_admin()) return false;
  box.textContent = "";
  box.appendChild(empty_state("Тек әкімшіге", "Бұл бөлім тек әкімшілерге арналған. Әкімші аккаунтымен кіріңіз (мысалы: admin).", "Қолданушыны ауыстыру", "#switch"));
  return true;
}

// айналдырғанда пайда болу анимациясы
var reveal_observer = null;
function observe_reveal() {
  var items = document.querySelectorAll(".reveal:not(.is-in)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (x) { x.classList.add("is-in"); });
    return;
  }
  if (!reveal_observer) {
    reveal_observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          reveal_observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
  }
  items.forEach(function (x) { reveal_observer.observe(x); });
}

// ---- шапка мен табан ----

var nav_links = [
  ["/", "Басты", "home"],
  ["/movies", "Фильмдер", "movies"],
  ["/series", "Сериалдар", "series"],
  ["/cartoons", "Мультфильмдер", "cartoons"],
  ["/genres", "Жанрлар", "genres"],
  ["/collections", "Жинақтар", "collections"],
  ["/top", "Топ-100", "top"]
];

function render_header() {
  var holder = document.getElementById("site-header");
  if (!holder) return;
  var page = document.body.getAttribute("data-page");
  var user = get_user();

  var header = el("header", "site-header" + (document.body.hasAttribute("data-solid") ? " is-solid" : ""));
  var inner = el("div", "wrap header-inner");

  // логотип
  var brand = el("a", "brand");
  brand.href = "/";
  brand.innerHTML = '<span class="brand-title">Kino<b>x</b></span><span class="brand-sub">онлайн-кинотеатр</span>';
  inner.appendChild(brand);

  // негізгі мәзір
  var nav = el("nav", "primary-nav");
  var ul = el("ul");
  nav_links.forEach(function (link) {
    var li = el("li");
    var a = el("a", link[2] === page ? "is-active" : "", link[1]);
    a.href = link[0];
    li.appendChild(a);
    ul.appendChild(li);
  });
  nav.appendChild(ul);
  inner.appendChild(nav);

  // оң жақ батырмалар
  var actions = el("div", "header-actions");
  var search = el("button", "icon-btn");
  search.setAttribute("data-open", "search");
  search.setAttribute("aria-label", "іздеу");
  search.innerHTML = icons.search;
  actions.appendChild(search);

  if (user) {
    var menu = el("div", "user-menu");
    var btn = el("button", "user-menu-btn");
    var av = el("span", "avatar", initials(user.display_name));
    av.style.background = user.color;
    btn.appendChild(av);
    btn.appendChild(el("span", "", user.display_name));
    menu.appendChild(btn);

    var drop = el("div", "dropdown");
    var head = el("div", "dropdown-head");
    head.appendChild(el("b", "", user.display_name));
    head.appendChild(el("small", "", "@" + user.username + " · " + (user.plan_name || "Тегін") + " тарифі"));
    drop.appendChild(head);
    var items = [
      ["/profile", "Менің профилім", "user"],
      ["/favorites", "Менің тізімім", "heart"],
      ["/history", "Көру тарихы", "clock"],
      ["/user?u=" + user.username, "Менің пікірлерім", "chat"],
      ["/plans", "Жазылым", "card"]
    ];
    if (user.role === "admin") items.push(["/admin", "Әкімші панелі", "shield"]);
    items.forEach(function (item) {
      var a = el("a");
      a.href = item[0];
      a.innerHTML = icons[item[2]];
      a.appendChild(el("span", "", item[1]));
      drop.appendChild(a);
    });
    drop.appendChild(el("hr"));
    var sw = el("button");
    sw.setAttribute("data-open", "switch");
    sw.innerHTML = icons.swap;
    sw.appendChild(el("span", "", "Қолданушыны ауыстыру"));
    drop.appendChild(sw);
    var out = el("button");
    out.setAttribute("data-open", "logout");
    out.innerHTML = icons.logout;
    out.appendChild(el("span", "", "Шығу"));
    drop.appendChild(out);
    menu.appendChild(drop);

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      drop.classList.toggle("is-open");
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target)) drop.classList.remove("is-open");
    });
    actions.appendChild(menu);
  } else {
    var login = el("button", "btn btn-ghost btn-small hide-md", "Кіру");
    login.setAttribute("data-open", "login");
    var signup = el("button", "btn btn-primary btn-small", "Тіркелу");
    signup.setAttribute("data-open", "signup");
    actions.appendChild(login);
    actions.appendChild(signup);
  }

  // мобильді мәзір батырмасы
  var toggle = el("button", "icon-btn nav-toggle");
  toggle.setAttribute("aria-label", "мәзір");
  toggle.innerHTML = icons.menu;
  actions.appendChild(toggle);
  inner.appendChild(actions);
  header.appendChild(inner);

  var mobile = el("nav", "mobile-nav");
  nav_links.concat([["/news", "Жаңалықтар"], ["/reviews", "Пікірлер"], ["/plans", "Жазылым"]]).forEach(function (link) {
    var a = el("a", "", link[1]);
    a.href = link[0];
    mobile.appendChild(a);
  });
  if (!user) {
    var ml = el("a", "", "Кіру");
    ml.setAttribute("data-open", "login");
    mobile.appendChild(ml);
  }
  header.appendChild(mobile);
  toggle.addEventListener("click", function () { mobile.classList.toggle("is-open"); });

  holder.replaceWith(header);

  // айналдырғанда шапка күңгірттенеді
  function on_scroll() { header.classList.toggle("is-stuck", window.scrollY > 24); }
  on_scroll();
  window.addEventListener("scroll", on_scroll, { passive: true });
}

function render_footer() {
  var holder = document.getElementById("site-footer");
  if (!holder) return;
  var footer = el("footer", "site-footer");
  footer.innerHTML =
    '<div class="wrap">' +
    '  <div class="footer-grid">' +
    '    <div class="footer-brand">' +
    '      <a class="brand" href="/"><span class="brand-title">Kino<b>x</b></span></a>' +
    '      <p>Фильмдер, сериалдар және мультфильмдер — бір жерде. Топ 2 командасының университеттік жобасы.</p>' +
    '      <div class="footer-social">' +
    '        <a href="#" aria-label="instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>' +
    '        <a href="#" aria-label="youtube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg></a>' +
    '        <a href="#" aria-label="telegram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 4 3 11l6 2 2 6 3-4 5 4Z"/><path d="m9 13 8-6"/></svg></a>' +
    '        <a href="#" aria-label="tiktok"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3c.3 2.3 1.7 3.9 4 4.2v3.1c-1.5.1-2.9-.3-4-1.1v5.7A5.9 5.9 0 1 1 9.1 9v3.2A2.8 2.8 0 1 0 12 15V3h3Z"/></svg></a>' +
    '      </div>' +
    '    </div>' +
    '    <div class="footer-col"><h4>Каталог</h4><ul>' +
    '      <li><a href="/movies">Фильмдер</a></li><li><a href="/series">Сериалдар</a></li><li><a href="/cartoons">Мультфильмдер</a></li>' +
    '      <li><a href="/genres">Жанрлар</a></li><li><a href="/new">Жаңа қосылғандар</a></li></ul></div>' +
    '    <div class="footer-col"><h4>Таңдау</h4><ul>' +
    '      <li><a href="/collections">Жинақтар</a></li><li><a href="/top">Топ-100</a></li><li><a href="/people">Актерлер</a></li>' +
    '      <li><a href="#" data-open="random">Кездейсоқ фильм</a></li></ul></div>' +
    '    <div class="footer-col"><h4>Қауымдастық</h4><ul>' +
    '      <li><a href="/reviews">Пікірлер</a></li><li><a href="/users">Көрермендер</a></li><li><a href="/news">Жаңалықтар</a></li></ul></div>' +
    '    <div class="footer-col"><h4>Көмек</h4><ul>' +
    '      <li><a href="/plans">Жазылым</a></li><li><a href="/faq">Сұрақ-жауап</a></li><li><a href="/contact">Қолдау қызметі</a></li>' +
    '      <li><a href="/about">Жоба туралы</a></li></ul></div>' +
    '  </div>' +
    '  <div class="footer-bottom">' +
    '    <p>© 2026 KINOX · Топ 2: Ақелік, Өркен, Ернар. Оқу жобасы.</p>' +
    '    <p><a href="/about">Жоба туралы</a> · <a href="/pages">Барлық беттер</a> · <a href="#top">Жоғарыға</a></p>' +
    '  </div>' +
    '</div>';
  holder.replaceWith(footer);
}

// ---- бет жүктелгенде ----

document.addEventListener("DOMContentLoaded", function () {
  var top = el("span");
  top.id = "top";
  document.body.prepend(top);
  render_header();
  render_footer();
  observe_reveal();

  // ?login=1 сілтемесі кіру терезесін ашады
  if (param("login") === "1" && !get_user()) open_login();

  // қолданушы деректерін серверден жаңарту (тариф өзгеруі мүмкін)
  if (get_user()) {
    api("/api/me").then(function (data) {
      if (data.user) set_user(data.user);
      else set_user(null);
    });
  }
});
