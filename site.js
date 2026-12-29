(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  function setOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  var config = window.SITE_CONFIG || {};
  var raw = String(config.demoPhone || "").trim();
  var digits = raw.replace(/\D/g, "");
  var isPlaceholder = !raw || /^placeholder$/i.test(raw) || digits.length < 10;
  var section = document.getElementById("live-demo");
  var navLink = document.querySelector("[data-demo-nav]");

  if (!section || isPlaceholder) {
    if (section) section.hidden = true;
    if (navLink) navLink.hidden = true;
    return;
  }

  var display = formatPhone(digits);
  var tel = digits.length === 10 ? "+1" + digits : "+" + digits;
  section.hidden = false;
  if (navLink) navLink.hidden = false;

  var numberEl = document.getElementById("demo-number");
  var callLink = document.getElementById("demo-call-link");
  if (numberEl) numberEl.textContent = display;
  if (callLink) {
    callLink.href = "tel:" + tel;
    callLink.textContent = "Call " + display;
  }

  function formatPhone(value) {
    if (value.length === 11 && value.charAt(0) === "1") value = value.slice(1);
    if (value.length === 10) {
      return "(" + value.slice(0, 3) + ") " + value.slice(3, 6) + "-" + value.slice(6);
    }
    return raw;
  }
})();
