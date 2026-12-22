/* =========================================================
   player.js —— 自定义视频播放器（全站共用）
   功能：播放/暂停、进度、时间、静音/音量、倍速、画中画、全屏
   键盘：空格/K 播放暂停，←/→ 快退快进，M 静音，F 全屏
   首页额外支持「视频选集」切换
   ========================================================= */
(function () {
  "use strict";

  var ICONS = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v13.72L19 12z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>',
    volume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm11.5 3a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 15.5 12zm-2.5-8.5v2.05a6.5 6.5 0 0 1 0 12.9v2.05a8.5 8.5 0 0 0 0-17z"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm15.5 0-1.4-1.4-2.1 2.1-2.1-2.1-1.4 1.4L14.6 12l-2.1 2.1 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z"/></svg>',
    pip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7H5v10h14V7zm-2 8h-6v-4h6v4z"/></svg>',
    fullscreen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h5v2H7v3H5V5zm9 0h5v5h-2V7h-3V5zM5 14h2v3h3v2H5v-5zm12 0h2v5h-5v-2h3v-3z"/></svg>'
  };

  var CONTROLS_HTML =
    '<div class="player__overlay">' +
      '<button class="player__big-play" type="button" data-player-action="toggle" aria-label="播放视频">' +
        '<span class="icon-play">' + ICONS.play + "</span>" +
        '<span class="icon-pause">' + ICONS.pause + "</span>" +
      "</button>" +
    "</div>" +
    '<div class="player__title" data-player-title hidden></div>' +
    '<div class="player__controls" role="group" aria-label="视频控制">' +
      '<button class="player-btn player-btn--play" type="button" data-player-action="toggle" aria-label="播放视频">' +
        '<span class="icon-play">' + ICONS.play + "</span>" +
        '<span class="icon-pause">' + ICONS.pause + "</span>" +
      "</button>" +
      '<input class="player-range player-progress" type="range" min="0" max="100" step="0.1" value="0" data-player-range="seek" aria-label="播放进度">' +
      '<span class="player-time" data-player-time>0:00 / 0:00</span>' +
      '<button class="player-btn player-btn--mute" type="button" data-player-action="mute" aria-label="静音">' +
        '<span class="icon-volume">' + ICONS.volume + "</span>" +
        '<span class="icon-muted">' + ICONS.muted + "</span>" +
      "</button>" +
      '<input class="player-range player-volume" type="range" min="0" max="1" step="0.05" value="1" data-player-range="volume" aria-label="音量">' +
      '<button class="player-btn player-btn--rate" type="button" data-player-action="rate" aria-label="播放速度：1 倍速">1×</button>' +
      '<button class="player-btn player-btn--pip" type="button" data-player-action="pip" aria-label="画中画">' + ICONS.pip + "</button>" +
      '<button class="player-btn player-btn--fullscreen" type="button" data-player-action="fullscreen" aria-label="全屏">' + ICONS.fullscreen + "</button>" +
    "</div>" +
    '<div class="player__error" data-player-error hidden>视频加载失败，请检查网络连接后重试。</div>';

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) {
      return "0:00";
    }
    var total = Math.floor(seconds);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    var mm = h > 0 ? String(m).padStart(2, "0") : String(m);
    var ss = String(s).padStart(2, "0");
    return (h > 0 ? h + ":" : "") + mm + ":" + ss;
  }

  function initPlayer(player) {
    var video = player.querySelector("video");
    if (!video || player.getAttribute("data-player-ready") === "true") {
      return;
    }
    player.setAttribute("data-player-ready", "true");
    player.insertAdjacentHTML("beforeend", CONTROLS_HTML);

    video.removeAttribute("controls");
    video.setAttribute("tabindex", "0");

    var titleEl = player.querySelector(".player__title");
    var progress = player.querySelector(".player-progress");
    var timeEl = player.querySelector(".player-time");
    var volumeRange = player.querySelector(".player-volume");
    var errorEl = player.querySelector("[data-player-error]");
    var rateBtn = player.querySelector(".player-btn--rate");
    var pipBtn = player.querySelector(".player-btn--pip");
    var fullscreenBtn = player.querySelector(".player-btn--fullscreen");
    var seeking = false;
    var lastVolume = 1;
    var speeds = [1, 1.25, 1.5, 2, 0.75];
    var speedIndex = 0;

    function setTitle(title, sub) {
      titleEl.textContent = "";
      if (!title && !sub) {
        titleEl.hidden = true;
        return;
      }
      titleEl.hidden = false;
      if (title) {
        var strong = document.createElement("strong");
        strong.textContent = title;
        titleEl.appendChild(strong);
      }
      if (sub) {
        var small = document.createElement("small");
        small.textContent = sub;
        titleEl.appendChild(small);
      }
    }

    setTitle(player.getAttribute("data-player-title") || "", player.getAttribute("data-player-sub") || "");

    function updatePlayLabels() {
      var playing = !video.paused && !video.ended;
      player.querySelectorAll('[data-player-action="toggle"]').forEach(function (btn) {
        btn.setAttribute("aria-label", playing ? "暂停视频" : "播放视频");
      });
    }

    function updateTimeline() {
      var duration = isFinite(video.duration) ? video.duration : 0;
      var current = video.currentTime || 0;
      var pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
      if (!seeking) {
        progress.value = String(pct);
      }
      progress.style.setProperty("--progress", pct + "%");
      progress.setAttribute("aria-valuetext", formatTime(current) + " / " + formatTime(duration));
      timeEl.textContent = formatTime(current) + " / " + formatTime(duration);
    }

    function updateVolumeUI() {
      var muted = video.muted || video.volume === 0;
      player.classList.toggle("is-muted", muted);
      var value = muted ? 0 : video.volume;
      volumeRange.value = String(value);
      volumeRange.style.setProperty("--progress", value * 100 + "%");
      var muteBtn = player.querySelector('[data-player-action="mute"]');
      if (muteBtn) {
        muteBtn.setAttribute("aria-label", muted ? "取消静音" : "静音");
      }
    }

    function showError() {
      player.classList.add("has-error");
      player.classList.remove("is-playing");
      errorEl.hidden = false;
    }

    function clearError() {
      player.classList.remove("has-error");
      errorEl.hidden = true;
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        if (player.classList.contains("has-error")) {
          clearError();
          video.load();
        }
        var promise = video.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(function () {});
        }
      } else {
        video.pause();
      }
    }

    function toggleMute() {
      if (video.muted || video.volume === 0) {
        video.muted = false;
        if (video.volume === 0) {
          video.volume = lastVolume || 0.6;
        }
      } else {
        lastVolume = video.volume;
        video.muted = true;
      }
    }

    function cycleRate() {
      speedIndex = (speedIndex + 1) % speeds.length;
      var rate = speeds[speedIndex];
      video.playbackRate = rate;
      rateBtn.textContent = rate + "×";
      rateBtn.setAttribute("aria-label", "播放速度：" + rate + " 倍速");
    }

    function toggleFullscreen() {
      var fsElement = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsElement) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          exit.call(document);
        }
        return;
      }
      if (player.requestFullscreen) {
        player.requestFullscreen().catch(function () {});
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    }

    function togglePip() {
      if (!(document.pictureInPictureEnabled && video.requestPictureInPicture)) {
        return;
      }
      if (document.pictureInPictureElement === video) {
        document.exitPictureInPicture();
      } else {
        video.requestPictureInPicture().catch(function () {});
      }
    }

    // 播放器整体点击代理（按钮）
    player.addEventListener("click", function (event) {
      var actionEl = event.target.closest ? event.target.closest("[data-player-action]") : null;
      if (!actionEl) {
        return;
      }
      var action = actionEl.getAttribute("data-player-action");
      if (action === "toggle") {
        togglePlay();
      } else if (action === "mute") {
        toggleMute();
      } else if (action === "rate") {
        cycleRate();
      } else if (action === "pip") {
        togglePip();
      } else if (action === "fullscreen") {
        toggleFullscreen();
      }
    });

    // 点击画面播放/暂停
    video.addEventListener("click", togglePlay);

    // 进度条
    progress.addEventListener("pointerdown", function () {
      seeking = true;
    });
    document.addEventListener("pointerup", function () {
      seeking = false;
    });
    progress.addEventListener("input", function () {
      if (video.duration) {
        video.currentTime = (parseFloat(progress.value) / 100) * video.duration;
      }
      updateTimeline();
    });
    progress.addEventListener("change", function () {
      seeking = false;
    });

    // 音量
    volumeRange.addEventListener("input", function () {
      video.volume = parseFloat(volumeRange.value);
      if (video.volume > 0) {
        video.muted = false;
      }
      updateVolumeUI();
    });

    // 视频事件
    video.addEventListener("loadedmetadata", function () {
      clearError();
      updateTimeline();
    });
    video.addEventListener("durationchange", updateTimeline);
    video.addEventListener("timeupdate", updateTimeline);
    video.addEventListener("canplay", clearError);
    video.addEventListener("play", function () {
      player.classList.add("is-playing");
      clearError();
      document.querySelectorAll("video").forEach(function (other) {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
      updatePlayLabels();
    });
    video.addEventListener("pause", function () {
      player.classList.remove("is-playing");
      updatePlayLabels();
    });
    video.addEventListener("ended", function () {
      player.classList.remove("is-playing");
      updatePlayLabels();
    });
    video.addEventListener("volumechange", updateVolumeUI);
    video.addEventListener("error", showError);

    document.addEventListener("fullscreenchange", function () {
      var fs = document.fullscreenElement === player;
      fullscreenBtn.setAttribute("aria-label", fs ? "退出全屏" : "全屏");
    });
    document.addEventListener("webkitfullscreenchange", function () {
      var fs = document.webkitFullscreenElement === player;
      fullscreenBtn.setAttribute("aria-label", fs ? "退出全屏" : "全屏");
    });

    // 键盘快捷键
    player.addEventListener("keydown", function (event) {
      var tag = (event.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "button" || tag === "a" || tag === "select" || tag === "textarea") {
        return;
      }
      if (event.key === " " || event.key === "k" || event.key === "K") {
        event.preventDefault();
        togglePlay();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - 5);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        video.currentTime = Math.min(video.duration || 0, video.currentTime + 5);
      } else if (event.key === "m" || event.key === "M") {
        toggleMute();
      } else if (event.key === "f" || event.key === "F") {
        toggleFullscreen();
      }
    });

    // 画中画支持检测
    if (!(document.pictureInPictureEnabled && typeof video.requestPictureInPicture === "function")) {
      pipBtn.hidden = true;
    }

    video.addEventListener("enterpictureinpicture", function () {
      pipBtn.setAttribute("aria-label", "退出画中画");
    });
    video.addEventListener("leavepictureinpicture", function () {
      pipBtn.setAttribute("aria-label", "画中画");
    });

    // 初始状态
    if (video.error) {
      showError();
    }
    progress.addEventListener("keydown", function () {
      seeking = false;
    });
    updateTimeline();
    updateVolumeUI();
    updatePlayLabels();

    // 首页视频选集
    var wrapper = player.closest(".video-main");
    var playlist = wrapper ? wrapper.querySelector(".player-playlist") : null;
    if (playlist) {
      var items = Array.prototype.slice.call(playlist.querySelectorAll(".playlist-item"));

      function activate(btn) {
        items.forEach(function (item) {
          var active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }

      function loadFromButton(btn, autoplay) {
        var src = btn.getAttribute("data-video-src");
        var poster = btn.getAttribute("data-video-poster");
        var title = btn.getAttribute("data-video-title") || "";
        var sub = btn.getAttribute("data-video-sub") || "";
        activate(btn);
        setTitle(title, sub);
        player.setAttribute("data-player-title", title);
        player.setAttribute("data-player-sub", sub);

        if (src && video.getAttribute("src") !== src) {
          video.pause();
          player.classList.remove("is-playing", "has-error");
          errorEl.hidden = true;
          video.setAttribute("src", src);
          if (poster) {
            video.setAttribute("poster", poster);
          }
          video.load();
          video.playbackRate = speeds[speedIndex];
          updateTimeline();
        }

        if (autoplay) {
          var promise = video.play();
          if (promise && typeof promise.catch === "function") {
            promise.catch(function () {});
          }
        }
      }

      var initial = playlist.querySelector(".playlist-item.is-active") || items[0];
      if (initial) {
        activate(initial);
        setTitle(
          initial.getAttribute("data-video-title") || "",
          initial.getAttribute("data-video-sub") || ""
        );
        player.setAttribute("data-player-title", initial.getAttribute("data-video-title") || "");
        player.setAttribute("data-player-sub", initial.getAttribute("data-video-sub") || "");
      }

      items.forEach(function (btn) {
        btn.addEventListener("click", function () {
          loadFromButton(btn, true);
        });
      });
    }
  }

  document.querySelectorAll("[data-player]").forEach(initPlayer);
})();
