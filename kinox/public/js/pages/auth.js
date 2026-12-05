// кіру және тіркелу беттері (модальдардан бөлек жеке беттер)

document.addEventListener("DOMContentLoaded", function () {
  // кірген болса — басты бетке
  if (get_user()) {
    location.href = "/profile";
    return;
  }

  var login_form = document.getElementById("page-login-form");
  if (login_form) {
    fill_quick_users(document.getElementById("pl-quick"));
    login_form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("pl-errors");
      var username = document.getElementById("pl-username").value.trim();
      if (is_empty(username)) return show_errors(box, ["логинді енгізіңіз"]);
      api("/api/login", { method: "POST", body: { username: username } }).then(function (data) {
        if (!data.ok) return show_errors(box, data.errors || [data.error]);
        set_user(data.user);
        location.href = "/";
      });
    });
  }

  var signup_form = document.getElementById("page-signup-form");
  if (signup_form) {
    signup_form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("ps-errors");
      var username = document.getElementById("ps-username").value.trim().toLowerCase();
      var display_name = document.getElementById("ps-name").value.trim();
      var errors = [];
      if (username.length < 3) errors.push("логин кемінде 3 таңба");
      if (!/^[a-z0-9_]*$/.test(username)) errors.push("логинде тек a-z, 0-9 және _");
      if (display_name.length < 2) errors.push("атыңыз кемінде 2 таңба");
      if (errors.length) return show_errors(box, errors);
      api("/api/signup", { method: "POST", body: { username: username, display_name: display_name } }).then(function (data) {
        if (!data.ok) return show_errors(box, data.errors || [data.error]);
        set_user(data.user);
        location.href = "/?welcome=1";
      });
    });
  }
});
