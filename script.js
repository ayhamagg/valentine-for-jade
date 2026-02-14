(function () {
  'use strict';

  // --- Intersection Observer: fade/slide in when section is in view ---
  var scrollSections = document.querySelectorAll('.scroll-section');
  var observerOptions = { root: null, rootMargin: '0px', threshold: 0.25 };
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, observerOptions);

  scrollSections.forEach(function (section) {
    observer.observe(section);
  });
  // Hero in view on load
  if (scrollSections.length) {
    var first = scrollSections[0].getBoundingClientRect();
    if (first.top < window.innerHeight) scrollSections[0].classList.add('in-view');
  }

  // --- Music: start on first user interaction (browsers block autoplay until then) ---
  var audio = document.getElementById('bgMusic');
  var musicStarted = false;
  function startMusic() {
    if (!musicStarted && audio) {
      musicStarted = true;
      audio.play().catch(function () {});
    }
  }
  window.addEventListener('scroll', startMusic, { once: true, passive: true });
  window.addEventListener('touchstart', startMusic, { once: true, passive: true });
  window.addEventListener('keydown', startMusic, { once: true });
  document.addEventListener('click', startMusic, { once: true });

  // --- Music trigger button: toggle play/pause and update icon state ---
  var musicBtn = document.getElementById('musicTrigger');
  function setMusicButtonState(playing) {
    if (musicBtn) {
      musicBtn.classList.toggle('playing', playing);
      musicBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    }
  }
  if (audio && musicBtn) {
    musicBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (audio.paused) {
        startMusic();
        setMusicButtonState(true);
      } else {
        audio.pause();
        setMusicButtonState(false);
      }
    });
    audio.addEventListener('play', function () { setMusicButtonState(true); });
    audio.addEventListener('pause', function () { setMusicButtonState(false); });
  }

  // --- Floating characters: giggle on click ---
  document.querySelectorAll('[data-giggle]').forEach(function (el) {
    el.addEventListener('click', function () {
      this.classList.remove('giggle');
      void this.offsetWidth;
      this.classList.add('giggle');
      setTimeout(function () { el.classList.remove('giggle'); }, 500);
    });
  });

  // --- Reveal cards ---
  var revealed = {};
  document.querySelectorAll('.reveal-card').forEach(function (card, i) {
    card.addEventListener('click', function () {
      if (this.classList.contains('revealed')) return;
      this.classList.add('revealed');
      var msg = document.querySelector('.reveal-msg[data-msg="' + i + '"]');
      if (msg) {
        document.querySelectorAll('.reveal-msg').forEach(function (m) { m.classList.remove('visible'); });
        msg.classList.add('visible');
      }
    });
  });

  // --- Quiz: allow multiple wrong clicks until correct; lock only when right answer clicked ---
  function setupQuiz(container) {
    var options = container.querySelectorAll('.quiz-opt');
    var feedback = container.querySelector('.quiz-feedback');
    if (!feedback) return;
    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        if (container.dataset.answered === '1') return;
        var isCorrect = opt.hasAttribute('data-correct');
        if (isCorrect) {
          container.dataset.answered = '1';
          opt.classList.add('correct');
          feedback.hidden = false;
          feedback.textContent = 'Yessss my babyyy 💕';
          feedback.classList.remove('wrong-msg');
          options.forEach(function (o) {
            o.style.pointerEvents = 'none';
            if (o.hasAttribute('data-correct')) o.classList.add('correct');
            else o.classList.add('wrong');
          });
        } else {
          var wrongCount = parseInt(container.dataset.wrongCount || '0', 10) + 1;
          container.dataset.wrongCount = wrongCount;
          opt.classList.add('wrong');
          feedback.hidden = false;
          feedback.classList.add('wrong-msg');
          feedback.textContent = wrongCount === 1 ? 'Nope wrong answer' : 'Bruh...use your brain';
        }
      });
    });
  }
  document.querySelectorAll('.quiz-box').forEach(setupQuiz);

  // --- Pause video when not in view (optional, saves resources) ---
  var videoPanels = document.querySelectorAll('[data-bg="video"]');
  var videoObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target.querySelector('.bg-video');
      if (!video) return;
      if (entry.isIntersecting) {
        video.play().catch(function () {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.25 });
  videoPanels.forEach(function (panel) { videoObserver.observe(panel); });

  // --- Parallax: gentle vertical movement on image panels only (dreamy vibe) ---
  var parallaxLayers = document.querySelectorAll('.panel[data-bg="image"] .parallax-bg');
  var ticking = false;
  function updateParallax() {
    parallaxLayers.forEach(function (bg) {
      var panel = bg.closest('.panel');
      if (!panel) return;
      var rect = panel.getBoundingClientRect();
      var offset = rect.top * 0.12;
      bg.style.transform = 'translateY(' + offset + 'px)';
    });
    ticking = false;
  }
  function onParallaxScroll() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }
  window.addEventListener('scroll', onParallaxScroll, { passive: true });
  updateParallax();
})();

// Dreamy parallax
const panels = document.querySelectorAll(".panel");

window.addEventListener("scroll", () => {
  panels.forEach(panel => {
    const bg = panel.querySelector(".parallax-bg");
    if (!bg) return;

    const rect = panel.getBoundingClientRect();
    const offset = rect.top * 0.15;

    bg.style.transform = `translateY(${offset}px)`;
  });
});
const music = document.getElementById("bgMusic");
let musicStarted = false;

window.addEventListener("scroll", () => {
  if (!musicStarted) {
    music.play().catch(() => {});
    musicStarted = true;
  }
}, { once: true });