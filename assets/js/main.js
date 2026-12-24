/* EasyPrepa — menus and the gear motif */
(function () {
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");
  var mnav = document.getElementById("mnav");

  function closeMenus(except) {
    if (!nav) return;
    nav.querySelectorAll(".dd button").forEach(function (b) {
      if (b !== except) {
        b.setAttribute("aria-expanded", "false");
        b.nextElementSibling.hidden = true;
      }
    });
  }

  if (nav) {
    nav.addEventListener("click", function (e) {
      var b = e.target.closest(".dd button");
      if (!b) return;
      var open = b.getAttribute("aria-expanded") === "true";
      closeMenus(b);
      b.setAttribute("aria-expanded", String(!open));
      var menu = b.nextElementSibling;
      menu.hidden = open;
      if (!open) {
        // Left edge always under the button's left edge; on a narrow window the menu gets narrower instead of moving.
        menu.style.minWidth = menu.style.maxWidth = "";
        var r = menu.getBoundingClientRect();
        var over = r.right - (document.documentElement.clientWidth - 16);
        if (over > 0) menu.style.minWidth = menu.style.maxWidth = Math.max(200, r.width - over) + "px";
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".dd")) closeMenus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var opened = nav.querySelector('.dd button[aria-expanded="true"]');
      closeMenus();
      if (opened) opened.focus();
    });
  }

  if (burger && mnav) {
    var setMnav = function (opening) {
      mnav.hidden = !opening;
      burger.setAttribute("aria-expanded", String(opening));
      burger.textContent = opening ? burger.dataset.close : burger.dataset.open;
    };
    burger.addEventListener("click", function () { setMnav(mnav.hidden); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mnav.hidden) { setMnav(false); burger.focus(); }
    });
  }

  /* Part tags of the concours pages: their bubble shows while the tag has the focus (tap on a phone). A tap elsewhere,
     or Escape, closes it (Safari on iPhone keeps the focus when the tap lands on plain text). */
  function closeTip(e) {
    var a = document.activeElement;
    if (a && a.matches && a.matches(".chaps li") && (e.type === "keydown" ? e.key === "Escape" : !a.contains(e.target))) a.blur();
  }
  document.addEventListener("touchstart", closeTip, { passive: true });
  document.addEventListener("keydown", closeTip);

  /* The gear turns slowly as the page scrolls. Recent browsers do it from the stylesheet (animation-timeline), without this script. */
  var gears = document.querySelectorAll(".spin");
  if (!gears.length || (window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()")) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ticking = false;
  function turn() {
    var a = (window.scrollY * 0.06).toFixed(2);
    gears.forEach(function (g) { g.style.transform = "rotate(" + a + "deg)"; });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(turn); }
  }, { passive: true });
})();
