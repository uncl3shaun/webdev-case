// жоба туралы: лаврлардағы сандар дерекқордан алынады

document.addEventListener("DOMContentLoaded", function () {
  api("/api/stats").then(function (data) {
    var c = data.counts;
    document.getElementById("a-movies").textContent = c.movies + c.cartoons;
    document.getElementById("a-series").textContent = c.series;
    document.getElementById("a-episodes").textContent = c.episodes;
    document.getElementById("a-users").textContent = c.users;
    document.getElementById("a-reviews").textContent = c.reviews;
  });
});
