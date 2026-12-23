/* =========================================================
   lightbox.js —— 图片灯光箱（图片放大查看）
   - 点击页面中的内容图片即可放大
   - 支持左右切换、Esc 关闭、键盘操作与焦点管理
   ========================================================= */
(function () {
  "use strict";

  var SELECTOR = [
    ".card__media img",
    ".culture-row__media img",
    ".custom-card__media img",
    ".gallery-card__media img",
    ".mooncake-card img",
    ".offset-frame img",
    ".wish-photo img"
  ].join(",");

  var images = Array.prototype.slice.call(document.querySelectorAll(SELECTOR)).filter(function (img) {
    return img.getAttribute("src") && !img.closest("a") && !img.hasAttribute("data-no-lightbox");
  });

  if (!images.length) {
    return;
  }

  var overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "图片查看器");
  overlay.hidden = true;
  overlay.innerHTML =
    '<figure class="lightbox__figure">' +
      '<img class="lightbox__image" alt="">' +
      '<figcaption class="lightbox__caption"></figcaption>' +
    "</figure>" +
    '<button class="lightbox__btn lightbox__close" type="button" aria-label="关闭图片查看器">×</button>' +
    '<button class="lightbox__btn lightbox__prev" type="button" aria-label="上一张图片">‹</button>' +
    '<button class="lightbox__btn lightbox__next" type="button" aria-label="下一张图片">›</button>' +
    '<p class="lightbox__counter" aria-live="polite"></p>';
  document.body.appendChild(overlay);

  var imageEl = overlay.querySelector(".lightbox__image");
  var captionEl = overlay.querySelector(".lightbox__caption");
  var counterEl = overlay.querySelector(".lightbox__counter");
  var closeBtn = overlay.querySelector(".lightbox__close");
  var prevBtn = overlay.querySelector(".lightbox__prev");
  var nextBtn = overlay.querySelector(".lightbox__next");

  var current = -1;
  var lastFocused = null;
  var isOpen = false;

  images.forEach(function (img, index) {
    img.classList.add("lightbox-img");
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");
    img.setAttribute("aria-label", "放大查看：" + (img.getAttribute("alt") || "图片"));

    img.addEventListener("click", function (event) {
      event.preventDefault();
      open(index, img);
    });
    img.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(index, img);
      }
    });
  });

  function show(index) {
    if (!images.length) {
      return;
    }
    current = (index + images.length) % images.length;
    var target = images[current];
    var src = target.currentSrc || target.src;
    var alt = target.getAttribute("alt") || "";

    imageEl.src = src;
    imageEl.alt = alt;
    captionEl.textContent = alt;
    captionEl.hidden = !alt;
    counterEl.textContent = current + 1 + " / " + images.length;

    var multiple = images.length > 1;
    prevBtn.hidden = !multiple;
    nextBtn.hidden = !multiple;
  }

  function open(index, trigger) {
    lastFocused = trigger || document.activeElement;
    isOpen = true;
    overlay.hidden = false;
    document.documentElement.classList.add("lightbox-open");
    show(index);
    window.requestAnimationFrame(function () {
      overlay.classList.add("is-open");
    });
    closeBtn.focus();
  }

  function close() {
    if (!isOpen) {
      return;
    }
    isOpen = false;
    overlay.classList.remove("is-open");
    overlay.hidden = true;
    document.documentElement.classList.remove("lightbox-open");
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    current = -1;
  }

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () {
    show(current - 1);
  });
  nextBtn.addEventListener("click", function () {
    show(current + 1);
  });
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      close();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!isOpen) {
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(current + 1);
    } else if (event.key === "Tab") {
      var focusable = Array.prototype.slice.call(overlay.querySelectorAll("button:not([hidden])"));
      if (!focusable.length) {
        return;
      }
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === first || !overlay.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
