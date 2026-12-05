(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* Scroll reveals: each block rises once, never replays ------------------ */
  var reveals = document.querySelectorAll(".reveal");
  if (hasIO && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* Tagline: words go from muted to full colour one at a time ------------- */
  var tagline = document.querySelector("[data-words]");
  if (tagline) {
    var raw = tagline.textContent.trim().split(/\s+/);
    tagline.textContent = "";
    var words = raw.map(function (w, i) {
      var span = document.createElement("span");
      span.className = "word";
      span.textContent = w;
      tagline.appendChild(span);
      if (i < raw.length - 1) tagline.appendChild(document.createTextNode(" "));
      return span;
    });

    if (hasIO && !reduceMotion) {
      var wordObserver = new IntersectionObserver(
        function (entries) {
          var batch = 0;
          entries
            .filter(function (e) {
              return e.isIntersecting;
            })
            .sort(function (a, b) {
              return words.indexOf(a.target) - words.indexOf(b.target);
            })
            .forEach(function (entry) {
              entry.target.style.transitionDelay = Math.min(batch * 40, 400) + "ms";
              entry.target.classList.add("on");
              wordObserver.unobserve(entry.target);
              batch += 1;
            });
        },
        { threshold: 0, rootMargin: "0px 0px -35% 0px" }
      );
      words.forEach(function (w) {
        wordObserver.observe(w);
      });
    } else {
      words.forEach(function (w) {
        w.classList.add("on");
      });
    }
  }

  /* Mobile menu ------------------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("menu-panel");

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    panel.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) {
      panel.removeAttribute("inert");
    } else {
      panel.setAttribute("inert", "");
    }
  }

  if (toggle && panel) {
    panel.setAttribute("inert", "");
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* Current section in the navigation -------------------------------------- */
  var navLinks = document.querySelectorAll("[data-nav]");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href").replace("#", "");
    var el = document.getElementById(id);
    if (el && sections.indexOf(el) === -1) sections.push(el);
  });

  if (hasIO && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === "#" + id) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });
  }

  /* Copy email with calm confirmation and a specific error ----------------- */
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3200);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () {
            showToast("Email address copied");
          },
          function () {
            showToast("Copy failed. Select the address and copy it manually.");
          }
        );
      } else {
        showToast("Copy failed. Select the address and copy it manually.");
      }
    });
  });
})();
