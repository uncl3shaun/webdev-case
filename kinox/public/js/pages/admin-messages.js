// әкімші: қолдау хабарламалары — тізім, мәртебені жаңарту (patch), жою (delete)

var status_filter = "";
var topic_names = { question: "Сұрақ", bug: "Қате", idea: "Ұсыныс", payment: "Төлем", other: "Басқа" };
var status_names = { new: "Жаңа", in_progress: "Өңделуде", done: "Шешілді" };
var status_class = { new: "tag tag-wine", in_progress: "tag tag-gold", done: "tag tag-green" };

function load() {
  api("/api/messages" + (status_filter ? "?status=" + status_filter : "")).then(function (data) {
    var list = document.getElementById("am-list");
    list.textContent = "";
    document.getElementById("result-count").textContent = data.count + " хабарлама";
    if (!data.count) list.appendChild(empty_state("Хабарлама жоқ", "Бұл санатта әзірге ештеңе жоқ.", null));
    data.items.forEach(function (m) {
      var row = el("div", "list-row");
      row.style.gridTemplateColumns = "1fr auto auto";
      var text = el("div");
      text.appendChild(el("div", "list-title", m.name + " · " + topic_names[m.topic]));
      var msg = el("p", "", m.message);
      msg.style.margin = ".4rem 0 .2rem";
      text.appendChild(msg);
      text.appendChild(el("span", "list-sub", "№" + m.id + " · " + time_ago(m.created_at)));
      row.appendChild(text);
      row.appendChild(el("span", status_class[m.status], status_names[m.status]));

      var actions = el("div", "actions");
      actions.style.display = "flex";
      actions.style.gap = ".4rem";
      var select = el("select", "select");
      select.style.padding = ".4rem 2rem .4rem .7rem";
      ["new", "in_progress", "done"].forEach(function (s) { select.appendChild(new Option(status_names[s], s)); });
      select.value = m.status;
      select.addEventListener("change", function () {
        api("/api/messages/" + m.id, { method: "PATCH", body: { status: select.value } }).then(function (res) {
          if (!res.ok) return toast(error_text(res), "error");
          toast("Мәртебе: " + status_names[res.status]);
          load();
        });
      });
      actions.appendChild(select);
      actions.appendChild(small_btn("Жою", "btn-danger", function () {
        confirm_box("Хабарлама жойылсын ба?", "№" + m.id + " хабарлама толығымен өшеді.", "Жою").then(function (yes) {
          if (!yes) return;
          api("/api/messages/" + m.id, { method: "DELETE" }).then(function () {
            toast("Хабарлама жойылды");
            load();
          });
        });
      }));
      row.appendChild(actions);
      list.appendChild(row);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (admin_guard()) return;
  var buttons = document.getElementById("status-buttons");
  buttons.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    buttons.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    status_filter = b.getAttribute("data-status");
    load();
  });
  load();
});
