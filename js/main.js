/* =========================================================
   main.js —— 全站交互
   1. 移除 no-js 标记        2. 导航栏滚动状态
   3. 移动端菜单           4. 滚动揭示动画
   5. 数字递增              6. 春节倒计时
   7. 灯谜翻牌              8. 返回顶部
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 顶部导航滚动状态 & 返回顶部按钮 ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.querySelector(".to-top");
  var progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
    }
    if (toTop) {
      toTop.classList.toggle("is-visible", y > 600);
    }
    var docEl = document.documentElement;
    var maxScroll = docEl.scrollHeight - docEl.clientHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 2. 移动端菜单 ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    function setMenu(open) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
      siteNav.classList.toggle("is-open", open);
    }

    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        setMenu(false);
      }
    });
  }

  /* ---------- 3. 滚动揭示动画 ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- 4. 首屏数字递增 ---------- */
  var counterEls = document.querySelectorAll(".hero__stats strong[data-count]");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) {
      return;
    }
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    var duration = 900;
    var start = null;

    function step(timestamp) {
      if (start === null) {
        start = timestamp;
      }
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  if (counterEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counterEls.forEach(animateCounter);
    } else {
      counterEls.forEach(function (el) {
        el.textContent = "0";
      });
      var counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counterEls.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* ---------- 5. 春节倒计时 ---------- */
  var countdownEl = document.getElementById("springCountdown");
  var nextDateEl = document.getElementById("nextSpringDate");

  if (countdownEl) {
    // 农历正月初一对应的公历日期（2026—2040）
    var cnyDates = [
      [2026, 2, 17], [2027, 2, 6], [2028, 1, 26], [2029, 2, 13], [2030, 2, 3],
      [2031, 1, 23], [2032, 2, 11], [2033, 1, 31], [2034, 2, 19], [2035, 2, 8],
      [2036, 1, 28], [2037, 2, 15], [2038, 2, 4], [2039, 1, 24], [2040, 2, 12]
    ];

    function updateCountdown() {
      var now = new Date();
      var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var target = null;

      for (var i = 0; i < cnyDates.length; i++) {
        var item = cnyDates[i];
        var date = new Date(item[0], item[1] - 1, item[2]);
        if (date.getTime() >= today.getTime()) {
          target = date;
          break;
        }
      }

      if (!target) {
        countdownEl.textContent = "—";
        if (nextDateEl) {
          nextDateEl.textContent = "敬请期待";
        }
        return;
      }

      var days = Math.round((target.getTime() - today.getTime()) / 86400000);
      countdownEl.textContent = String(days);
      if (nextDateEl) {
        nextDateEl.textContent =
          target.getFullYear() + " 年 " + (target.getMonth() + 1) + " 月 " + target.getDate() + " 日（正月初一）";
      }
    }

    updateCountdown();
    window.setInterval(updateCountdown, 3600000);
  }

  /* ---------- 6. 灯谜翻牌 ---------- */
  document.querySelectorAll("[data-riddle]").forEach(function (card) {
    var toggles = card.querySelectorAll("[data-riddle-toggle]");
    var frontBtn = card.querySelector(".riddle__face--front [data-riddle-toggle]");
    var backBtn = card.querySelector(".riddle__face--back [data-riddle-toggle]");

    toggles.forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        var flipped = !card.classList.contains("is-flipped");
        card.classList.toggle("is-flipped", flipped);
        card.setAttribute("data-flipped", String(flipped));
        toggles.forEach(function (t) {
          t.setAttribute("aria-expanded", String(flipped));
        });

        // 键盘操作时，把焦点移到翻转后可见的按钮上
        if (event.detail === 0) {
          var targetBtn = flipped ? backBtn : frontBtn;
          if (targetBtn) {
            window.setTimeout(function () {
              targetBtn.focus({ preventScroll: true });
            }, 450);
          }
        }
      });
    });
  });
})();
