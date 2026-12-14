// The nav marks the section you are reading. Nothing else moves.
(function () {
  if (!("IntersectionObserver" in window)) return;
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll(".top nav a"), function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var a = links[e.target.id];
      if (!a || !e.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
      a.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { spy.observe(s); });
})();
