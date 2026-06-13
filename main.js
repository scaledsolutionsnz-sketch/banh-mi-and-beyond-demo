/* Banh Mi and Beyond — interactions */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Intro overlay
  window.addEventListener("load", function () {
    var intro = document.querySelector(".intro");
    if (intro) {
      setTimeout(function () { intro.classList.add("gone"); }, reduce ? 100 : 1300);
    }
  });

  // Nav scroll state
  var nav = document.querySelector(".nav");
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () { links.classList.toggle("open"); });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  // Hero rotating slides
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".hero-dots button"));
  if (slides.length > 1) {
    var i = 0, timer = null;
    function go(n) {
      slides[i].classList.remove("active");
      if (dots[i]) dots[i].classList.remove("on");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("active");
      if (dots[i]) dots[i].classList.add("on");
    }
    function start() {
      if (reduce) return;
      timer = setInterval(function () { go(i + 1); }, 6000);
    }
    dots.forEach(function (d, idx) {
      d.addEventListener("click", function () {
        go(idx); clearInterval(timer); start();
      });
    });
    start();
  }

  // Reveal on scroll
  var revs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { io.observe(el); });
  } else {
    revs.forEach(function (el) { el.classList.add("in"); });
  }

  // Footer year
  var y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();
})();
