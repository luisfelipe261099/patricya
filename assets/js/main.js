/* Patrícya Assunção — interações e animações de entrada */
(function () {
  "use strict";

  /* ---- ano no rodapé ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- header: muda ao rolar ---- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 40) nav.classList.add("is-stuck");
    else nav.classList.remove("is-stuck");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- menu mobile ---- */
  var burger = document.getElementById("burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav__links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- reveal on load (hero) + on scroll ---- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // index nos itens da lista de avaliação (stagger)
  document.querySelectorAll(".assess__list li[data-reveal]").forEach(function (li, i) {
    li.style.setProperty("--i", i);
  });

  if (prefersReduced || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal,[data-reveal]").forEach(function (el) {
      el.classList.add("in");
    });
    return;
  }

  // hero revela no carregamento
  window.requestAnimationFrame(function () {
    document.querySelectorAll(".hero .reveal").forEach(function (el) {
      el.classList.add("in");
    });
  });

  // demais elementos no scroll
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    io.observe(el);
  });

  /* ---- parallax suave no divã do hero ---- */
  var couch = document.querySelector(".hero__couch");
  if (couch) {
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var offset = window.scrollY * 0.08;
          couch.style.transform =
            "translate(-50%, calc(-46% + " + offset + "px))";
          ticking = false;
        });
      },
      { passive: true }
    );
  }
})();
