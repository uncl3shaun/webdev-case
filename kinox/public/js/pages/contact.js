// қолдау қызметінің формасы: клиенттік және серверлік валидация

// форманы тексеру — қателер тізімін қайтарады
function validate_form(name, topic, message, consent) {
  var errors = [];
  if (is_empty(name) || name.trim().length < 2) errors.push("аты: кемінде 2 таңба");
  if (is_empty(topic)) errors.push("тақырып: тізімнен таңдаңыз");
  if (message.trim().length < 10) errors.push("хабарлама: кемінде 10 таңба");
  if (!consent) errors.push("келісім белгісін қойыңыз");
  return errors;
}

// қате өрістерді қызылмен белгілеу
function mark_invalid(ids, errors) {
  ids.forEach(function (id) { document.getElementById(id).classList.remove("is-invalid"); });
  var map = { "аты": "c-name", "тақырып": "c-topic", "хабарлама": "c-message" };
  errors.forEach(function (text) {
    for (var key in map) {
      if (text.indexOf(key) === 0) document.getElementById(map[key]).classList.add("is-invalid");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var me = get_user();
  if (me) document.getElementById("c-name").value = me.display_name;

  var message = document.getElementById("c-message");
  message.addEventListener("input", function () {
    document.getElementById("c-counter").textContent = message.value.length + " / 1000";
  });

  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var box = document.getElementById("c-errors");
    var ok_box = document.getElementById("c-success");
    hide_box(ok_box);
    var name = document.getElementById("c-name").value;
    var topic = document.getElementById("c-topic").value;
    var consent = document.getElementById("c-consent").checked;

    var errors = validate_form(name, topic, message.value, consent);
    mark_invalid(["c-name", "c-topic", "c-message"], errors);
    if (errors.length) return show_errors(box, errors);
    hide_box(box);

    api("/api/messages", { method: "POST", body: { name: name, topic: topic, message: message.value } }).then(function (data) {
      if (!data.ok) return show_errors(box, data.errors || [data.error]);
      ok_box.textContent = "Рақмет! Хабарламаңыз №" + data.id + " болып тіркелді. Жақын арада жауап береміз.";
      ok_box.classList.remove("is-hidden");
      document.getElementById("contact-form").reset();
      document.getElementById("c-counter").textContent = "0 / 1000";
    });
  });
});
