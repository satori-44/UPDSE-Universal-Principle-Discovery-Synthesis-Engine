/* satori — Project Atlas Portfolio
   Spatial aerial map + GSAP 3D camera, HUD transitions & interactive drawers */
(function () {
  "use strict";

  var gsap = window.gsap;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var REPOS = [
    {
      id: "Open-Taste-Board",
      title: "Stillhouse",
      repo: "Open-Taste-Board",
      category: "creative",
      categoryLabel: "Creative, 3D & Apps",
      stack: "TypeScript · React",
      stackShort: "TS · React",
      stars: "1",
      size: "38 MB",
      num: "01",
      github: "https://github.com/satori-44/Open-Taste-Board",
      live: "https://open-taste-board.vercel.app",
      liveLabel: "Live App ↗",
      banner: "./assets/banners/Open-Taste-Board.jpg",
      desc: "An intentional mood board & taste archive (Stillhouse) for images, video, and audio with emotional reflection, a zoomable canvas, and Gemini AI curation.",
      topics: ["React", "Gemini AI", "Firebase", "Tailwind", "PWA"],
      highlights: [
        ["Visual Canvas", "Spatial", "UI"],
        ["Gemini Curation", "AI", "API"],
        ["Multi-modal", "Media", "Sync"]
      ],
      focus: [["Design", 94], ["AI Systems", 90], ["Realtime", 84]],
      stats: [["Format", "PWA App"], ["Storage", "Firestore"], ["AI", "Gemini"]]
    },
    {
      id: "universal-agent-blueprint",
      title: "Agent Blueprint",
      repo: "universal-agent-blueprint",
      category: "ai",
      categoryLabel: "AI & Agents",
      stack: "Agent Skill · Blueprint",
      stackShort: "Skill · MD",
      stars: "1",
      size: "314 KB",
      num: "02",
      github: "https://github.com/satori-44/universal-agent-blueprint",
      live: null,
      banner: "./assets/banners/universal-agent-blueprint.jpg",
      desc: "A technology-agnostic blueprint and coding-agent skill for designing, building, evaluating, and integrating task-focused AI agents.",
      topics: ["ai-agents", "llm", "blueprint", "coding-agents"],
      highlights: [
        ["Agent Design", "Spec", "Core"],
        ["Tool Integration", "LLM", "API"],
        ["Evaluation Loop", "Test", "Eval"]
      ],
      focus: [["Architecture", 95], ["Tooling", 88], ["Evaluation", 86]],
      stats: [["Format", "Skill"], ["Scope", "Agents"], ["Type", "Guide"]]
    },
    {
      id: "craft-framework",
      title: "CRAFT Engine",
      repo: "craft-framework",
      category: "ai",
      categoryLabel: "AI & Agents",
      stack: "Prompts · RAG · Context",
      stackShort: "Prompt · RAG",
      stars: "1",
      size: "274 KB",
      num: "03",
      github: "https://github.com/satori-44/craft-framework",
      live: null,
      banner: "./assets/banners/craft-framework.jpg",
      desc: "CRAFT — an AI knowledge architecture engine for structuring system prompts, RAG, few-shot examples, and context engineering.",
      topics: ["context-engineering", "rag", "system-prompts", "llm"],
      highlights: [
        ["Context Architecture", "RAG", "Ctx"],
        ["System Prompts", "Craft", "LLM"],
        ["Few-Shot Design", "Shots", "Tune"]
      ],
      focus: [["Knowledge", 93], ["Prompting", 95], ["RAG Design", 88]],
      stats: [["Format", "Engine"], ["Focus", "Context"], ["Type", "Skill"]]
    },
    {
      id: "verify-ai-output",
      title: "Verify AI Output",
      repo: "verify-ai-output",
      category: "ai",
      categoryLabel: "AI & Agents",
      stack: "Testing · Protocols · Skill",
      stackShort: "Verify · QA",
      stars: "1",
      size: "257 KB",
      num: "04",
      github: "https://github.com/satori-44/verify-ai-output",
      live: null,
      banner: "./assets/banners/verify-ai-output.jpg",
      desc: "Stop trusting AI confidence — start testing AI correctness. A structured verification framework with 12 output natures and testing protocols, packaged as an IDE skill.",
      topics: ["ai-verification", "ai-safety", "testing", "prompt-engineering"],
      highlights: [
        ["Output Natures", "12", "Types"],
        ["Test Protocols", "QA", "Skill"],
        ["IDE Integration", "Dev", "Tool"]
      ],
      focus: [["Correctness", 96], ["Protocols", 92], ["Rigor", 90]],
      stats: [["Nature", "12 Types"], ["Format", "IDE Skill"], ["Focus", "Testing"]]
    },
    {
      id: "way-of-water",
      title: "Way of Water",
      repo: "way-of-water",
      category: "knowledge",
      categoryLabel: "Knowledge & Practice",
      stack: "Meta-Framework · Systems",
      stackShort: "Systems · MD",
      stars: "1",
      size: "276 KB",
      num: "05",
      github: "https://github.com/satori-44/way-of-water",
      live: null,
      banner: "./assets/banners/way-of-water.jpg",
      desc: "A meta-framework for building adaptive, human-centered operating systems and living best practices that bend instead of breaking.",
      topics: ["meta-framework", "systems-thinking", "human-centered", "best-practices"],
      highlights: [
        ["Adaptive Systems", "Flow", "Ops"],
        ["Human-Centered", "Care", "Ethos"],
        ["Best Practices", "Grow", "Loop"]
      ],
      focus: [["Adaptability", 94], ["Clarity", 90], ["Practice", 92]],
      stats: [["Format", "Framework"], ["Style", "Practice"], ["Lens", "Systems"]]
    },
    {
      id: "tri-forge",
      title: "TRI-FORGE",
      repo: "tri-forge",
      category: "creative",
      categoryLabel: "Creative, 3D & Apps",
      stack: "Rust · glTF · Unreal 5",
      stackShort: "Rust · glTF",
      stars: "1",
      size: "281 KB",
      num: "06",
      github: "https://github.com/satori-44/tri-forge",
      live: null,
      banner: "./assets/banners/tri-forge.jpg",
      desc: "Experimental 3D asset compiler with a Rust glTF/GLB inspector and an Unreal Engine 5 plugin integration scaffold.",
      topics: ["rust", "gltf", "3d-assets", "unreal-engine"],
      highlights: [
        ["Asset Compiler", "GLB", "glTF"],
        ["UE5 Scaffold", "C++", "Plugin"],
        ["3D Inspector", "Mesh", "Rust"]
      ],
      focus: [["3D Pipeline", 90], ["Rust Core", 85], ["UE5 Ready", 82]],
      stats: [["Stack", "Rust"], ["Format", "glTF"], ["Target", "UE5"]]
    },
    {
      id: "uamf-continuity",
      title: "UAMF Continuity",
      repo: "uamf-continuity",
      category: "knowledge",
      categoryLabel: "Knowledge & Practice",
      stack: "Workspace · Spec · Notes",
      stackShort: "UAMF · New",
      stars: "0",
      size: "231 KB",
      num: "07",
      github: "https://github.com/satori-44/uamf-continuity",
      live: null,
      banner: "./assets/banners/uamf-continuity.jpg",
      desc: "Project repository for UAMF Continuity — a fresh workspace for the project's specification, notes, and source code as it takes shape.",
      topics: ["uamf", "continuity", "workspace", "in-progress"],
      highlights: [
        ["Specification", "Spec", "Docs"],
        ["Continuity", "UAMF", "R&D"],
        ["Source Scaffold", "Init", "New"]
      ],
      focus: [["Spec Design", 76], ["Research", 80], ["Structure", 72]],
      stats: [["Status", "Active"], ["Stage", "Initial"], ["Docs", "README"]]
    },
    {
      id: "satori-44",
      title: "satori — Profile",
      repo: "satori-44",
      category: "knowledge",
      categoryLabel: "About & Identity",
      stack: "Profile · Identity",
      stackShort: "@satori-44",
      stars: "0",
      size: "238 KB",
      num: "08",
      github: "https://github.com/satori-44",
      live: "https://github.com/satori-44/satori-44",
      liveLabel: "Profile Repo ↗",
      banner: "./assets/portrait.png",
      desc: "Building humane AI systems for personal knowledge, symbolic reflection, and meaningful action. Personal profile repository of satori (@satori-44).",
      topics: ["humane-ai", "personal-knowledge", "symbolic-reflection", "portfolio"],
      highlights: [
        ["Personal Bio", "About", "Me"],
        ["Featured Work", "Atlas", "Links"],
        ["Philosophy", "Humane", "AI"]
      ],
      focus: [["Craft", 95], ["Intention", 96], ["Openness", 92]],
      stats: [["Handle", "@satori-44"], ["Role", "Creator"], ["Home", "GitHub"]]
    }
  ];

  // DOM references
  var frame = document.getElementById("atlas-frame");
  var viewport = document.getElementById("map-viewport");
  var world = document.getElementById("map-world");
  var landingZone = document.getElementById("landing-zone");
  var pins = Array.prototype.slice.call(document.querySelectorAll(".map-pin"));

  var currentIndex = 0;
  var currentFilter = "all";
  var metricMode = "focus"; // focus | stats

  // Ensure dropdowns start closed
  document.querySelectorAll(".dropdown-menu").forEach(function (m) { m.hidden = true; });

  /* ---------------- Camera / GSAP 3D Map Controller ---------------- */
  var cam = { x: 0, y: 0, scale: 1.05 };
  var parallax = { rx: 0, ry: 0 };

  function clampPan(scale) {
    var vw = viewport.clientWidth;
    var vh = viewport.clientHeight;
    var extraX = Math.max(40, (world.offsetWidth * scale - vw) / 2 - 20);
    var extraY = Math.max(40, (world.offsetHeight * scale - vh) / 2 - 20);
    return { maxX: extraX, maxY: extraY };
  }

  function applyCamera() {
    var b = clampPan(cam.scale);
    cam.x = Math.max(-b.maxX, Math.min(b.maxX, cam.x));
    cam.y = Math.max(-b.maxY, Math.min(b.maxY, cam.y));
    gsap.set(world, {
      x: cam.x,
      y: cam.y,
      scale: cam.scale,
      rotationX: parallax.ry,
      rotationY: parallax.rx,
      transformPerspective: 1400,
      transformOrigin: "50% 50%"
    });
  }

  function flyCameraTo(opts, duration) {
    gsap.killTweensOf(cam);
    gsap.to(cam, {
      x: opts.x,
      y: opts.y,
      scale: opts.scale,
      duration: reducedMotion ? 0 : (duration || 1.4),
      ease: "power3.inOut",
      onUpdate: applyCamera
    });
  }

  function pinWorldCoords(index) {
    var p = pins[index];
    return { x: p.offsetLeft, y: p.offsetTop };
  }

  function flyToPin(index, customScale) {
    var vw = viewport.clientWidth;
    var vh = viewport.clientHeight;
    var isMobile = vw <= 820;
    var scale = customScale || (isMobile ? 1.35 : 1.5);
    var coords = pinWorldCoords(index);
    var relX = coords.x - world.offsetWidth / 2;
    var relY = coords.y - world.offsetHeight / 2;

    // Place target pin in clear sightline away from HUD cards
    var targetScreenX = isMobile ? vw * 0.5 : vw * 0.5;
    var targetScreenY = isMobile ? vh * 0.32 : vh * 0.46;

    flyCameraTo({
      scale: scale,
      x: (targetScreenX - vw / 2) - relX * scale,
      y: (targetScreenY - vh / 2) - relY * scale
    }, 1.45);
  }

  function moveLandingZone(index, animate) {
    var coords = pinWorldCoords(index);
    gsap.to(landingZone, {
      x: coords.x,
      y: coords.y,
      duration: animate ? 1.1 : 0,
      ease: "power3.inOut"
    });
  }

  /* ---------------- Rendering HUD Details ---------------- */
  function renderMetricRows() {
    var item = REPOS[currentIndex];
    var wrap = document.getElementById("metric-rows");
    var data = metricMode === "focus" ? item.focus : item.stats;

    wrap.innerHTML = data.map(function (row, i) {
      var colors = ["#f5d327", "#20e356", "#7fb069"];
      if (metricMode === "focus") {
        return '<div class="metric-line"><span class="m-label"><i style="background:' + colors[i % 3] + '"></i>' +
          row[0] + '</span><strong>' + row[1] + '%</strong></div>';
      }
      return '<div class="metric-line"><span class="m-label"><i style="background:' + colors[i % 3] + '"></i>' +
        row[0] + '</span><strong>' + row[1] + '</strong></div>';
    }).join("");

    var avg = metricMode === "focus"
      ? Math.round((item.focus[0][1] + item.focus[1][1] + item.focus[2][1]) / 3)
      : 100;
    var segs = Array.prototype.slice.call(document.querySelectorAll("#segmented-bar span"));
    segs.forEach(function (s, i) {
      s.className = "";
      var threshold = (i + 1) / segs.length * 100;
      if (metricMode === "focus") {
        if (threshold <= avg - 6) s.className = "is-lit";
        else if (threshold <= avg) s.className = i % 2 ? "is-accent" : "is-yellow";
      } else {
        s.className = i < 10 ? "is-lit" : (i === 10 ? "is-accent" : "");
      }
    });

    gsap.fromTo("#metric-rows .metric-line",
      { opacity: 0, x: -6 },
      { opacity: 1, x: 0, duration: 0.32, stagger: 0.05, ease: "power2.out", overwrite: true }
    );
    gsap.fromTo("#segmented-bar span",
      { scaleY: 0.3 },
      { scaleY: 1, duration: 0.35, stagger: 0.018, ease: "back.out(2)", overwrite: true }
    );
  }

  function selectRepo(index, options) {
    options = options || {};
    currentIndex = (index + REPOS.length) % REPOS.length;
    var item = REPOS[currentIndex];

    pins.forEach(function (p, i) {
      p.classList.toggle("is-active", i === currentIndex);
    });

    if (gsap) {
      gsap.fromTo(pins[currentIndex].querySelector(".pin-core, .pin-avatar"),
        { scale: 0.78 },
        { scale: 1, duration: 0.65, ease: "back.out(2.5)", clearProps: "scale" }
      );
    }

    moveLandingZone(currentIndex, true);
    if (options.fly !== false) flyToPin(currentIndex);

    // Right detail card
    document.getElementById("detail-title").textContent = item.title;
    document.getElementById("detail-repo-label").textContent = item.repo + " · repo";
    document.getElementById("detail-stack").textContent = item.stack;
    document.getElementById("detail-stars").textContent = item.stars + " ★";
    document.getElementById("detail-size").textContent = item.size;

    for (var h = 0; h < 3; h++) {
      document.getElementById("hl-label-" + h).textContent = item.highlights[h][0];
      document.getElementById("hl-val-" + h).innerHTML =
        "<em>" + item.highlights[h][1] + "</em><em>" + item.highlights[h][2] + "</em>";
    }

    var ghLink = document.getElementById("detail-github-link");
    ghLink.href = item.github;
    var liveLink = document.getElementById("detail-live-link");
    if (item.live) {
      liveLink.style.display = "";
      liveLink.href = item.live;
      liveLink.textContent = item.liveLabel || "Live App ↗";
    } else {
      liveLink.style.display = "none";
    }

    document.getElementById("stat-selected-val").textContent = item.num + " / 08";
    document.getElementById("dock-label").textContent = "Repo " + item.num + " · " + item.title;
    document.getElementById("metric-card-title").textContent = item.title;

    renderMetricRows();

    // Dropdown selected states
    document.querySelectorAll("[data-select-repo]").forEach(function (btn) {
      btn.classList.toggle("is-selected", Number(btn.getAttribute("data-select-repo")) === currentIndex);
    });

    if (gsap && !reducedMotion) {
      gsap.fromTo("#detail-card .detail-section",
        { opacity: 0.2, y: 7 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.05, ease: "power2.out", overwrite: true }
      );
      gsap.fromTo("#detail-title", { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, overwrite: true });
    }
  }

  /* ---------------- Menus & Dropdowns ---------------- */
  function closeAllDropdowns(except) {
    document.querySelectorAll(".dropdown-menu").forEach(function (m) {
      if (m !== except) m.hidden = true;
    });
    document.querySelectorAll('[aria-expanded="true"]').forEach(function (b) {
      if (!except || b.getAttribute("aria-controls") !== except.id) b.setAttribute("aria-expanded", "false");
    });
  }

  function toggleDropdown(btn, menu) {
    var willOpen = menu.hidden;
    closeAllDropdowns(menu);
    menu.hidden = !willOpen;
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    if (willOpen && gsap && !reducedMotion) {
      gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power2.out" });
    }
  }

  function buildRepoMenus() {
    var html = REPOS.map(function (r, i) {
      return '<button type="button" data-select-repo="' + i + '"><span>' + r.num + ' · ' + r.title + '</span><small style="opacity:.6">' + r.stackShort + '</small></button>';
    }).join("");

    var detailMenu = document.getElementById("detail-dropdown");
    var dockMenu = document.getElementById("dock-menu");
    detailMenu.innerHTML = html;
    dockMenu.innerHTML = html;
    dockMenu.hidden = true;

    [detailMenu, dockMenu].forEach(function (menu) {
      menu.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-select-repo]");
        if (!btn) return;
        selectRepo(Number(btn.getAttribute("data-select-repo")));
        closeAllDropdowns();
      });
    });
  }

  document.getElementById("detail-chevron-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    toggleDropdown(this, document.getElementById("detail-dropdown"));
  });
  document.getElementById("dock-select-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    toggleDropdown(this, document.getElementById("dock-menu"));
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown-menu") && !e.target.closest(".view-switch-wrap") &&
        !e.target.closest(".filter-wrap") && !e.target.closest(".detail-select-wrap") &&
        !e.target.closest(".dock-select-wrap")) {
      closeAllDropdowns();
    }
  });

  /* ---------------- Map Pins, Drag & Zoom ---------------- */
  pins.forEach(function (pin, i) {
    if (gsap) gsap.set(pin, { xPercent: -50, yPercent: -50 });
    pin.addEventListener("click", function (e) {
      e.stopPropagation();
      selectRepo(i);
      if (i === 7) openAboutModal();
    });
  });

  // Continuous beacon ring pulse
  if (gsap && !reducedMotion) {
    gsap.to(".map-pin.is-active .pin-ring, .pin-ring", {
      scale: 1.18, opacity: 0.25, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut"
    });
    gsap.to("#profile-yellow-btn", {
      y: -7, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut"
    });
  }

  // Pointer drag panning
  var drag = { active: false, moved: false, sx: 0, sy: 0, cx: 0, cy: 0 };

  viewport.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".map-pin")) return;
    drag.active = true;
    drag.moved = false;
    drag.sx = e.clientX;
    drag.sy = e.clientY;
    drag.cx = cam.x;
    drag.cy = cam.y;
    gsap.killTweensOf(cam);
    viewport.classList.add("is-dragging");
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener("pointermove", function (e) {
    if (drag.active) {
      var dx = e.clientX - drag.sx;
      var dy = e.clientY - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      cam.x = drag.cx + dx;
      cam.y = drag.cy + dy;
      applyCamera();
    }
  });

  function endDrag(e) {
    if (!drag.active) return;
    drag.active = false;
    viewport.classList.remove("is-dragging");
    try { viewport.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  viewport.addEventListener("wheel", function (e) {
    e.preventDefault();
    gsap.killTweensOf(cam);
    var factor = e.deltaY < 0 ? 1.08 : 0.92;
    cam.scale = Math.max(1.0, Math.min(2.6, cam.scale * factor));
    applyCamera();
  }, { passive: false });

  // Subtle HUD & camera depth parallax on pointer hover
  if (gsap && window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
    var depthEls = Array.prototype.slice.call(document.querySelectorAll("[data-depth]"));
    var setters = depthEls.map(function (el) {
      return {
        depth: Number(el.getAttribute("data-depth")) || 10,
        qx: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
        qy: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" })
      };
    });
    frame.addEventListener("pointermove", function (e) {
      if (drag.active || e.target.closest(".hud-left, .hud-right, .hud-top, .hud-dock, .hud-subbar")) {
        if (e.target.closest(".hud-left, .hud-right, .hud-top, .hud-dock, .hud-subbar")) {
          setters.forEach(function (s) { s.qx(0); s.qy(0); });
        }
        return;
      }
      var r = frame.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      setters.forEach(function (s) {
        s.qx(-nx * s.depth * 0.45);
        s.qy(-ny * s.depth * 0.35);
      });
      gsap.to(parallax, {
        rx: nx * 1.6,
        ry: -ny * 1.4,
        duration: 0.9,
        ease: "power2.out",
        overwrite: true,
        onUpdate: applyCamera
      });
    });
    frame.addEventListener("pointerleave", function () {
      setters.forEach(function (s) { s.qx(0); s.qy(0); });
      gsap.to(parallax, { rx: 0, ry: 0, duration: 0.9, onUpdate: applyCamera });
    });
  }

  /* ---------------- Filters ---------------- */
  var filterLabels = {
    all: "Category: All",
    ai: "Category: AI & Agents",
    knowledge: "Category: Practice",
    creative: "Category: Creative"
  };

  function applyFilter(key, source) {
    currentFilter = key;
    document.getElementById("filter-btn-label").textContent = filterLabels[key] || "Category: All";

    document.querySelectorAll("#filter-menu button").forEach(function (b) {
      b.classList.toggle("is-selected", b.getAttribute("data-filter") === key);
    });
    document.querySelectorAll("[data-drawer-filter]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-drawer-filter") === key);
    });

    pins.forEach(function (pin, i) {
      var match = key === "all" || REPOS[i].category === key;
      pin.classList.toggle("is-dimmed", !match);
      if (gsap && !reducedMotion) {
        gsap.to(pin, { scale: match ? 1 : 0.8, duration: 0.4, ease: "power2.out", overwrite: "auto" });
      }
    });

    document.querySelectorAll("#drawer-grid .repo-card").forEach(function (card) {
      var match = key === "all" || card.getAttribute("data-category") === key;
      card.style.display = match ? "" : "none";
    });

    // If current selection excluded, select first visible
    if (key !== "all" && REPOS[currentIndex].category !== key) {
      var firstMatch = REPOS.findIndex(function (r) { return r.category === key; });
      if (firstMatch >= 0) selectRepo(firstMatch, { fly: source !== "drawer" });
    } else if (gsap && !reducedMotion) {
      gsap.fromTo("#drawer-grid .repo-card", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, overwrite: true });
    }
  }

  document.getElementById("filter-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    toggleDropdown(this, document.getElementById("filter-menu"));
  });
  document.querySelectorAll("#filter-menu button").forEach(function (b) {
    b.addEventListener("click", function () {
      applyFilter(this.getAttribute("data-filter"), "map");
      closeAllDropdowns();
    });
  });
  document.querySelectorAll("[data-drawer-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      applyFilter(this.getAttribute("data-drawer-filter"), "drawer");
    });
  });

  /* ---------------- Left Metric Card & Notes ---------------- */
  document.getElementById("metric-mode-btn").addEventListener("click", function () {
    metricMode = metricMode === "focus" ? "stats" : "focus";
    document.getElementById("metric-mode-label").textContent = metricMode === "focus" ? "Focus · %" : "Facts · ↕";
    renderMetricRows();
  });
  document.getElementById("stat-selected-pill").addEventListener("click", function () {
    flyToPin(currentIndex);
  });
  document.getElementById("next-project-plus").addEventListener("click", function () {
    stepRepo(1);
  });

  function stepRepo(dir) {
    var next = currentIndex + dir;
    if (currentFilter !== "all") {
      for (var tries = 0; tries < REPOS.length; tries++) {
        next = (next + REPOS.length) % REPOS.length;
        if (REPOS[next].category === currentFilter) break;
        next += dir > 0 ? 1 : -1;
      }
    }
    selectRepo(next);
  }

  document.getElementById("dock-prev").addEventListener("click", function () { stepRepo(-1); });
  document.getElementById("dock-next").addEventListener("click", function () { stepRepo(1); });
  document.getElementById("dock-reset").addEventListener("click", resetCamera);
  document.getElementById("brand-home").addEventListener("click", function (e) {
    e.preventDefault();
    closeAllPanels();
    applyFilter("all", "map");
    resetCamera();
  });

  function resetCamera() {
    parallax.rx = 0;
    parallax.ry = 0;
    flyCameraTo({ x: 0, y: 0, scale: 1.05 }, 1.2);
    gsap.to(landingZone, { x: pinWorldCoords(currentIndex).x, y: pinWorldCoords(currentIndex).y, duration: 1.1, ease: "power3.inOut" });
  }

  // Notes toggle
  function showNotes(show) {
    var card = document.getElementById("notes-card");
    var stack = document.getElementById("left-stats-stack");
    var bubbles = document.getElementById("hud-bubbles");
    card.hidden = !show;
    if (window.innerWidth > 820) {
      stack.style.display = show ? "none" : "";
      bubbles.style.visibility = show ? "hidden" : "";
    }
    if (show && gsap) gsap.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 });
    document.getElementById("left-tab-stats").classList.toggle("is-on", !show);
  }
  document.getElementById("left-tab-stats").addEventListener("click", function () { showNotes(false); });
  document.getElementById("left-tab-notes").addEventListener("click", function () { showNotes(true); });
  document.getElementById("notes-close-btn").addEventListener("click", function () { showNotes(false); });

  /* ---------------- Projects Drawer ---------------- */
  function buildDrawerCards() {
    var grid = document.getElementById("drawer-grid");
    var originals = REPOS.slice(0, 7);
    grid.innerHTML = originals.map(function (r, i) {
      var liveBtn = r.live
        ? '<a class="card-btn card-btn-ghost" href="' + r.live + '" target="_blank" rel="noopener noreferrer">Live ↗</a>'
        : "";
      return '<article class="repo-card" data-category="' + r.category + '" data-card-index="' + i + '">' +
        '<div class="repo-banner-wrap"><img src="' + r.banner + '" alt="' + r.title + ' banner" loading="lazy" />' +
          '<span class="repo-num-badge">' + r.num + '</span></div>' +
        '<div class="repo-card-body">' +
          '<div class="repo-card-top"><h3 class="repo-card-title">' + r.title + '</h3><span class="repo-lang-dot">' + r.stackShort + '</span></div>' +
          '<p class="repo-desc">' + r.desc + '</p>' +
          '<div class="repo-tags">' + r.topics.slice(0, 4).map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div>' +
          '<div class="repo-card-actions">' +
            '<a class="card-btn card-btn-dark" href="' + r.github + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
            '<button class="card-btn card-btn-yellow" type="button" data-locate="' + i + '">Locate on Map</button>' +
            liveBtn +
          '</div>' +
        '</div>' +
      '</article>';
    }).join("");

    grid.addEventListener("click", function (e) {
      var loc = e.target.closest("[data-locate]");
      if (!loc) return;
      var idx = Number(loc.getAttribute("data-locate"));
      closeProjectsDrawer();
      applyFilter("all", "map");
      selectRepo(idx, { fly: false });
      setTimeout(function () { flyToPin(idx); }, 180);
    });

    // 3D tilt on project cards
    if (window.matchMedia("(pointer: fine)").matches) {
      grid.querySelectorAll(".repo-card").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
          var r = card.getBoundingClientRect();
          var nx = (e.clientX - r.left) / r.width - 0.5;
          var ny = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(card, {
            rotationY: nx * 10,
            rotationX: -ny * 10,
            transformPerspective: 900,
            y: -4,
            duration: 0.4,
            ease: "power2.out"
          });
        });
        card.addEventListener("pointerleave", function () {
          gsap.to(card, { rotationX: 0, rotationY: 0, y: 0, duration: 0.55, ease: "power3.out" });
        });
      });
    }
  }

  var drawerOpen = false;
  function openProjectsDrawer() {
    closeAllPanels();
    drawerOpen = true;
    var drawer = document.getElementById("projects-drawer");
    var backdrop = document.getElementById("projects-backdrop");
    drawer.hidden = false;
    backdrop.hidden = false;
    setNavActive("projects");
    if (gsap && !reducedMotion) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(drawer, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" });
      gsap.fromTo("#drawer-grid .repo-card", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, delay: 0.1, ease: "power2.out" });
    }
  }

  function closeProjectsDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    var drawer = document.getElementById("projects-drawer");
    var backdrop = document.getElementById("projects-backdrop");
    if (gsap && !reducedMotion) {
      gsap.to(drawer, { opacity: 0, y: 30, duration: 0.28, ease: "power2.in", onComplete: function () {
        drawer.hidden = true; gsap.set(drawer, { clearProps: "opacity,transform" });
      } });
      gsap.to(backdrop, { opacity: 0, duration: 0.25, onComplete: function () { backdrop.hidden = true; } });
    } else {
      drawer.hidden = true; backdrop.hidden = true;
    }
    setNavActive("overview");
  }

  document.getElementById("drawer-close-btn").addEventListener("click", closeProjectsDrawer);
  document.getElementById("projects-backdrop").addEventListener("click", closeProjectsDrawer);
  document.getElementById("open-more-btn").addEventListener("click", openProjectsDrawer);

  /* ---------------- Modals (Stack & About) ---------------- */
  function openModal(kind) {
    closeAllPanels();
    var modal = document.getElementById(kind + "-modal");
    var backdrop = document.getElementById(kind + "-backdrop");
    modal.hidden = false;
    backdrop.hidden = false;
    setNavActive(kind);

    if (gsap && !reducedMotion) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.28 });
      gsap.fromTo(modal, { opacity: 0, scale: 0.92, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.4)" });
      if (kind === "stack") {
        modal.querySelectorAll(".stack-bar i").forEach(function (bar) {
          var w = bar.style.width;
          gsap.fromTo(bar, { width: "0%" }, { width: w, duration: 1.1, ease: "power3.out", delay: 0.15 });
        });
      }
      if (kind === "about") {
        gsap.fromTo("#about-portrait-card", { rotationY: -22, scale: 0.88, opacity: 0 }, { rotationY: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.5)" });
        gsap.to("#about-portrait-card .about-portrait-circle", { y: -8, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    }
  }

  function closeModal(kind) {
    var modal = document.getElementById(kind + "-modal");
    var backdrop = document.getElementById(kind + "-backdrop");
    if (modal.hidden) return;
    if (gsap && !reducedMotion) {
      gsap.to(modal, { opacity: 0, scale: 0.95, duration: 0.22, onComplete: function () {
        modal.hidden = true; gsap.set(modal, { clearProps: "opacity,scale" });
      } });
      gsap.to(backdrop, { opacity: 0, duration: 0.22, onComplete: function () { backdrop.hidden = true; } });
    } else {
      modal.hidden = true; backdrop.hidden = true;
    }
    setNavActive("overview");
  }

  function closeAllPanels() {
    closeProjectsDrawer();
    ["stack", "about"].forEach(function (k) {
      var m = document.getElementById(k + "-modal");
      if (!m.hidden) {
        m.hidden = true;
        document.getElementById(k + "-backdrop").hidden = true;
        if (gsap) gsap.set(m, { clearProps: "opacity,transform" });
      }
    });
  }

  function openAboutModal() { openModal("about"); }

  document.getElementById("stack-backdrop").addEventListener("click", function () { closeModal("stack"); });
  document.getElementById("about-backdrop").addEventListener("click", function () { closeModal("about"); });
  document.querySelectorAll("[data-close-modal]").forEach(function (b) {
    b.addEventListener("click", function () { closeModal(this.getAttribute("data-close-modal")); });
  });

  document.getElementById("open-connect-btn").addEventListener("click", openAboutModal);
  document.getElementById("profile-yellow-btn").addEventListener("click", openAboutModal);
  document.getElementById("about-view-repos").addEventListener("click", openProjectsDrawer);

  // About portrait 3D hover tilt
  var aboutPortrait = document.getElementById("about-portrait-card");
  aboutPortrait.addEventListener("pointermove", function (e) {
    if (!gsap || !window.matchMedia("(pointer: fine)").matches) return;
    var r = aboutPortrait.getBoundingClientRect();
    var nx = (e.clientX - r.left) / r.width - 0.5;
    var ny = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(aboutPortrait, { rotationY: nx * 22, rotationX: -ny * 18, transformPerspective: 700, duration: 0.4 });
  });
  aboutPortrait.addEventListener("pointerleave", function () {
    if (gsap) gsap.to(aboutPortrait, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out" });
  });

  /* ---------------- Top Navigation & View Switcher ---------------- */
  function setNavActive(name) {
    document.querySelectorAll(".nav-pill[data-nav]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-nav") === name);
    });
  }

  document.querySelectorAll(".nav-pill[data-nav]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nav = this.getAttribute("data-nav");
      if (nav === "overview") {
        closeAllPanels();
        setNavActive("overview");
        resetCamera();
      } else if (nav === "projects") {
        openProjectsDrawer();
      } else if (nav === "stack") {
        openModal("stack");
      } else if (nav === "about") {
        openAboutModal();
      }
    });
  });

  document.getElementById("view-mode-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    toggleDropdown(this, document.getElementById("view-mode-menu"));
  });
  document.querySelectorAll("#view-mode-menu button").forEach(function (b) {
    b.addEventListener("click", function () {
      var mode = this.getAttribute("data-viewmode");
      closeAllDropdowns();
      if (mode === "grid") {
        openProjectsDrawer();
        return;
      }
      closeAllPanels();
      parallax.rx = 0;
      parallax.ry = 0;
      if (mode === "top") {
        flyCameraTo({ x: 0, y: 20, scale: 1.22 }, 1.4);
      } else {
        flyCameraTo({ x: 0, y: 0, scale: 1.05 }, 1.4);
      }
    });
  });

  /* ---------------- Keyboard Shortcuts ---------------- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeProjectsDrawer();
      closeModal("stack");
      closeModal("about");
      setNavActive("overview");
    } else if (!drawerOpen) {
      if (e.key === "ArrowRight") stepRepo(1);
      if (e.key === "ArrowLeft") stepRepo(-1);
    }
  });

  /* ---------------- Init & Intro Timeline ---------------- */
  buildRepoMenus();
  buildDrawerCards();
  moveLandingZone(0, false);
  applyCamera();
  selectRepo(0, { fly: false });
  flyCameraTo({ x: 0, y: 0, scale: 1.05 }, 0.1);

  window.addEventListener("resize", function () {
    applyCamera();
    moveLandingZone(currentIndex, false);
  });

  if (gsap && !reducedMotion) {
    var introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    introTl
      .to("#intro-curtain", {
        autoAlpha: 0, duration: 0.7, delay: 0.15,
        onComplete: function () { document.getElementById("intro-curtain").hidden = true; }
      })
      .from(cam, { scale: 1.24, duration: 2.2, ease: "power3.out", onUpdate: applyCamera }, "-=0.65")
      .from(".hud-top", { y: -32, opacity: 0, duration: 0.85 }, "-=2.0")
      .from(".hud-subbar", { y: -18, opacity: 0, duration: 0.7 }, "-=1.8")
      .from(".hud-left > *", { x: -28, opacity: 0, duration: 0.65, stagger: 0.08 }, "-=1.6")
      .from(".hud-right > *", { x: 32, opacity: 0, duration: 0.75, stagger: 0.1 }, "-=1.5")
      .from(".map-pin", { scale: 0, duration: 0.75, stagger: 0.06, ease: "back.out(2)" }, "-=1.6")
      .from(".hud-dock", { y: 32, opacity: 0, duration: 0.7 }, "-=1.3")
      .from("#map-hint", { opacity: 0, duration: 0.6 }, "-=0.8");

    gsap.to("#map-hint", { opacity: 0, duration: 0.8, delay: 9, onComplete: function () {
      document.getElementById("map-hint").hidden = true;
    } });
  } else {
    document.getElementById("intro-curtain").hidden = true;
  }
})();
