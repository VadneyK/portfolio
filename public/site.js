// The nav marks the section you are reading, and the verse demo lights up matching words.
// Scroll and load motion is CSS only (style.css).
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

(function () {
  var box = document.getElementById("try-a-verse");
  if (!box) return;
  var words = Array.prototype.slice.call(box.querySelectorAll(".w"));
  var gloss = box.querySelector(".gloss");
  var pinned = null;
  function show(g) {
    words.forEach(function (w) {
      var on = !!g && w.getAttribute("data-g") === g;
      w.classList.toggle("on", on);
      w.setAttribute("aria-pressed", on && g === pinned ? "true" : "false");
    });
    gloss.textContent = g ? box.getAttribute("data-" + g) : box.getAttribute("data-idle");
  }
  words.forEach(function (w) {
    var g = w.getAttribute("data-g");
    w.setAttribute("aria-pressed", "false");
    w.addEventListener("click", function () { pinned = pinned === g ? null : g; show(pinned); });
    w.addEventListener("mouseenter", function () { show(g); });
    w.addEventListener("mouseleave", function () { show(pinned); });
    w.addEventListener("focus", function () { show(g); });
    w.addEventListener("blur", function () { show(pinned); });
  });
})();
