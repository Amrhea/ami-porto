/* ============================================================================
   SINGLE-PAGE PORTFOLIO INTERACTIONS & RENDERING (js/app.js)
   Reads centralized data from window.PORTFOLIO (js/content.js).
   ============================================================================ */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO || {};
  var OWNER = DATA.owner || {};
  var lastModalTrigger = null;

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  function hasWebGL() {
    try {
      var canvas = document.createElement("canvas");
      return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch (e) {
      return false;
    }
  }

  /* ---------- Minimal Line Icons ---------- */
  var ICONS = {
    art:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 21 8v8l-9 5-9-5V8l9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    uiux:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg>',
    gamedev:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="15.5" cy="11.5" r="0.9" fill="currentColor"/><circle cx="17.8" cy="13.5" r="0.9" fill="currentColor"/></svg>',
    blender:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="13.5" r="5.5"/><circle cx="13.5" cy="13.5" r="2"/><path d="M10.5 8.8 5 5M8.5 12H3M9.5 16.5 5 19.5"/></svg>',
    pm:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/></svg>'
  };

  var CONTRIB_ICONS = {
    "3d-artist": ICONS.art,
    "ui-ux-designer": ICONS.uiux,
    "game-designer": ICONS.gamedev,
    "project-manager": ICONS.pm
  };

  /* ---------- SECTION 01: SINGLE-PAGE NAVIGATION BAR ---------- */
  var NAV_ITEMS = [
    { key: "home", label: "Home", href: "#home" },
    { key: "profile", label: "Profile", href: "#profile" },
    { key: "artwork", label: "3D Art", href: "#artwork" },
    { key: "projects", label: "Game Projects", href: "#projects" },
    { key: "contact", label: "Contact", href: "#contact" }
  ];

  function setActiveNav(sectionId) {
    $$("[data-nav-link]").forEach(function (link) {
      var isMatch = link.getAttribute("data-nav-link") === sectionId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function renderHeader() {
    var header = $("#site-header");
    if (!header) return;

    var desktopLinks = NAV_ITEMS.map(function (item, idx) {
      var activeAttr = idx === 0 ? ' class="site-nav__link is-active" aria-current="location"' : ' class="site-nav__link"';
      return (
        '<li><a data-nav-link="' + item.key + '" href="' + item.href + '"' + activeAttr + ">" +
          esc(item.label) +
        "</a></li>"
      );
    }).join("");

    var mobileLinks = NAV_ITEMS.map(function (item, idx) {
      var activeAttr = idx === 0 ? ' class="is-active" aria-current="location"' : "";
      return (
        '<li><a data-nav-link="' + item.key + '" href="' + item.href + '"' + activeAttr + ">" +
          esc(item.label) +
        "</a></li>"
      );
    }).join("");

    header.innerHTML =
      '<div class="container site-header__inner">' +
        '<a class="brand" href="#home" aria-label="' + esc(OWNER.name || "Amirul") + ' — Home">' +
          '<span class="brand__text">' + esc(OWNER.shortName || "Amirul") + "</span>" +
        "</a>" +
        '<nav class="site-nav" aria-label="Primary navigation">' +
          '<ul class="site-nav__list">' + desktopLinks + "</ul>" +
        "</nav>" +
        '<a class="btn btn--primary btn--sm header-cta" href="#contact">Contact</a>' +
        '<button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle navigation menu">' +
          '<span class="nav-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
        "</button>" +
      "</div>" +
      '<div class="mobile-nav" id="mobile-nav" hidden>' +
        '<div class="container">' +
          '<nav aria-label="Mobile navigation">' +
            '<ul class="mobile-nav__list">' + mobileLinks + "</ul>" +
          "</nav>" +
          '<a class="btn btn--primary mobile-nav__cta" href="#contact">Contact Me</a>' +
        "</div>" +
      "</div>";

    var toggle = $("#nav-toggle", header);
    var drawer = $("#mobile-nav", header);

    function setMenuOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
      setMenuOpen(drawer.hidden);
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && !drawer.hidden) {
        setMenuOpen(false);
      }
    });

    /* Scroll-spy to highlight the active section while scrolling */
    if ("IntersectionObserver" in window) {
      var sectionIds = NAV_ITEMS.map(function (item) { return item.key; });
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      sectionIds.forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec) observer.observe(sec);
      });
    }
  }

  /* ---------- SECTION 02: HERO ---------- */
  function renderHero() {
    var hero = DATA.hero;
    if (!hero || !$("#hero-heading")) return;

    var eyebrowEl = $("#hero-eyebrow");
    if (eyebrowEl) eyebrowEl.textContent = hero.eyebrow || "";
    $("#hero-heading").textContent = hero.heading || "";
    $("#hero-title").textContent = hero.title || "";
    $("#hero-description").textContent = hero.description || "";

    var primaryCta = $("#hero-primary-cta");
    if (primaryCta && hero.primaryCta) {
      primaryCta.href = hero.primaryCta.href || "#artwork";
      primaryCta.innerHTML = esc(hero.primaryCta.label) + ' <span aria-hidden="true">↓</span>';
    }

    var secondaryCta = $("#hero-secondary-cta");
    if (secondaryCta && hero.secondaryCta) {
      secondaryCta.href = hero.secondaryCta.href || "#projects";
      secondaryCta.textContent = hero.secondaryCta.label;
    }

    var locationEl = $("#hero-location");
    if (locationEl && OWNER.location) locationEl.textContent = OWNER.location;

    var toolEl = $("#hero-tool");
    if (toolEl && OWNER.primarySoftware) {
      toolEl.textContent = "Primary Tool: " + OWNER.primarySoftware;
    }
  }

  /* ---------- SECTION 03: CREATIVE FOCUS & COMPACT PROFILE ---------- */
  function renderFocusStrip() {
    var list = $("#focus-strip-list");
    if (!list) return;

    var strip = DATA.focusStrip || {};
    var labelEl = $("#focus-strip-label");
    if (labelEl && strip.label) labelEl.textContent = strip.label;

    var toneClasses = ["", "focus-pill--green", "focus-pill--yellow", ""];
    list.innerHTML = (strip.items || [])
      .map(function (item, idx) {
        var icon = ICONS[item.id] || ICONS.art;
        var tone = toneClasses[idx % toneClasses.length];
        return (
          '<li class="focus-pill ' + tone + '">' +
            '<span class="focus-pill__icon" aria-hidden="true">' + icon + "</span>" +
            "<span>" + esc(item.label) + "</span>" +
          "</li>"
        );
      })
      .join("");

    var summary = $("#profile-summary");
    if (summary) {
      summary.innerHTML =
        "<p>" +
          esc(OWNER.name || "Amirul") + " · " + esc(OWNER.location || "Surabaya, Indonesia") +
          " — Developing skills as a 3D Artist for games using " + esc(OWNER.primarySoftware || "Blender") +
          ", with additional experience in UI/UX Design, Game Design, and Project Management." +
        "</p>";
    }
  }

  /* ---------- SECTION 04: FEATURED 3D ARTWORK ---------- */
  function isModelArtwork(art) {
    return art.type === "model" || Boolean(art.model);
  }

  function renderFeaturedArtwork() {
    var grid = $("#featured-artwork-grid");
    if (!grid) return;

    var items = (DATA.artworks || []).slice(0, 4);
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state"><p>3D artwork entries will appear here once added in js/content.js.</p></div>';
      return;
    }

    grid.innerHTML = items
      .map(function (art, index) {
        var isModel = isModelArtwork(art);
        var isFeatured = Boolean(art.featured);
        var tagClass = isFeatured ? "tag--yellow" : isModel ? "tag--blue" : "tag--green";
        var cardClass = "art-card" + (isFeatured ? " art-card--featured" : "");
        var mediaHtml = "";

        if (isModel) {
          var posterAttr = art.poster ? ' poster="' + esc(art.poster) + '"' : "";
          var orbitAttr = art.cameraOrbit ? ' camera-orbit="' + esc(art.cameraOrbit) + '"' : "";
          mediaHtml =
            '<span class="media-badge media-badge--3d">Interactive 3D</span>' +
            (art.isPlaceholder ? '<span class="media-badge media-badge--placeholder">Sample</span>' : "") +
            '<model-viewer src="' + esc(art.model || "") + '" alt="' + esc(art.alt || art.title) + '"' +
              posterAttr +
              orbitAttr +
              ' camera-controls touch-action="pan-y" shadow-intensity="1" exposure="1" interaction-prompt="none">' +
            "</model-viewer>" +
            '<span class="viewer-hint">Drag to rotate · Scroll/pinch to zoom</span>';
        } else {
          mediaHtml =
            (isFeatured ? '<span class="media-badge media-badge--highlight">Featured Render</span>' : "") +
            (art.isPlaceholder ? '<span class="media-badge media-badge--placeholder">Placeholder</span>' : "") +
            '<button type="button" class="card-media-btn" data-open-art="' + index + '" aria-label="Open enlarged view for ' + esc(art.title) + '">' +
              '<img src="' + esc(art.image || "") + '" alt="' + esc(art.alt || art.title) + '" loading="lazy" decoding="async" width="1120" height="640">' +
            "</button>";
        }

        return (
          '<article class="' + cardClass + '">' +
            '<div class="art-card__media">' + mediaHtml + "</div>" +
            '<div class="art-card__body">' +
              '<div class="art-card__top">' +
                '<span class="tag ' + tagClass + '">' + esc(art.category || (isModel ? "Interactive 3D" : "3D Artwork")) + "</span>" +
              "</div>" +
              '<h3 class="art-card__title">' +
                '<button type="button" class="card-title-btn" data-open-art="' + index + '">' + esc(art.title || "Untitled Artwork") + "</button>" +
              "</h3>" +
              '<p class="art-card__desc">' + esc(art.description || "") + "</p>" +
              '<button type="button" class="card-action" data-open-art="' + index + '">View Artwork Details <span aria-hidden="true">→</span></button>' +
            "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open-art]");
      if (!btn) return;
      lastModalTrigger = btn;
      openArtworkModal(Number(btn.getAttribute("data-open-art")));
    });
  }

  /* ---------- SECTION 05: WHAT I CAN CONTRIBUTE ---------- */
  function renderContributions() {
    var grid = $("#contributions-grid");
    if (!grid) return;

    grid.innerHTML = (DATA.contributions || [])
      .map(function (item) {
        var icon = CONTRIB_ICONS[item.id] || ICONS.art;
        return (
          '<article class="contrib-card contrib-card--' + esc(item.accent || "blue") + '">' +
            '<div class="contrib-card__icon" aria-hidden="true">' + icon + "</div>" +
            (item.tag ? '<span class="contrib-card__tag">' + esc(item.tag) + "</span>" : "") +
            "<h3>" + esc(item.title) + "</h3>" +
            "<p>" + esc(item.description) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- SECTION 06: GAME PROJECTS ---------- */
  function renderGames() {
    var grid = $("#home-games-grid");
    if (!grid) return;

    var games = DATA.games || [];
    if (!games.length) {
      grid.innerHTML = '<div class="empty-state"><p>Game projects will appear here once added in js/content.js.</p></div>';
      return;
    }

    grid.innerHTML = games
      .map(function (game, index) {
        var rolesHtml = (game.roles || [])
          .map(function (r) { return "<li>" + esc(r) + "</li>"; })
          .join("");

        var hasItch = Boolean(game.itchUrl && /^https?:\/\//i.test(game.itchUrl));
        var itchQuickLink = hasItch
          ? '<a class="card-ext-link" href="' + esc(game.itchUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + esc(game.title) + ' on itch.io">itch.io ↗</a>'
          : "";
        var coverClass = "game-card__cover card-media-btn" + (game.coverFit === "contain" ? " game-card__cover--contain" : "");
        var coverStyle = game.coverBg ? ' style="background-color: ' + esc(game.coverBg) + ';"' : "";

        return (
          '<article class="game-card">' +
            '<button type="button" class="' + coverClass + '"' + coverStyle + ' data-open-game="' + index + '" aria-label="View details for ' + esc(game.title) + '">' +
              '<img src="' + esc(game.cover || "") + '" alt="' + esc(game.coverAlt || game.title) + '" loading="lazy" decoding="async" width="800" height="500">' +
            "</button>" +
            '<div class="game-card__body">' +
              '<span class="game-card__course">' + esc(game.course || "Game Project") + "</span>" +
              '<h3 class="game-card__title">' +
                '<button type="button" class="card-title-btn" data-open-game="' + index + '">' + esc(game.title) + "</button>" +
              "</h3>" +
              '<p class="game-card__desc">' + esc(game.shortDescription || "") + "</p>" +
              '<ul class="role-pills" aria-label="My role">' + rolesHtml + "</ul>" +
              '<div class="game-card__footer">' +
                '<button type="button" class="card-action" data-open-game="' + index + '">View Project <span aria-hidden="true">→</span></button>' +
                itchQuickLink +
              "</div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open-game]");
      if (!btn) return;
      lastModalTrigger = btn;
      openGameModal(Number(btn.getAttribute("data-open-game")));
    });
  }

  /* ---------- IN-PAGE DETAIL MODAL (Artworks & Game Projects) ---------- */
  function setupModal() {
    var modal = $("#detail-modal");
    var closeBtn = $("#modal-close");
    if (!modal) return;

    function closeModal() {
      if (modal.open) modal.close();
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    /* Close when clicking the backdrop outside the modal shell */
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    modal.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      $("#modal-body").innerHTML = "";
      if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
        lastModalTrigger.focus();
      }
    });
  }

  function showModal() {
    var modal = $("#detail-modal");
    if (!modal) return;
    document.body.classList.add("modal-open");
    if (!modal.open) {
      modal.showModal();
    }
    var body = $("#modal-body");
    if (body) body.scrollTop = 0;
  }

  function openArtworkModal(index) {
    var list = (DATA.artworks || []).slice(0, 4);
    var art = list[index];
    if (!art) return;

    var isModel = isModelArtwork(art);
    $("#modal-eyebrow").textContent = art.category || "3D Artwork";
    $("#modal-title").textContent = art.title || "3D Artwork";

    var stageHtml = "";
    if (isModel) {
      var posterAttr = art.poster ? ' poster="' + esc(art.poster) + '"' : "";
      var orbitAttr = art.cameraOrbit ? ' camera-orbit="' + esc(art.cameraOrbit) + '"' : "";
      stageHtml =
        '<div class="detail-stage">' +
          '<div class="detail-viewer">' +
            '<model-viewer id="modal-mv" src="' + esc(art.model || "") + '" alt="' + esc(art.alt || art.title) + '"' +
              posterAttr +
              orbitAttr +
              ' camera-controls touch-action="pan-y" shadow-intensity="1" exposure="1" interaction-prompt="none">' +
            "</model-viewer>" +
            '<div class="viewer-status" id="modal-viewer-status" role="status">Loading interactive 3D model…</div>' +
          "</div>" +
          '<div class="viewer-controls">' +
            '<p class="viewer-controls__hint">Drag to rotate · Scroll or pinch to zoom</p>' +
            '<button type="button" class="btn btn--secondary btn--sm" id="modal-reset-camera">Reset View</button>' +
          "</div>" +
        "</div>";
    } else {
      stageHtml =
        '<div class="detail-stage">' +
          '<img src="' + esc(art.image || "") + '" alt="' + esc(art.alt || art.title) + '" width="1200" height="850">' +
        "</div>";
    }

    var metaRows = [
      ["Format", isModel ? "Interactive 3D Model (.glb)" : "Static 3D Render"],
      ["Category", art.category || "3D Artwork"]
    ];
    if (art.tools && art.tools.length) metaRows.push(["Software", art.tools.join(", ")]);
    if (art.project) metaRows.push(["Context", art.project]);
    if (art.year) metaRows.push(["Year", art.year]);

    $("#modal-body").innerHTML =
      '<div class="detail-layout">' +
        stageHtml +
        '<aside class="detail-sidebar">' +
          '<div class="info-panel">' +
            "<h3>About This Work</h3>" +
            "<p>" + esc(art.description || "Description can be updated in js/content.js.") + "</p>" +
          "</div>" +
          '<div class="info-panel">' +
            "<h3>Details</h3>" +
            '<dl class="meta-list">' +
              metaRows.map(function (row) {
                return "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>";
              }).join("") +
            "</dl>" +
          "</div>" +
        "</aside>" +
      "</div>";

    var prevIdx = index > 0 ? index - 1 : -1;
    var nextIdx = index < list.length - 1 ? index + 1 : -1;

    var footer = $("#modal-footer");
    footer.innerHTML =
      (prevIdx >= 0
        ? '<button type="button" class="btn btn--secondary btn--sm" id="modal-prev">← ' + esc(list[prevIdx].title) + "</button>"
        : "<span></span>") +
      (nextIdx >= 0
        ? '<button type="button" class="btn btn--secondary btn--sm" id="modal-next">' + esc(list[nextIdx].title) + " →</button>"
        : "<span></span>");

    if (prevIdx >= 0) {
      $("#modal-prev").addEventListener("click", function () { openArtworkModal(prevIdx); });
    }
    if (nextIdx >= 0) {
      $("#modal-next").addEventListener("click", function () { openArtworkModal(nextIdx); });
    }

    showModal();

    if (isModel) {
      var mv = $("#modal-mv");
      var status = $("#modal-viewer-status");
      var resetBtn = $("#modal-reset-camera");

      if (!mv || !hasWebGL()) {
        if (status) status.textContent = "WebGL is unavailable in this browser, so the 3D model cannot be rendered.";
        return;
      }

      mv.addEventListener("load", function () {
        if (status) status.hidden = true;
      });
      mv.addEventListener("error", function () {
        if (status) {
          status.hidden = false;
          status.textContent = "Could not load this .glb file. Check the path in js/content.js.";
        }
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          mv.cameraOrbit = art.cameraOrbit || "0deg 75deg auto";
          mv.cameraTarget = "auto auto auto";
          mv.fieldOfView = "auto";
        });
      }
    }
  }

  function openGameModal(index) {
    var list = DATA.games || [];
    var game = list[index];
    if (!game) return;

    $("#modal-eyebrow").textContent = game.course || "Game Project";
    $("#modal-title").textContent = game.title || "Game Project";

    var rolesHtml = (game.roles || [])
      .map(function (r) { return "<li>" + esc(r) + "</li>"; })
      .join("");

    var respHtml = (game.responsibilities || [])
      .map(function (item) { return "<li>" + esc(item) + "</li>"; })
      .join("");

    var hasItch = Boolean(game.itchUrl && /^https?:\/\//i.test(game.itchUrl));
    var itchPanel = hasItch
      ? '<div class="info-panel">' +
          "<h3>External Link</h3>" +
          '<a class="btn btn--primary" style="width: 100%;" href="' + esc(game.itchUrl) + '" target="_blank" rel="noopener noreferrer">View on itch.io ↗</a>' +
        "</div>"
      : "";

    var embedSection = game.embedUrl
      ? '<section class="detail-block">' +
          "<h3>Playable Build</h3>" +
          '<div class="embed-frame" id="modal-embed-frame">' +
            '<button type="button" class="btn btn--primary btn--sm" id="modal-load-embed">Load Playable Game</button>' +
          "</div>" +
        "</section>"
      : "";

    $("#modal-body").innerHTML =
      '<div class="detail-layout">' +
        "<div>" +
          '<div class="detail-stage">' +
            '<img src="' + esc(game.cover || "") + '" alt="' + esc(game.coverAlt || game.title) + '" width="800" height="500">' +
          "</div>" +
          '<section class="detail-block">' +
            "<h3>Project Description</h3>" +
            "<p>" + esc(game.overview || game.shortDescription || "") + "</p>" +
          "</section>" +
          '<section class="detail-block">' +
            "<h3>My Responsibilities &amp; Contributions</h3>" +
            '<ul class="check-list">' + respHtml + "</ul>" +
          "</section>" +
          embedSection +
        "</div>" +
        '<aside class="detail-sidebar">' +
          '<div class="info-panel">' +
            "<h3>Project Summary</h3>" +
            '<dl class="meta-list">' +
              "<div><dt>Course / Event</dt><dd>" + esc(game.course || "—") + "</dd></div>" +
              "<div><dt>My Roles</dt><dd>" +
                '<ul class="role-pills" style="margin: 0.35rem 0 0;">' + rolesHtml + "</ul>" +
              "</dd></div>" +
            "</dl>" +
          "</div>" +
          itchPanel +
        "</aside>" +
      "</div>";

    var prevIdx = index > 0 ? index - 1 : -1;
    var nextIdx = index < list.length - 1 ? index + 1 : -1;

    var footer = $("#modal-footer");
    footer.innerHTML =
      (prevIdx >= 0
        ? '<button type="button" class="btn btn--secondary btn--sm" id="modal-prev">← ' + esc(list[prevIdx].title) + "</button>"
        : "<span></span>") +
      (nextIdx >= 0
        ? '<button type="button" class="btn btn--secondary btn--sm" id="modal-next">' + esc(list[nextIdx].title) + " →</button>"
        : "<span></span>");

    if (prevIdx >= 0) {
      $("#modal-prev").addEventListener("click", function () { openGameModal(prevIdx); });
    }
    if (nextIdx >= 0) {
      $("#modal-next").addEventListener("click", function () { openGameModal(nextIdx); });
    }

    var loadEmbedBtn = $("#modal-load-embed");
    if (loadEmbedBtn && game.embedUrl) {
      loadEmbedBtn.addEventListener("click", function () {
        var frame = $("#modal-embed-frame");
        if (!frame) return;
        frame.innerHTML =
          '<iframe src="' + esc(game.embedUrl) + '" title="Play ' + esc(game.title) + '" allow="fullscreen; autoplay; gamepad" allowfullscreen loading="lazy"></iframe>';
      });
    }

    showModal();
  }

  /* ---------- SECTION 07: FAQ ACCORDION ---------- */
  function renderFaq() {
    var list = $("#faq-list");
    if (!list) return;

    var items = DATA.faq || [];
    list.innerHTML = items
      .map(function (item, idx) {
        var panelId = "faq-panel-" + idx;
        var triggerId = "faq-trigger-" + idx;
        return (
          '<article class="faq-item">' +
            "<h3>" +
              '<button type="button" class="faq-trigger" id="' + triggerId + '" aria-expanded="false" aria-controls="' + panelId + '">' +
                "<span>" + esc(item.question) + "</span>" +
                '<span class="faq-trigger__icon" aria-hidden="true">+</span>' +
              "</button>" +
            "</h3>" +
            '<div class="faq-panel" id="' + panelId + '" role="region" aria-labelledby="' + triggerId + '" hidden>' +
              "<p>" + esc(item.answer) + "</p>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");

    list.addEventListener("click", function (e) {
      var trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;

      var itemEl = trigger.closest(".faq-item");
      var panel = document.getElementById(trigger.getAttribute("aria-controls"));
      var isOpen = trigger.getAttribute("aria-expanded") === "true";

      $$(".faq-item.is-open", list).forEach(function (openItem) {
        if (openItem === itemEl) return;
        var otherBtn = $(".faq-trigger", openItem);
        var otherPanel = otherBtn ? document.getElementById(otherBtn.getAttribute("aria-controls")) : null;
        openItem.classList.remove("is-open");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      itemEl.classList.toggle("is-open", !isOpen);
      if (panel) panel.hidden = isOpen;
    });
  }

  /* ---------- SECTION 08: CTA & INLINE CONTACT CARDS ---------- */
  function renderCtaAndContact() {
    var cta = DATA.cta;
    if (cta && $("#cta-heading")) {
      $("#cta-heading").textContent = cta.heading || "Let's Connect!";
      $("#cta-description").textContent = cta.description || "";
      var btn = $("#cta-button");
      if (btn) {
        btn.href = cta.buttonHref || "#contact-cards";
        btn.innerHTML = esc(cta.buttonLabel || "Contact Me") + ' <span aria-hidden="true">↓</span>';
      }
    }

    var contactStrip = $("#contact-cards");
    if (!contactStrip) return;

    var contact = DATA.contact || {};
    var entries = [
      { item: contact.email, external: false, cta: "Send Email" },
      { item: contact.whatsapp, external: true, cta: "Chat on WhatsApp ↗" },
      { item: contact.itch, external: true, cta: "Visit itch.io ↗" }
    ];

    contactStrip.innerHTML = entries
      .map(function (entry) {
        var c = entry.item;
        if (!c) return "";
        if (c.value && c.href) {
          var attrs = entry.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<article class="contact-card">' +
              '<span class="contact-card__label">' + esc(c.label) + "</span>" +
              '<p class="contact-card__value">' + esc(c.value) + "</p>" +
              '<a class="btn btn--primary btn--sm" href="' + esc(c.href) + '"' + attrs + ">" + esc(entry.cta) + "</a>" +
            "</article>"
          );
        }
        return (
          '<article class="contact-card contact-card--placeholder">' +
            '<span class="contact-card__label">' + esc(c.label) + "</span>" +
            '<p class="contact-card__value" style="font-weight: 500; color: var(--muted);">' + esc(c.placeholder || "Not added yet") + "</p>" +
            '<span class="tag tag--yellow" style="align-self: flex-start;">Placeholder</span>' +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- SECTION 09: FOOTER ---------- */
  function renderFooter() {
    var footer = $("#site-footer");
    if (!footer) return;

    var contact = DATA.contact || {};
    var year = new Date().getFullYear();

    function contactLine(item, external) {
      if (!item) return "";
      if (item.value && item.href) {
        var extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return (
          '<li><a href="' + esc(item.href) + '"' + extra + ">" +
            esc(item.label + ": " + item.value) +
          "</a></li>"
        );
      }
      return (
        '<li><span class="footer-placeholder">' +
          esc(item.placeholder || item.label + " placeholder") +
        "</span></li>"
      );
    }

    var navLinks = NAV_ITEMS.map(function (item) {
      return '<li><a href="' + item.href + '">' + esc(item.label) + "</a></li>";
    }).join("");

    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="#home">' +
              '<span class="brand__text">' + esc(OWNER.shortName || "Amirul") + "</span>" +
            "</a>" +
            '<p class="footer-brand__name">' + esc(OWNER.name || "") + "</p>" +
            '<p class="footer-brand__role">' + esc(OWNER.footerTagline || "3D Artist | Game Technology Student") + "</p>" +
            '<p class="footer-brand__location">' + esc(OWNER.location || "Surabaya, Indonesia") + "</p>" +
          "</div>" +
          '<div class="footer-col">' +
            "<h3>Navigation</h3>" +
            '<ul class="footer-links">' + navLinks + "</ul>" +
          "</div>" +
          '<div class="footer-col">' +
            "<h3>Connect</h3>" +
            '<ul class="footer-links">' +
              contactLine(contact.email, false) +
              contactLine(contact.whatsapp, true) +
              contactLine(contact.itch, true) +
            "</ul>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<p>© " + year + " " + esc(OWNER.name || "Amirul") + ". All rights reserved.</p>" +
          '<a href="#home">Back to top ↑</a>' +
        "</div>" +
      "</div>";
  }

  /* ---------- INITIALIZE ---------- */
  function init() {
    renderHeader();
    renderHero();
    renderFocusStrip();
    renderFeaturedArtwork();
    renderContributions();
    renderGames();
    renderFaq();
    renderCtaAndContact();
    renderFooter();
    setupModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
