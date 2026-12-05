// жазылым тарифтері: таңдау және салыстыру кестесі

function choose(plan) {
  if (!get_user()) return open_login();
  api("/api/me/plan", { method: "PATCH", body: { plan_id: plan.id } }).then(function (data) {
    if (!data.ok) return toast(error_text(data), "error");
    set_user(data.user);
    toast("Тариф ауыстырылды: " + plan.name);
    setTimeout(function () { location.reload(); }, 600);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var me = get_user();
  api("/api/plans").then(function (data) {
    var grid = document.getElementById("plans-grid");
    data.items.forEach(function (p) {
      var current = me && me.plan_id === p.id;
      var box = el("div", "plan reveal" + (p.name === "Премиум" ? " is-best" : "") + (current ? " is-current" : ""));
      if (p.name === "Премиум") box.appendChild(el("span", "badge badge-wine plan-flag", "Ең танымал"));
      if (current) box.appendChild(el("span", "badge badge-free plan-flag", "Сіздің тарифіңіз"));
      box.appendChild(el("h3", "", p.name));
      var price = el("div", "plan-price", p.price ? format_num(p.price) + " ₸" : "0 ₸");
      price.appendChild(el("small", "", " / ай"));
      box.appendChild(price);
      box.appendChild(el("span", "tag tag-moon", p.quality.toUpperCase() + " · " + p.screens + " экран"));
      var ul = el("ul");
      p.features.split(";").forEach(function (f) { ul.appendChild(el("li", "", f)); });
      box.appendChild(ul);
      var btn = el("button", "btn " + (current ? "btn-ghost" : "btn-primary") + " btn-block", current ? "Белсенді" : "Таңдау");
      btn.disabled = current;
      btn.addEventListener("click", function () { choose(p); });
      box.appendChild(btn);
      box.appendChild(el("small", "muted", p.users + " көрермен осы тарифте"));
      grid.appendChild(box);
    });

    // салыстыру кестесі
    var table = document.getElementById("plans-table");
    var thead = el("thead");
    var tr = el("tr");
    tr.appendChild(el("th", "", "Мүмкіндік"));
    data.items.forEach(function (p) { tr.appendChild(el("th", "", p.name)); });
    thead.appendChild(tr);
    table.appendChild(thead);
    var tbody = el("tbody");
    var rows = [
      ["Бағасы", function (p) { return format_num(p.price) + " ₸"; }],
      ["Сапа", function (p) { return p.quality.toUpperCase(); }],
      ["Экран саны", function (p) { return String(p.screens); }],
      ["Тегін фильмдер", function () { return "✓"; }],
      ["Бүкіл каталог", function (p) { return p.price ? "✓" : "—"; }],
      ["Жарнамасыз", function (p) { return p.price ? "✓" : "—"; }]
    ];
    rows.forEach(function (row) {
      var r = el("tr");
      r.appendChild(el("td", "", row[0]));
      data.items.forEach(function (p) { r.appendChild(el("td", "", row[1](p))); });
      tbody.appendChild(r);
    });
    table.appendChild(tbody);
    observe_reveal();
  });
});
