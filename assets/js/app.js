/* Vaikunth Moksha — site behaviour. All facts come from /config.js (window.VM_CONFIG).
   Trestelo widget plug-in lives here: enable it in config.js, nothing else changes. */
(function () {
  var C = window.VM_CONFIG || {};
  var inr = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var waMsg = function (key) {
    var t = (C.whatsappMessages && C.whatsappMessages[key]) || (C.whatsappMessages || {}).default || "";
    return t.replace("{city}", C.cityServed || "");
  };
  var waLink = function (key) {
    var num = (C.whatsappNumber || "").replace(/[^0-9]/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(waMsg(key));
  };

  /* ---------- Header, nav, footer, mobile bar (shared on every page) ---------- */
  var navItems = [
    ["packages", "Packages", "index.html#packages"],
    ["nri", "For NRI Families", "nri.html"],
    ["faiths", "All Faiths", "faiths.html"],
    ["how", "How It Works", "index.html#how-it-works"],
    ["seva", "Seva Fund", "seva.html"],
    ["learn", "Learn", "learn.html"],
    ["contact", "Contact", "contact.html"]
  ];
  var here = (location.pathname.split("/").pop() || "index.html");
  var BASE = location.pathname.indexOf("/learn/") > -1 ? "../" : "";
  var navHtml = navItems.map(function (n) {
    var active = (here === n[2] || (n[0] === "learn" && here.indexOf("learn") === 0)) ? ' aria-current="page"' : "";
    return '<li><a href="' + BASE + n[2] + '"' + active + ">" + n[1] + "</a></li>";
  }).join("");

  var diyaSvg = '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3c3 4 5 6.5 5 9.5a5 5 0 1 1-10 0C15 9.5 17 7 20 3z" fill="#d4af37"/><path d="M6 22h28c-1.5 6-6 10-14 10S7.5 28 6 22z" fill="#5C1A1B"/><circle cx="20" cy="17" r="2" fill="#fff3d6"/></svg>';

  document.querySelectorAll("[data-site-header]").forEach(function (el) {
    el.innerHTML =
      '<div class="top-bar"><div class="wrap top-bar-inner" style="padding-left:0;padding-right:0">' +
      '<span class="assist-badge"><i class="fa-solid fa-clock" aria-hidden="true"></i> 24x7 dignified assistance</span>' +
      '<span class="top-text">Serving ' + C.cityServed + ' — one call, everything arranged</span>' +
      '<div class="top-right"><div class="top-socials">' +
      '<a href="' + C.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>' +
      '<a href="' + C.youtube + '" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>' +
      '</div><a class="emergency-call" href="' + C.phoneHref + '"><i class="fa-solid fa-phone-volume" aria-hidden="true"></i> Emergency — Call 24x7</a></div>' +
      '</div></div>' +
      '<div class="header-sticky"><header class="site-header">' +
      '<div class="header-bar wrap" style="padding-left:0;padding-right:0">' +
      '<a class="logo" href="' + BASE + 'index.html">' + diyaSvg + '<span>Vaikunth Moksha<small>SEVA · SHANTI · SMRITI</small></span></a>' +
      '<div class="header-actions">' +
      '<a class="btn btn-call btn-sm" href="' + C.phoneHref + '"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call 24x7</a>' +
      '<a class="btn btn-wa btn-sm" data-wa="default" target="_blank" rel="noopener" href="' + waLink("default") + '"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" data-nav-toggle>Menu</button>' +
      "</div></div></header>" +
      '<nav class="main-nav" data-main-nav aria-label="Main"><ul>' + navHtml + "</ul></nav></div>";
  });

  document.querySelectorAll("[data-site-footer]").forEach(function (el) {
    el.innerHTML =
      '<footer class="site-footer"><div class="wrap footer-grid">' +
      "<div><h3>Vaikunth Moksha</h3><p>" + C.tagline + "</p><p>" + C.hours + ". Serving " + C.cityServed + ".</p>" +
      '<div class="footer-socials"><a href="' + C.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a><a href="' + C.youtube + '" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a></div></div>' +
      "<div><h3>Reach us</h3><p>Phone: <a href=\"" + C.phoneHref + "\">Call anytime, 24x7</a><br>" +
      'WhatsApp: <a target="_blank" rel="noopener" href="' + waLink("default") + '">message us</a><br>' +
      'Email: <a href="mailto:' + C.email + '">' + C.email + "</a></p></div>" +
      "<div><h3>Explore</h3><p>" + navItems.map(function (n) { return '<a href="' + BASE + n[2] + '">' + n[1] + "</a>"; }).join("<br>") + "</p></div>" +
      "<div><h3>Trust</h3><p><a href=\"" + BASE + "privacy.html\">Privacy</a><br><a href=\"" + BASE + "terms.html\">Terms</a><br>" +
      '<a href="' + BASE + 'refund.html">Advance &amp; Refund Policy</a></p>' +
      "<p class=\"small\">In an emergency, call — do not wait for a form.</p></div>" +
      "</div><div class=\"wrap\"><p class=\"small\">© <span data-year></span> Vaikunth Moksha Pvt. Ltd. (TODO: legal line). Prices are published on this site; municipal and crematorium fees are at actuals with receipt.</p></div></footer>" +
      '<nav class="mobile-bar" aria-label="Quick contact">' +
      '<a class="mb-call" href="' + C.phoneHref + '"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call</a>' +
      '<a class="mb-wa" data-wa="default" target="_blank" rel="noopener" href="' + waLink("default") + '"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>' +
      '</nav>';
  });

  /* ---------- Fill config-driven spots in page copy ---------- */
  document.querySelectorAll("[data-phone]").forEach(function (el) { el.setAttribute("href", C.phoneHref); if (el.hasAttribute("data-phone-text")) el.textContent = "24x7"; });
  document.querySelectorAll("[data-city]").forEach(function (el) { el.textContent = C.cityServed; });
  document.querySelectorAll("[data-address]").forEach(function (el) { el.textContent = C.address; });
  document.querySelectorAll("[data-wa]").forEach(function (el) { el.setAttribute("href", waLink(el.getAttribute("data-wa") || "default")); });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Packages (ONE data source: config.js) ---------- */
  var pkgHost = document.getElementById("packages-grid");
  if (pkgHost && C.packages) {
    pkgHost.innerHTML = C.packages.map(function (p) {
      return '<article class="card">' +
        (p.mostChosen ? '<span class="badge">Most families choose this</span>' : "") +
        "<h3>" + p.tier + " · " + p.sanskrit + "</h3>" +
        '<p class="price">' + (p.onwards ? inr(p.priceMinInr) + " onwards" : (p.priceMinInr === p.priceMaxInr ? inr(p.priceMinInr) + " fixed" : inr(p.priceMinInr) + " – " + inr(p.priceMaxInr))) + "</p>" +
        "<p><strong>Who it is for:</strong> " + p.whoFor + "</p>" +
        '<ul class="ticks">' + p.included.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>" +
        '<p class="small"><strong>Not included:</strong> ' + p.notIncluded.join("; ") + ".</p>" +
        "</article>";
    }).join("");
  }
  document.querySelectorAll("[data-at-actuals]").forEach(function (el) { el.textContent = C.atActualsNote; });

  /* ---------- Faiths ---------- */
  var faithHost = document.getElementById("faiths-grid");
  if (faithHost && C.faiths) {
    faithHost.innerHTML = C.faiths.map(function (f) {
      return '<article class="card" id="faith-' + f.id + '"><h3>' + f.name + "</h3>" +
        '<p class="small muted">' + f.variants + "</p>" +
        "<p><strong>What happens:</strong> " + f.happens + "</p>" +
        "<p><strong>Typical timing:</strong> " + f.timing + "</p>" +
        "<p><strong>Who leads:</strong> " + f.leads + "</p>" +
        "<p><strong>After the funeral:</strong> " + f.after + "</p>" +
        "<p><strong>What we arrange:</strong> " + f.weArrange + "</p></article>";
    }).join("");
  }
  var commHost = document.getElementById("communities-list");
  if (commHost && C.communities) {
    commHost.innerHTML = C.communities.map(function (c) { return "<li>" + c + "</li>"; }).join("");
  }

  /* ---------- FAQs ---------- */
  var faqHost = document.getElementById("faq-list");
  if (faqHost && C.faqs) {
    faqHost.innerHTML = C.faqs.map(function (f) {
      return "<details><summary>" + f.q + "</summary><p>" + f.a + "</p></details>";
    }).join("");
  }

  /* ---------- Seva counters (placeholder until real counts are published) ---------- */
  document.querySelectorAll("[data-seva-cases]").forEach(function (el) { el.textContent = C.sevaFund.casesFundedPlaceholder; });
  document.querySelectorAll("[data-seva-amount]").forEach(function (el) { el.textContent = inr(C.sevaFund.amountSpentInrPlaceholder); });
  document.querySelectorAll("[data-seva-per-case]").forEach(function (el) { el.textContent = inr(C.sevaFund.perCaseInr); });
  document.querySelectorAll("[data-seva-sponsor]").forEach(function (el) { el.textContent = inr(C.sevaFund.sponsorFarewellInr); });

  /* ---------- Mobile nav toggle ---------- */
  document.querySelectorAll("[data-nav-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nav = document.querySelector("[data-main-nav]");
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });


  /* ---------- Chat fullscreen drawer (Trestelo plugs into #trestelo-widget-mount inside it) ---------- */
  function aiChip(href, icon, label) {
    return '<a class="ai-chip" target="_blank" rel="noopener" href="' + href + '"><i class="fa-solid ' + icon + '" aria-hidden="true"></i> ' + label + "</a>";
  }
  var aiDrawerEl = document.createElement("div");
  aiDrawerEl.className = "ai-drawer";
  aiDrawerEl.setAttribute("aria-hidden", "true");
  aiDrawerEl.innerHTML =
    '<div class="ai-backdrop" data-ai-close></div>' +
    '<aside class="ai-panel" role="dialog" aria-modal="true" aria-labelledby="ai-drawer-title">' +
    '<div class="ai-head">' +
    '<div class="ai-head-brand">' + diyaSvg + '<h2 id="ai-drawer-title">Vaikunth Moksha<span>Chat with us — online now, replies in minutes</span></h2></div>' +
    '<button class="ai-close" type="button" data-ai-close aria-label="Close chat"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
    "</div>" +
    '<div class="ai-chat-body">' +
    '<div class="ai-msg ai-msg-bot"><p>Namaste, I’m the Vaikunth Moksha assistant. I’m sorry you’re here — I’ll help you get clear answers quickly, and a human coordinator can join anytime.</p><p><strong>Skip the phone queue:</strong> book here in under a minute — callback, prices, faith arrangements and help from abroad, all online.</p></div>' +
    '<div class="ai-chips">' +
    '<a class="ai-chip ai-chip-primary" href="' + waLink("callback") + '"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i> Book a callback now</a>' +
    aiChip(waLink("packages"), "fa-tag", "See package prices") +
    aiChip(waLink("faiths"), "fa-hands-praying", "Book for my faith") +
    aiChip(waLink("nri"), "fa-plane", "Booking from abroad") +
    aiChip(waLink("seva"), "fa-heart", "Sponsor a farewell") +
    aiChip(waLink("preplan"), "fa-book-open", "Pre-register my parents") +
    "</div></div>" +
    '<div class="ai-foot">' +
    '<p class="ai-foot-note">Preview assistant for now — our WhatsApp API number launches soon, and a human coordinator replies there today. Slots are confirmed personally, never promised here.</p>' +
    '<div class="ai-foot-btns">' +
    '<a class="btn btn-gold btn-sm" href="' + waLink("callback") + '"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i> Book online — 30 seconds</a>' +
    '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink("default") + '"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp us</a>' +
    "</div></div></aside>";
  document.body.appendChild(aiDrawerEl);
  var aiFab = document.createElement("button");
  aiFab.type = "button";
  aiFab.className = "ai-fab";
  aiFab.setAttribute("data-ask-ai", "");
  aiFab.setAttribute("aria-label", "Chat with us — book online");
  aiFab.setAttribute("aria-expanded", "false");
  aiFab.innerHTML = '<i class="fa-solid fa-comments" aria-hidden="true"></i><span class="ai-fab-dot" aria-hidden="true"></span>';
  document.body.appendChild(aiFab);
  function openAiDrawer() {
    aiDrawerEl.classList.add("open");
    aiDrawerEl.setAttribute("aria-hidden", "false");
    aiFab.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var c = aiDrawerEl.querySelector(".ai-close");
    if (c) c.focus();
    setTimeout(openTresteloPanel, reducedMotion ? 0 : 480);
  }
  function closeAiDrawer() {
    hideTresteloPanel();
    aiDrawerEl.classList.remove("open");
    aiDrawerEl.setAttribute("aria-hidden", "true");
    aiFab.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    aiFab.focus();
  }
  aiDrawerEl.querySelectorAll("[data-ai-close]").forEach(function (el) { el.addEventListener("click", closeAiDrawer); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && aiDrawerEl.classList.contains("open")) closeAiDrawer();
  });

  /* ---------- TRESTELO WIDGET (embed inside the chat drawer) ----------
     Config lives in config.js (trestelo). The widget script finds the
     [data-chat-widget-id] host inside the drawer
     and renders the chat; its panel is restyled below into our full-height drawer.
     The chat button opens the drawer; while disabled, the drawer offers WhatsApp. */
  var mount = document.getElementById("trestelo-widget-mount");
  var aiChatBody = aiDrawerEl.querySelector(".ai-chat-body");
  if (mount && aiChatBody) { mount.removeAttribute("aria-hidden"); aiChatBody.insertBefore(mount, aiChatBody.firstChild); }
  var tresteloReady = false;
  if (C.trestelo && C.trestelo.enabled && C.trestelo.widgetScriptUrl) {
    if (mount) {
      mount.classList.add("ai-widget-host");
      if (C.trestelo.widgetId) mount.dataset.chatWidgetId = C.trestelo.widgetId;
      if (C.trestelo.baseUrl) mount.dataset.baseUrl = C.trestelo.baseUrl;
      if (C.trestelo.theme) mount.dataset.theme = C.trestelo.theme;
      if (C.trestelo.launcherPosition) mount.dataset.launcherPosition = C.trestelo.launcherPosition;
      if (C.trestelo.title) mount.dataset.title = C.trestelo.title;
      if (C.trestelo.greeting) mount.dataset.greeting = C.trestelo.greeting;
      mount.style.setProperty("--tr-chat-primary", "#5C1A1B");
      mount.style.setProperty("--tr-chat-primary-hover", "#6B2226");
      mount.style.setProperty("--tr-chat-primary-fg", "#e5c158");
      mount.style.setProperty("--tr-chat-bg", "#ffffff");
      mount.style.setProperty("--tr-chat-fg", "#171b22");
      mount.style.setProperty("--tr-chat-muted-fg", "#5b6672");
      mount.style.setProperty("--tr-chat-border", "#e7e3d9");
      mount.style.setProperty("--tr-chat-surface", "#f0f6fc");
      mount.style.setProperty("--tr-chat-inbound-bg", "#fdf3df");
      mount.style.setProperty("--tr-chat-inbound-fg", "#171b22");
      mount.style.setProperty("--tr-chat-assistant-bg", "#f0f6fc");
      mount.style.setProperty("--tr-chat-assistant-fg", "#171b22");
      mount.style.setProperty("--tr-chat-font", '"Inter", system-ui, sans-serif');
    }
    var s = document.createElement("script");
    s.src = C.trestelo.widgetScriptUrl;
    s.async = true;
    s.defer = true;
    s.onload = function () { tresteloReady = true; };
    document.body.appendChild(s);
    (function watchTresteloPanel() {
      var hostEl = document.getElementById("trestelo-widget-mount");
      if (!hostEl || !hostEl.shadowRoot) { setTimeout(watchTresteloPanel, 400); return; }
      var sr = hostEl.shadowRoot;
      function applyPanelSize() {
        var panel = sr.querySelector(".tr-chat-panel");
        if (panel && !panel.style.width) styleTresteloPanel(panel);
      }
      applyPanelSize();
      new MutationObserver(applyPanelSize).observe(sr, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    })();
  }
  function tresteloPanelEl() {
    var host = document.getElementById("trestelo-widget-mount");
    return host && host.shadowRoot && host.shadowRoot.querySelector(".tr-chat-panel");
  }
  function styleTresteloPanel(panel) {
    panel.style.width = "min(480px, 100vw)";
    panel.style.height = "100dvh";
    panel.style.maxHeight = "100dvh";
    panel.style.top = "0";
    panel.style.right = "0";
    panel.style.bottom = "0";
    panel.style.left = "auto";
    panel.style.borderRadius = "0";
    panel.style.border = "none";
  }
  function openTresteloPanel() {
    var tries = 0;
    (function attempt() {
      try {
        var panel = tresteloPanelEl();
        if (panel) styleTresteloPanel(panel);
        if (panel && panel.classList.contains("tr-chat-panel--open")) {
          panel.style.display = "";
          return;
        }
        var host = document.getElementById("trestelo-widget-mount");
        var launcher = host && host.shadowRoot && host.shadowRoot.querySelector(".tr-chat-launcher");
        if (launcher) launcher.click();
      } catch (err) { console.error("Opening Trestelo panel failed", err); }
      if (++tries < 14) setTimeout(attempt, 350);
    })();
  }
  function hideTresteloPanel() {
    try {
      var panel = tresteloPanelEl();
      if (panel) panel.style.display = "none";
    } catch (err) { console.error("Hiding Trestelo panel failed", err); }
  }
  function openAskAi() { openAiDrawer(); }
  document.querySelectorAll("[data-ask-ai]").forEach(function (el) {
    el.addEventListener("click", openAskAi);
  });

  /* ---------- Services carousel (paged, responsive: 3 / 2 / 1 cards per view) ---------- */
  var svcRoot = document.querySelector("[data-services-carousel]");
  if (svcRoot) {
    var svcTrack = svcRoot.querySelector(".services-track");
    var svcViewport = svcRoot.querySelector(".services-viewport");
    var svcDotsHost = svcRoot.querySelector("[data-services-dots]");
    var svcPrev = svcRoot.querySelector("[data-services-prev]");
    var svcNext = svcRoot.querySelector("[data-services-next]");
    var svcPage = 0;
    function svcPerView() {
      var v = parseInt(window.getComputedStyle(svcRoot).getPropertyValue("--per"), 10);
      return v > 0 ? v : 1;
    }
    function svcPages() { return Math.max(1, Math.ceil(svcTrack.children.length / svcPerView())); }
    function svcGo(page) {
      var pages = svcPages();
      svcPage = ((page % pages) + pages) % pages;
      var w = svcViewport ? svcViewport.clientWidth : 0;
      svcTrack.style.transform = "translateX(" + (-svcPage * w) + "px)";
      Array.prototype.forEach.call(svcDotsHost.children, function (d, i2) { d.classList.toggle("is-active", i2 === svcPage); });
    }
    function svcBuildDots() {
      svcDotsHost.innerHTML = "";
      for (var i = 0; i < svcPages(); i++) {
        (function (idx) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "services-dot";
          b.setAttribute("aria-label", "Show services " + (idx * svcPerView() + 1) + " to " + Math.min(svcTrack.children.length, (idx + 1) * svcPerView()));
          b.addEventListener("click", function () { svcGo(idx); });
          svcDotsHost.appendChild(b);
        })(i);
      }
    }
    if (svcPrev) svcPrev.addEventListener("click", function () { svcGo(svcPage - 1); });
    if (svcNext) svcNext.addEventListener("click", function () { svcGo(svcPage + 1); });
    var svcResize = null;
    window.addEventListener("resize", function () {
      clearTimeout(svcResize);
      svcResize = setTimeout(function () { svcBuildDots(); svcGo(svcPage); }, 120);
    });
    svcBuildDots(); svcGo(0);
  }

  /* ---------- Motion: fading carousels (hero banner + galleries) ---------- */
  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  document.querySelectorAll("[data-carousel-root]").forEach(function (root) {
    var stage = root.querySelector("[data-carousel]");
    if (!stage) return;
    var slides = Array.prototype.slice.call(stage.querySelectorAll(".carousel-slide"));
    if (slides.length < 2) return;
    var dotsHost = root.querySelector("[data-carousel-dots]");
    var prevBtn = root.querySelector("[data-carousel-prev]");
    var nextBtn = root.querySelector("[data-carousel-next]");
    var idx = 0, timer = null, paused = false;
    var dots = slides.map(function (_, i) {
      if (!dotsHost) return null;
      var b = document.createElement("button");
      b.type = "button"; b.className = "carousel-dot";
      b.setAttribute("aria-label", "Show image " + (i + 1) + " of " + slides.length);
      b.addEventListener("click", function () { go(i); restart(); });
      dotsHost.appendChild(b);
      return b;
    });
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s2, i) {
        s2.classList.toggle("is-active", i === idx);
        s2.setAttribute("aria-hidden", i === idx ? "false" : "true");
      });
      dots.forEach(function (d, i) { if (d) d.classList.toggle("is-active", i === idx); });
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function restart() { stopTimer(); if (!reducedMotion && !paused) timer = setInterval(function () { go(idx + 1); }, 5500); }
    if (prevBtn) prevBtn.addEventListener("click", function () { go(idx - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(idx + 1); restart(); });
    root.addEventListener("mouseenter", function () { paused = true; stopTimer(); });
    root.addEventListener("mouseleave", function () { paused = false; restart(); });
    root.addEventListener("focusin", function () { paused = true; stopTimer(); });
    root.addEventListener("focusout", function () { paused = false; restart(); });
    go(0); restart();
  });

  /* ---------- Motion: scroll reveals ---------- */
  var revealEls = document.querySelectorAll(".section h2, .eyebrow, .card, .img-slot, .timeline li, .faq details, blockquote.pull");
  Array.prototype.forEach.call(revealEls, function (el, i) {
    el.setAttribute("data-reveal", "");
    el.style.transitionDelay = ((i % 3) * 90) + "ms";
  });
  if (reducedMotion || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("inview"); });
  } else {
    var revealIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("inview"); revealIo.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(revealEls, function (el) { revealIo.observe(el); });
  }

  /* ---------- Motion: animated counters (config values; 0 placeholders stay put) ---------- */
  function animateCount(el, target, prefix) {
    if (!target || !("requestAnimationFrame" in window) || reducedMotion) return;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = prefix + val.toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll("[data-seva-cases]").forEach(function (el) {
    animateCount(el, parseInt(el.textContent.replace(/[^0-9]/g, ""), 10) || 0, "");
  });
  document.querySelectorAll("[data-seva-amount]").forEach(function (el) {
    animateCount(el, parseInt(el.textContent.replace(/[^0-9]/g, ""), 10) || 0, "₹");
  });

})();
