// көру беті: ойнатқыш (демо), бөлімдер, тарихқа жазу

var movie_id = Number(param("id"));
var episode_id = Number(param("ep")) || null;
var movie = null;
var episode = null;
var playing = false;
var progress = 0;
var total_sec = 0;
var tick_timer = null;

function fmt_time(sec) {
  sec = Math.floor(sec);
  var h = Math.floor(sec / 3600);
  var m = Math.floor((sec % 3600) / 60);
  var s = sec % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
}

function load() {
  api("/api/movies/" + movie_id).then(function (data) {
    if (!data.ok) { location.href = "/404"; return; }
    movie = data.item;

    // қай бөлімді көрсетеміз: url-дағы, тарихтағы немесе біріншісі
    if (movie.episodes.length) {
      if (!episode_id && movie.progress && movie.progress.episode_id) episode_id = movie.progress.episode_id;
      episode = movie.episodes.filter(function (e) { return e.id === episode_id; })[0] || movie.episodes[0];
      total_sec = episode.duration * 60;
    } else {
      total_sec = movie.duration * 60;
    }

    // бұрын тоқтаған жерден жалғастыру
    if (movie.progress && movie.progress.progress < 100 && (!episode || movie.progress.episode_id === episode.id)) {
      progress = movie.progress.progress;
    }
    render();
  });
}

function render() {
  var m = movie;
  document.title = "Көру: " + m.title + " — KINOX";
  document.getElementById("w-image").src = m.backdrop;
  document.getElementById("w-top-title").textContent = m.title + (episode ? " · " + episode.season + "-маусым, " + episode.num + "-бөлім" : "");
  document.getElementById("w-back").href = "/title?id=" + m.id;
  document.getElementById("w-title").textContent = m.title;
  document.getElementById("w-episode").textContent = episode ? episode.season + "-маусым · " + episode.title + " · " + episode.duration + " мин" : format_duration(m);
  document.getElementById("w-desc").textContent = m.description;

  var meta = document.getElementById("w-meta");
  meta.textContent = "";
  meta.appendChild(el("span", "rated", m.age));
  [kind_names[m.kind], m.year, "★ " + m.rating.toFixed(1)].forEach(function (p) {
    meta.appendChild(el("span", "dot"));
    meta.appendChild(document.createTextNode(p));
  });

  var actions = document.getElementById("w-actions");
  actions.textContent = "";
  var more = el("a", "btn btn-ghost", "Фильм туралы");
  more.href = "/title?id=" + m.id;
  actions.appendChild(more);

  // кнопкалардың белгішелері
  document.getElementById("w-back10").innerHTML = icons.back10;
  document.getElementById("w-full").innerHTML = icons.full;
  document.getElementById("w-next").innerHTML = icons.next;
  update_play_button();
  update_bar();

  if (movie.episodes.length) render_episodes();
  check_access();
}

// көруге рұқсат бар ма: тегін немесе ақылы тариф
function check_access() {
  var wall = document.getElementById("w-paywall");
  if (movie.can_watch) return;
  wall.classList.remove("is-hidden");
  var box = el("div");
  box.appendChild(el("p", "kicker", "Жазылым керек"));
  box.appendChild(el("h2", "", movie.logged_in ? "Бұл туынды жазылыммен ғана қолжетімді" : "Көру үшін жүйеге кіріңіз"));
  box.appendChild(el("p", "", movie.logged_in
    ? "Сіздің тарифіңіз тек тегін фильмдерді ашады. Стандарт немесе премиум тарифіне ауысыңыз — бұл демо, ақша алынбайды."
    : "Тіркелу 5 секунд алады: құпиясөз керек емес, тек логин."));
  var row = el("div", "hero-cta");
  row.style.justifyContent = "center";
  if (movie.logged_in) {
    var a = el("a", "btn btn-primary", "Тарифті таңдау");
    a.href = "/plans";
    row.appendChild(a);
  } else {
    var l = el("button", "btn btn-primary", "Кіру");
    l.setAttribute("data-open", "login");
    var s = el("button", "btn btn-ghost", "Тіркелу");
    s.setAttribute("data-open", "signup");
    row.appendChild(l);
    row.appendChild(s);
  }
  box.appendChild(row);
  wall.appendChild(box);
}

function render_episodes() {
  document.getElementById("w-episodes-panel").classList.remove("is-hidden");
  var next = next_episode();
  if (next) document.getElementById("w-next").classList.remove("is-hidden");
  var tabs = document.getElementById("w-seasons");
  tabs.textContent = "";
  for (var s = 1; s <= movie.seasons; s++) {
    var t = el("button", "tab" + (s === episode.season ? " is-active" : ""), s + "-маусым");
    t.setAttribute("data-season", s);
    tabs.appendChild(t);
  }
  tabs.onclick = function (e) {
    var t = e.target.closest(".tab");
    if (!t) return;
    tabs.querySelectorAll(".tab").forEach(function (x) { x.classList.toggle("is-active", x === t); });
    show_episode_list(Number(t.getAttribute("data-season")));
  };
  show_episode_list(episode.season);
}

function show_episode_list(season) {
  var list = document.getElementById("w-episodes");
  list.textContent = "";
  movie.episodes.filter(function (e) { return e.season === season; }).forEach(function (ep) {
    var a = el("a", "list-row");
    a.href = "/watch?id=" + movie.id + "&ep=" + ep.id;
    a.style.gridTemplateColumns = "auto 1fr";
    a.appendChild(el("span", "list-num", String(ep.num)));
    var text = el("div");
    text.appendChild(el("div", "list-title", ep.title));
    text.appendChild(el("span", "list-sub", ep.duration + " мин" + (ep.id === episode.id ? " · қазір" : "")));
    a.appendChild(text);
    if (ep.id === episode.id) a.style.background = "rgba(178,58,68,.12)";
    list.appendChild(a);
  });
}

function next_episode() {
  if (!episode) return null;
  var i = movie.episodes.indexOf(episode);
  return movie.episodes[i + 1] || null;
}

// ойнату және тоқтату (демо: уақыт жылдамдатылған)
function toggle_play() {
  if (!movie || !movie.can_watch) return;
  playing = !playing;
  document.getElementById("player").classList.toggle("is-playing", playing);
  update_play_button();
  if (playing) {
    api("/api/movies/" + movie.id + "/view", { method: "POST" });
    tick_timer = setInterval(tick, 1000);
  } else {
    clearInterval(tick_timer);
    save_progress();
  }
}

// әр секунд сайын прогресс 1%-ға жылжиды
function tick() {
  progress = Math.min(100, progress + 1);
  update_bar();
  if (progress % 5 === 0) save_progress();
  if (progress >= 100) {
    toggle_play();
    var next = next_episode();
    toast(next ? "Бөлім аяқталды. Келесі бөлімге өтуге болады." : "Көріп болдыңыз! Пікір жазуды ұмытпаңыз.");
  }
}

function update_bar() {
  document.getElementById("w-fill").style.width = progress + "%";
  document.getElementById("w-time").textContent = fmt_time(total_sec * progress / 100) + " / " + fmt_time(total_sec);
}

function update_play_button() {
  document.getElementById("w-play").innerHTML = playing ? icons.pause : icons.play;
}

// тарихқа сақтау (тек кірген қолданушы)
function save_progress() {
  if (!get_user()) return;
  api("/api/history", { method: "POST", body: { movie_id: movie.id, episode_id: episode ? episode.id : null, progress: progress } });
}

document.addEventListener("DOMContentLoaded", function () {
  if (!movie_id) { location.href = "/movies"; return; }
  load();
  document.getElementById("w-play-big").addEventListener("click", toggle_play);
  document.getElementById("w-play").addEventListener("click", toggle_play);
  document.getElementById("w-image").addEventListener("click", toggle_play);
  document.getElementById("w-back10").addEventListener("click", function () {
    progress = Math.max(0, progress - 5);
    update_bar();
  });
  document.getElementById("w-next").addEventListener("click", function () {
    var next = next_episode();
    if (next) location.href = "/watch?id=" + movie.id + "&ep=" + next.id;
  });
  document.getElementById("w-full").addEventListener("click", function () {
    var p = document.getElementById("player");
    if (document.fullscreenElement) document.exitFullscreen();
    else if (p.requestFullscreen) p.requestFullscreen();
  });
  // жолақты басу — сол жерге секіру
  document.getElementById("w-track").addEventListener("click", function (e) {
    var rect = e.currentTarget.getBoundingClientRect();
    progress = Math.round((e.clientX - rect.left) / rect.width * 100);
    update_bar();
    save_progress();
  });
  // бос орын батырмасы ойнатады
  document.addEventListener("keydown", function (e) {
    if (e.code === "Space" && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      toggle_play();
    }
  });
  // беттен кеткенде сақтау
  window.addEventListener("beforeunload", function () { if (playing) save_progress(); });
  api("/api/movies/" + movie_id + "/similar").then(function (data) {
    fill_row(document.getElementById("w-similar"), data.items, movie_card);
  });
});
