/* =========================================================
   form.js —— 祝福表单校验与寄语墙
   - 校验：姓名、邮箱、祝福语、同意条款
   - 存储：localStorage（键名 huaxia-wishes-v1）
   - 渲染：中秋页「团圆寄语」的留言墙
   ========================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "huaxia-wishes-v1";
  var MAX_WISHES = 24;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- 本地存储读写（失败时自动降级） ---------- */
  function readWishes() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function writeWishes(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (err) {
      return false;
    }
  }

  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return "";
    }
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  /* ---------- 渲染寄语墙 ---------- */
  function renderWishes() {
    var wall = document.getElementById("wishWall");
    if (!wall) {
      return;
    }

    var wishes = readWishes().slice().reverse();
    wall.textContent = "";

    if (!wishes.length) {
      var empty = document.createElement("p");
      empty.className = "wish-empty";
      empty.textContent = "还没有寄语，写下第一句祝福吧。";
      wall.appendChild(empty);
      return;
    }

    wishes.forEach(function (wish) {
      var article = document.createElement("article");
      article.className = "wish";

      var meta = document.createElement("p");
      meta.className = "wish__meta";

      var name = document.createElement("span");
      name.className = "wish__name";
      name.textContent = String(wish.name || "匿名");

      var tag = document.createElement("span");
      tag.className = "wish__tag";
      tag.textContent = String(wish.festival || "春节");

      meta.appendChild(name);
      meta.appendChild(tag);

      var text = document.createElement("p");
      text.className = "wish__text";
      text.textContent = String(wish.message || "");

      var date = document.createElement("p");
      date.className = "wish__date";
      date.textContent = formatDate(wish.date);

      article.appendChild(meta);
      article.appendChild(text);
      article.appendChild(date);
      wall.appendChild(article);
    });
  }

  renderWishes();

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      renderWishes();
    }
  });

  /* ---------- 表单校验 ---------- */
  function getError(input) {
    var name = input.name;

    if (name === "name") {
      var value = input.value.trim();
      if (!value) {
        return "请填写你的称呼";
      }
      if (value.length > 20) {
        return "称呼请控制在 20 个字以内";
      }
      return "";
    }

    if (name === "email") {
      var email = input.value.trim();
      if (!email) {
        return "请填写邮箱";
      }
      if (!EMAIL_RE.test(email)) {
        return "邮箱格式不正确，例如 name@example.com";
      }
      return "";
    }

    if (name === "message") {
      var message = input.value.trim();
      if (!message) {
        return "请写下你的祝福";
      }
      if (message.length < 2) {
        return "祝福语至少写 2 个字";
      }
      if (message.length > 120) {
        return "祝福语请控制在 120 个字以内";
      }
      return "";
    }

    if (name === "consent") {
      return input.checked ? "" : "请勾选同意后提交";
    }

    return "";
  }

  function showError(input, message) {
    var field = input.closest(".field");
    var error = field ? field.querySelector('[data-error-for="' + input.name + '"]') : null;
    if (!field) {
      return;
    }
    field.classList.toggle("is-invalid", Boolean(message));
    if (error) {
      error.textContent = message;
    }
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateForm(form) {
    var inputs = form.querySelectorAll("input, textarea, select");
    var firstInvalid = null;
    var valid = true;

    inputs.forEach(function (input) {
      if (!input.name) {
        return;
      }
      if (input.name === "festival") {
        return;
      }
      var message = getError(input);
      showError(input, message);
      if (message) {
        valid = false;
        if (!firstInvalid) {
          firstInvalid = input;
        }
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
    }
    return valid;
  }

  /* ---------- 绑定所有祝福表单 ---------- */
  document.querySelectorAll(".wish-form").forEach(function (form) {
    var status = form.querySelector(".form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (status) {
        status.textContent = "";
        status.classList.remove("is-error");
      }

      if (!validateForm(form)) {
        return;
      }

      var nameInput = form.querySelector('[name="name"]');
      var emailInput = form.querySelector('[name="email"]');
      var messageInput = form.querySelector('[name="message"]');
      var festivalInput = form.querySelector('[name="festival"]');

      var wish = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        festival: festivalInput ? festivalInput.value : "春节",
        message: messageInput.value.trim(),
        date: new Date().toISOString()
      };

      var list = readWishes();
      list.push(wish);
      if (list.length > MAX_WISHES) {
        list = list.slice(list.length - MAX_WISHES);
      }

      if (!writeWishes(list)) {
        if (status) {
          status.textContent = "当前浏览器无法使用本地存储，祝福未能保存。请检查隐私设置后重试。";
          status.classList.add("is-error");
        }
        return;
      }

      form.reset();
      form.querySelectorAll(".field").forEach(function (field) {
        field.classList.remove("is-invalid");
      });
      form.querySelectorAll(".field__error").forEach(function (error) {
        error.textContent = "";
      });
      form.querySelectorAll("[aria-invalid]").forEach(function (el) {
        el.removeAttribute("aria-invalid");
      });

      if (status) {
        var onWallPage = Boolean(document.getElementById("wishWall"));
        status.textContent = onWallPage
          ? "祝福已上墙，谢谢你的分享！"
          : "祝福已送达，可到「中秋 · 团圆寄语」查看。";
      }

      renderWishes();
    });

    form.querySelectorAll("input, textarea, select").forEach(function (input) {
      if (!input.name) {
        return;
      }
      input.addEventListener("input", function () {
        showError(input, "");
        if (status) {
          status.textContent = "";
          status.classList.remove("is-error");
        }
      });
      input.addEventListener("change", function () {
        if (input.name === "consent" || input.name === "festival") {
          showError(input, "");
        }
      });
      if (input.type !== "checkbox") {
        input.addEventListener("blur", function () {
          if (input.value.trim()) {
            showError(input, getError(input));
          }
        });
      }
    });
  });
})();
