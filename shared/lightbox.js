/* Click any content image to enlarge it full screen.
   Shared across the landing page and case studies. Skips images that are
   links (they should navigate) and small brand/UI logos. */
(function () {
  "use strict";

  // Images we never want to zoom: logos, nav/footer marks, UI chrome.
  var SKIP = ".logo-tile, .worked-row, .journey-logo, .model-chip, .p-header, .p-foot, .rail, .lightbox";

  var imgs = [].slice.call(document.querySelectorAll("img")).filter(function (img) {
    return !img.closest("a") && !img.closest(SKIP);
  });
  if (!imgs.length) return;

  // Build the overlay once.
  var overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Enlarged image");

  var big = document.createElement("img");
  big.alt = "";

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lightbox-close";
  closeBtn.setAttribute("aria-label", "Close");
  closeBtn.innerHTML = "&times;";

  overlay.appendChild(big);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  var lastFocus = null;

  function open(img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || "";
    overlay.classList.add("open");
    document.body.classList.add("lightbox-open");
    lastFocus = document.activeElement;
    closeBtn.focus();
  }

  function close() {
    overlay.classList.remove("open");
    document.body.classList.remove("lightbox-open");
    big.removeAttribute("src");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  overlay.addEventListener("click", function (e) {
    // Click the backdrop or close button (not the image itself) to dismiss.
    if (e.target === overlay || e.target === closeBtn) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });

  imgs.forEach(function (img) {
    img.classList.add("zoomable");
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");
    if (!img.getAttribute("aria-label")) {
      img.setAttribute("aria-label", "Enlarge image" + (img.alt ? ": " + img.alt : ""));
    }
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
    });
  });
})();
