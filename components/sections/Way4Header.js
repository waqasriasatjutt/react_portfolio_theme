(function () {
  function init(root) {
    if (!root || root.__w4hReady) return;
    root.__w4hReady = true;
    var burger = root.querySelector(".w4-burger");
    var nav = root.querySelector(".w4-nav");
    if (burger && nav) {
      burger.addEventListener("click", function () {
        burger.classList.toggle("is-open");
        nav.classList.toggle("is-open");
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          burger.classList.remove("is-open");
          nav.classList.remove("is-open");
        });
      });
    }
  }
  function boot() { document.querySelectorAll(".w4-header").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
  setTimeout(boot, 200); setTimeout(boot, 1200);
})();
