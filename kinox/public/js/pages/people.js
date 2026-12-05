// актерлер беті: іздеу өрісі мен фотосуретті карточкалар

var people_timer = null;

function load(q) {
  var url = "/api/people" + (q ? "?q=" + encodeURIComponent(q) : "");
  api(url).then(function (data) {
    var grid = document.getElementById("people-grid");
    grid.textContent = "";
    document.getElementById("result-count").textContent = data.items.length + " актер";
    data.items.forEach(function (p) {
      grid.appendChild(person_card({ id: p.id, name: p.name, photo: p.photo, character: p.name }, p.movies + " фильм · " + p.country));
    });
    if (!data.items.length) grid.appendChild(empty_state("Табылмады", "Басқа атпен іздеп көріңіз.", null));
    observe_reveal();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  load("");
  document.getElementById("people-q").addEventListener("input", function (e) {
    clearTimeout(people_timer);
    people_timer = setTimeout(function () { load(e.target.value.trim()); }, 250);
  });
});
