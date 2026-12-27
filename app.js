/**
 * Akshay's Portfolio — Complete Interactive UI Controller
 */

(function () {
  const data = window.PORTFOLIO_DATA;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2900);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast(text);
      }
      document.body.removeChild(ta);
    }
  }

  /* -------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("akshay_portfolio_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  $("#themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("akshay_portfolio_theme", next);
    showToast(next === "dark" ? "Switched to soft slate dark mode" : "Switched to warm alabaster light mode");
  });

  /* -------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------- */
  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");

  function closeMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  }

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  $$("#mobileNav a, #mobileNav button").forEach((el) => {
    el.addEventListener("click", closeMobileMenu);
  });

  /* -------------------------------------------------------------------
     Populate Owner Info, Counts, Stats & Clients
     ------------------------------------------------------------------- */
  $("#ownerRole").textContent = data.owner.role;
  $("#ownerLocation").textContent = data.owner.location;
  $("#ownerAvailability").textContent = data.owner.availability;
  $("#ownerResponseTime").textContent = data.owner.responseTime;
  $("#currentYear").textContent = data.owner.year;
  $("#emailAddress").textContent = data.owner.email;
  $("#directMailLink").href = `mailto:${data.owner.email}?subject=${encodeURIComponent("Motion / Illustration Inquiry")}`;

  $("#countMotion").textContent = data.motionVideos.length;
  $("#countIllustration").textContent = data.illustrations.length;
  $("#countAll").textContent = data.motionVideos.length + data.illustrations.length;

  const statTargets = ["#about", "#work", "#motion", "#illustrations"];
  $("#statsGrid").innerHTML = data.stats
    .map(
      (s, i) => `
      <button class="stat-card" type="button" data-scroll-target="${statTargets[i] || "#work"}">
        <span class="stat-value">${escapeHtml(s.value)}</span>
        <span class="stat-label">${escapeHtml(s.label)}</span>
      </button>`
    )
    .join("");

  $$("[data-scroll-target]", $("#statsGrid")).forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(btn.dataset.scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  $("#clientsRow").innerHTML = data.clients
    .map((c) => `<span class="client-name">${escapeHtml(c)}</span>`)
    .join("");

  /* -------------------------------------------------------------------
     Motion Cards & Live Previews
     ------------------------------------------------------------------- */
  const previewReels = [];

  function renderMotionCards() {
    const grid = $("#motionGrid");
    if (!grid) return;

    grid.innerHTML = data.motionVideos
      .map(
        (item, idx) => `
      <article class="motion-card reveal" data-id="${item.id}" data-group="${item.filterGroup}">
        <button class="motion-media-btn" type="button" data-open-video="${item.id}" aria-label="Watch ${escapeHtml(item.title)}">
          ${
            item.videoSrc
              ? `<video src="${item.videoSrc}" muted loop playsinline preload="metadata" ${item.poster ? `poster="${item.poster}"` : ""}></video>`
              : `<canvas class="card-reel-canvas" data-reel-id="${item.reelId}" data-duration="${item.durationSec}" data-offset="${idx * 2.1}"></canvas>`
          }
          <div class="motion-media-overlay">
            <div class="motion-badges">
              <span class="pill-badge">${escapeHtml(item.category)}</span>
              <span class="pill-badge pill-mono">${escapeHtml(item.durationLabel)}</span>
            </div>
            <span class="motion-play-pill">
              <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>
              Watch Film
            </span>
          </div>
        </button>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${String(idx + 1).padStart(2, "0")} · Motion</span>
            <span>${escapeHtml(item.year)}</span>
          </div>
          <h4 class="card-title">
            <button class="card-title-btn" type="button" data-open-video="${item.id}">${escapeHtml(item.title)}</button>
          </h4>
          <p class="card-desc">${escapeHtml(item.description)}</p>
          <div class="tag-row">
            ${item.tags.map((t) => `<button class="tag" type="button" data-quick-motion-filter="${item.filterGroup}" title="Filter ${escapeHtml(item.category)}">${escapeHtml(t)}</button>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");

    $$(".card-reel-canvas", grid).forEach((canvas) => {
      const reel = new window.MotionReel(canvas, canvas.dataset.reelId, {
        duration: Number(canvas.dataset.duration) || 38,
        startTime: Number(canvas.dataset.offset) || 0,
        loop: true
      });
      if (!prefersReducedMotion) reel.play();
      previewReels.push(reel);
    });

    $$("video", grid).forEach((vid) => {
      const card = vid.closest(".motion-card");
      card?.addEventListener("mouseenter", () => vid.play().catch(() => {}));
      card?.addEventListener("mouseleave", () => vid.pause());
    });

    $$("[data-open-video]", grid).forEach((el) => {
      el.addEventListener("click", () => {
        const item = data.motionVideos.find((m) => m.id === el.dataset.openVideo);
        if (item) openVideoModal(item);
      });
    });

    $$("[data-quick-motion-filter]", grid).forEach((tagBtn) => {
      tagBtn.addEventListener("click", () => {
        const val = tagBtn.dataset.quickMotionFilter;
        const chip = $(`[data-motion-filter="${val}"]`);
        if (chip) {
          chip.click();
          $("#motion")?.scrollIntoView({ behavior: "smooth", block: "start" });
          showToast(`Filtered motion reels: ${chip.textContent}`);
        }
      });
    });
  }

  /* -------------------------------------------------------------------
     Illustration Cards
     ------------------------------------------------------------------- */
  function renderIllustrationCards() {
    const grid = $("#illustrationGrid");
    if (!grid) return;

    grid.innerHTML = data.illustrations
      .map(
        (item, idx) => `
      <article class="art-card reveal" data-ratio="${item.ratio}" data-id="${item.id}" data-group="${item.filterGroup}">
        <button class="art-media-btn" type="button" data-open-image="${idx}" aria-label="View ${escapeHtml(item.title)} artwork">
          <img src="${item.image}" alt="${escapeHtml(item.title)} — ${escapeHtml(item.category)}" decoding="sync" />
          <span class="art-zoom-hint">Inspect ↗</span>
        </button>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${String(idx + 1).padStart(2, "0")} · ${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.year)}</span>
          </div>
          <h4 class="card-title">
            <button class="card-title-btn" type="button" data-open-image="${idx}">${escapeHtml(item.title)}</button>
          </h4>
          <p class="card-desc">${escapeHtml(item.description)}</p>
          <div class="tag-row">
            ${item.tags.map((t) => `<button class="tag" type="button" data-quick-art-filter="${item.filterGroup}" title="Filter ${escapeHtml(item.category)}">${escapeHtml(t)}</button>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-open-image]", grid).forEach((el) => {
      el.addEventListener("click", () => openImageModal(Number(el.dataset.openImage)));
    });

    $$("[data-quick-art-filter]", grid).forEach((tagBtn) => {
      tagBtn.addEventListener("click", () => {
        const val = tagBtn.dataset.quickArtFilter;
        const chip = $(`[data-art-filter="${val}"]`);
        if (chip) {
          chip.click();
          $("#illustrations")?.scrollIntoView({ behavior: "smooth", block: "start" });
          showToast(`Filtered illustrations: ${chip.textContent}`);
        }
      });
    });
  }

  /* -------------------------------------------------------------------
     Services Cards (Click jumps to Contact & pre-selects project type!)
     ------------------------------------------------------------------- */
  function jumpToInquiry(topic, messageStarter) {
    const topicSelect = $("#senderTopic");
    const msgInput = $("#senderMessage");
    if (topicSelect && topic) topicSelect.value = topic;
    if (msgInput && messageStarter) msgInput.value = messageStarter;
    $("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => $("#senderName")?.focus({ preventScroll: true }), 450);
  }

  function renderServices() {
    const grid = $("#servicesGrid");
    if (!grid) return;

    grid.innerHTML = data.services
      .map(
        (svc) => `
      <article class="service-card reveal">
        <div class="service-top">
          <span class="section-index">${escapeHtml(svc.number)}</span>
          <button class="tag" type="button" data-service-topic="${svc.topic}" data-service-title="${escapeHtml(svc.title)}">${escapeHtml(svc.topic === "motion" ? "Motion" : svc.topic === "illustration" ? "Vector" : "Hybrid")}</button>
        </div>
        <h3 class="service-title">${escapeHtml(svc.title)}</h3>
        <p class="service-summary">${escapeHtml(svc.summary)}</p>
        <ul class="service-deliverables">
          ${svc.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
        <button class="service-cta" type="button" data-service-topic="${svc.topic}" data-service-title="${escapeHtml(svc.title)}">
          Start a project →
        </button>
      </article>`
      )
      .join("");

    $$("[data-service-topic]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToInquiry(
          btn.dataset.serviceTopic,
          `Hi Akshay, I'd love to discuss a project involving ${btn.dataset.serviceTitle}.`
        );
      });
    });
  }

  /* -------------------------------------------------------------------
     Interactive 4-Step Process Tabs
     ------------------------------------------------------------------- */
  let activeProcessIdx = 0;

  function renderProcessPanel(index) {
    const step = data.process[index];
    const panel = $("#processPanel");
    if (!step || !panel) return;

    panel.innerHTML = `
      <div class="process-panel-copy">
        <span class="modal-eyebrow">STEP ${escapeHtml(step.step)} · ${escapeHtml(step.duration)}</span>
        <h3 class="process-panel-title">${escapeHtml(step.title)}</h3>
        <p class="process-panel-desc">${escapeHtml(step.summary)}</p>
        <div class="process-outputs">
          ${step.outputs.map((o) => `<span class="spec-chip">${escapeHtml(o)}</span>`).join("")}
        </div>
      </div>
      <div>
        <button class="btn btn-primary" type="button" id="processBookBtn">Discuss Your Timeline →</button>
      </div>
    `;

    $("#processBookBtn")?.addEventListener("click", () => {
      jumpToInquiry("both", `Hi Akshay, I'd like to talk through a timeline starting with ${step.title}.`);
    });
  }

  function renderProcess() {
    const tabsEl = $("#processTabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = data.process
      .map(
        (step, idx) => `
      <button class="process-tab ${idx === activeProcessIdx ? "is-active" : ""}" type="button" role="tab" aria-selected="${idx === activeProcessIdx}" data-process-idx="${idx}">
        <span class="process-tab-step">STEP ${escapeHtml(step.step)}</span>
        <span class="process-tab-title">${escapeHtml(step.title)}</span>
        <span class="process-tab-time">${escapeHtml(step.duration)}</span>
      </button>`
      )
      .join("");

    renderProcessPanel(activeProcessIdx);

    $$(".process-tab", tabsEl).forEach((tab) => {
      tab.addEventListener("click", () => {
        activeProcessIdx = Number(tab.dataset.processIdx);
        $$(".process-tab", tabsEl).forEach((t, i) => {
          const active = i === activeProcessIdx;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderProcessPanel(activeProcessIdx);
      });
    });
  }

  /* -------------------------------------------------------------------
     Experience Timeline, Tools, Testimonials, FAQ & Socials
     ------------------------------------------------------------------- */
  function renderAboutSections() {
    $("#experienceList").innerHTML = data.experience
      .map(
        (exp) => `
      <div class="timeline-item">
        <span class="timeline-period">${escapeHtml(exp.period)}</span>
        <strong class="timeline-role">${escapeHtml(exp.role)}</strong>
        <span class="timeline-company">${escapeHtml(exp.company)}</span>
        <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
      </div>`
      )
      .join("");

    $("#toolsGrid").innerHTML = data.tools
      .map((tool) => {
        const pctMatch = tool.level.match(/(\d+)%/);
        const pct = pctMatch ? Number(pctMatch[1]) : 80;
        return `
      <div class="tool-card">
        <div class="tool-top">
          <span class="tool-name">${escapeHtml(tool.name)}</span>
          <span class="tool-level">${escapeHtml(tool.level)}</span>
        </div>
        <div class="tool-bar" aria-hidden="true">
          <div class="tool-bar-fill" style="width:${pct}%"></div>
        </div>
        <p class="tool-detail">${escapeHtml(tool.detail)}</p>
      </div>`;
      })
      .join("");

    $("#testimonialsGrid").innerHTML = data.testimonials
      .map(
        (t) => `
      <article class="testimonial-card">
        <p class="testimonial-quote">“${escapeHtml(t.quote)}”</p>
        <div class="testimonial-author">
          <strong>${escapeHtml(t.author)}</strong>
          <span>${escapeHtml(t.role)}</span>
        </div>
      </article>`
      )
      .join("");
  }

  function renderFaqs() {
    const list = $("#faqList");
    if (!list) return;

    list.innerHTML = data.faqs
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "is-open" : ""}">
        <button class="faq-trigger" type="button" aria-expanded="${i === 0}" aria-controls="faq-ans-${i}">
          <span>${escapeHtml(f.q)}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-ans-${i}" ${i === 0 ? "" : "hidden"}>${escapeHtml(f.a)}</div>
      </div>`
      )
      .join("");

    $$(".faq-trigger", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const ans = item.querySelector(".faq-answer");
        const open = item.classList.contains("is-open");
        item.classList.toggle("is-open", !open);
        btn.setAttribute("aria-expanded", String(!open));
        ans.hidden = open;
      });
    });
  }

  function renderSocials() {
    const wrap = $("#socialLinks");
    if (!wrap) return;

    wrap.innerHTML = data.socials
      .map(
        (s) => `
      <button class="social-link-btn" type="button" data-social-id="${s.id}">
        ${escapeHtml(s.label)} ↗
      </button>`
      )
      .join("");

    $$("[data-social-id]", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        const soc = data.socials.find((s) => s.id === btn.dataset.socialId);
        if (soc) openSocialModal(soc);
      });
    });
  }

  function renderResume() {
    const body = $("#resumeBody");
    if (!body) return;

    body.innerHTML = `
      <div class="resume-header-strip">
        <span><strong>${escapeHtml(data.owner.role)}</strong></span>
        <span>${escapeHtml(data.owner.location)}</span>
        <span>${escapeHtml(data.owner.email)}</span>
      </div>
      <div>
        <h4 class="resume-section-title">Profile Summary</h4>
        <p class="modal-desc">${escapeHtml(data.resume.summary)}</p>
      </div>
      <div>
        <h4 class="resume-section-title">Key Highlights</h4>
        <ul class="resume-highlights">
          ${data.resume.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h4 class="resume-section-title">Experience</h4>
        <div class="timeline-list">
          ${data.experience
            .map(
              (exp) => `
            <div class="timeline-item">
              <span class="timeline-period">${escapeHtml(exp.period)}</span>
              <strong class="timeline-role">${escapeHtml(exp.role)}</strong>
              <span class="timeline-company">${escapeHtml(exp.company)}</span>
              <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div>
        <h4 class="resume-section-title">Tools &amp; Software</h4>
        <div class="resume-tools-row">
          ${data.tools.map((t) => `<span class="spec-chip">${escapeHtml(t.name)}</span>`).join("")}
        </div>
      </div>
      <div class="detail-card detail-card-split">
        <div>
          <span class="detail-label">Education</span>
          <p class="detail-text">${escapeHtml(data.resume.education)}</p>
        </div>
        <div>
          <span class="detail-label">Languages</span>
          <p class="detail-text">${escapeHtml(data.resume.languages)}</p>
        </div>
      </div>
    `;
  }

  /* Render all dynamic content */
  renderMotionCards();
  renderIllustrationCards();
  renderServices();
  renderProcess();
  renderAboutSections();
  renderFaqs();
  renderSocials();
  renderResume();

  /* -------------------------------------------------------------------
     Hero Live Showreel Canvas
     ------------------------------------------------------------------- */
  const heroCanvas = $("#heroReelCanvas");
  if (heroCanvas) {
    const heroReel = new window.MotionReel(heroCanvas, data.heroShowreel.reelId, {
      duration: data.heroShowreel.durationSec,
      startTime: 1.5,
      loop: true
    });
    if (!prefersReducedMotion) heroReel.play();
  }

  $("#heroReelBtn")?.addEventListener("click", () => openVideoModal(data.heroShowreel));
  $("#showreelCardBtn")?.addEventListener("click", () => openVideoModal(data.heroShowreel));

  /* -------------------------------------------------------------------
     Category Filter Tabs + Subfilter Chips
     ------------------------------------------------------------------- */
  const filterTabs = $$(".filter-tab");
  const motionSection = $('[data-section="motion"]');
  const illustrationSection = $('[data-section="illustration"]');

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const f = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (f === "all") {
        motionSection.classList.remove("is-hidden");
        illustrationSection.classList.remove("is-hidden");
      } else if (f === "motion") {
        motionSection.classList.remove("is-hidden");
        illustrationSection.classList.add("is-hidden");
      } else {
        motionSection.classList.add("is-hidden");
        illustrationSection.classList.remove("is-hidden");
      }
    });
  });

  $$("[data-motion-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const val = chip.dataset.motionFilter;
      $$("[data-motion-filter]").forEach((c) => c.classList.toggle("is-active", c === chip));
      $$("#motionGrid .motion-card").forEach((card) => {
        const show = val === "all" || card.dataset.group === val;
        card.classList.toggle("is-filtered-out", !show);
      });
    });
  });

  $$("[data-art-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const val = chip.dataset.artFilter;
      $$("[data-art-filter]").forEach((c) => c.classList.toggle("is-active", c === chip));
      $$("#illustrationGrid .art-card").forEach((card) => {
        const show = val === "all" || card.dataset.group === val;
        card.classList.toggle("is-filtered-out", !show);
      });
    });
  });

  /* -------------------------------------------------------------------
     Generic Modal Open / Close Helpers
     ------------------------------------------------------------------- */
  function openGenericModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeGenericModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    // Restore body scroll only if no modal remains visible
    const anyOpen = $$(".modal").some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  $$("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openGenericModal(btn.dataset.openModal));
  });

  $$("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.dataset.closeModal;
      if (id === "videoModal") closeVideoModal();
      else if (id === "imageModal") closeImageModal();
      else closeGenericModal(id);
    });
  });

  /* -------------------------------------------------------------------
     Video Theater Modal (with Prev/Next, Speed, Loop, Fullscreen, Case Study)
     ------------------------------------------------------------------- */
  const videoPlaylist = [data.heroShowreel, ...data.motionVideos];
  const videoModal = $("#videoModal");
  const videoStage = $("#videoStage");
  const modalReelCanvas = $("#modalReelCanvas");
  const modalNativeVideo = $("#modalNativeVideo");
  const canvasControls = $("#canvasPlayerControls");
  const playPauseBtn = $("#playerPlayPauseBtn");
  const restartBtn = $("#playerRestartBtn");
  const speedBtn = $("#playerSpeedBtn");
  const loopBtn = $("#playerLoopBtn");
  const fullscreenBtn = $("#playerFullscreenBtn");
  const scrubber = $("#playerScrubber");
  const currentTimeEl = $("#playerCurrentTime");
  const totalTimeEl = $("#playerTotalTime");

  const SPEEDS = [0.5, 1, 1.5, 2];
  let speedIdx = 1;
  let activeVideoIdx = 0;
  let activeVideoItem = data.heroShowreel;
  let activeModalReel = null;
  let isScrubbing = false;

  function syncPlayPauseUI(playing) {
    const iconPause = $(".icon-pause", playPauseBtn);
    const iconPlay = $(".icon-play", playPauseBtn);
    iconPause.hidden = !playing;
    iconPlay.hidden = playing;
    playPauseBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  }

  function openVideoModal(item) {
    const foundIdx = videoPlaylist.findIndex((v) => v.id === item.id);
    activeVideoIdx = foundIdx >= 0 ? foundIdx : 0;
    activeVideoItem = item;

    $("#videoModalMeta").textContent = `${item.category.toUpperCase()} · ${String(activeVideoIdx + 1).padStart(2, "0")} / ${String(videoPlaylist.length).padStart(2, "0")} · ${item.durationLabel}`;
    $("#videoModalTitle").textContent = item.title;
    $("#videoModalDesc").textContent = item.brief || item.description;
    $("#videoModalSpecs").innerHTML = (item.specs || [])
      .map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`)
      .join("");

    $("#videoCaseMeta").innerHTML = `
      <div class="case-meta-item"><span>Client</span><strong>${escapeHtml(item.client || "Selected Work")}</strong></div>
      <div class="case-meta-item"><span>Role</span><strong>${escapeHtml(item.role || "Motion Designer")}</strong></div>
      <div class="case-meta-item"><span>Year</span><strong>${escapeHtml(item.year)}</strong></div>
      <div class="case-meta-item"><span>Deliverables</span><strong>${escapeHtml((item.deliverables || item.tags || []).join(" · "))}</strong></div>
    `;

    videoModal.hidden = false;
    document.body.style.overflow = "hidden";

    if (item.videoSrc) {
      modalReelCanvas.hidden = true;
      canvasControls.hidden = true;
      modalNativeVideo.hidden = false;
      modalNativeVideo.src = item.videoSrc;
      modalNativeVideo.currentTime = 0;
      modalNativeVideo.play().catch(() => {});
    } else {
      modalNativeVideo.pause();
      modalNativeVideo.hidden = true;
      modalReelCanvas.hidden = false;
      canvasControls.hidden = false;

      totalTimeEl.textContent = formatTime(item.durationSec);
      currentTimeEl.textContent = "00:00";
      scrubber.value = 0;

      if (!activeModalReel) {
        activeModalReel = new window.MotionReel(modalReelCanvas, item.reelId, {
          duration: item.durationSec,
          loop: true,
          speed: SPEEDS[speedIdx],
          onTimeUpdate: (curr, total, playing) => {
            if (!isScrubbing) {
              scrubber.value = Math.round((curr / total) * 1000);
              currentTimeEl.textContent = formatTime(curr);
            }
            syncPlayPauseUI(playing);
          }
        });
      } else {
        activeModalReel.setSpeed(SPEEDS[speedIdx]);
        activeModalReel.setReel(item.reelId, item.durationSec);
        activeModalReel.resize();
      }
      activeModalReel.play();
      syncPlayPauseUI(true);
    }
  }

  function closeVideoModal() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    videoModal.hidden = true;
    activeModalReel?.pause();
    modalNativeVideo.pause();
    const anyOpen = $$(".modal").some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  $("#videoPrevBtn")?.addEventListener("click", () => {
    const prev = (activeVideoIdx - 1 + videoPlaylist.length) % videoPlaylist.length;
    openVideoModal(videoPlaylist[prev]);
  });

  $("#videoNextBtn")?.addEventListener("click", () => {
    const next = (activeVideoIdx + 1) % videoPlaylist.length;
    openVideoModal(videoPlaylist[next]);
  });

  playPauseBtn?.addEventListener("click", () => {
    if (!activeModalReel) return;
    if (activeModalReel.playing) {
      activeModalReel.pause();
      syncPlayPauseUI(false);
    } else {
      if (activeModalReel.currentTime >= activeModalReel.duration) activeModalReel.seek(0);
      activeModalReel.play();
      syncPlayPauseUI(true);
    }
  });

  restartBtn?.addEventListener("click", () => {
    if (!activeModalReel) return;
    activeModalReel.seek(0);
    activeModalReel.play();
    syncPlayPauseUI(true);
  });

  speedBtn?.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    const mult = SPEEDS[speedIdx];
    speedBtn.textContent = `${mult}×`;
    activeModalReel?.setSpeed(mult);
    showToast(`Playback speed: ${mult}×`);
  });

  loopBtn?.addEventListener("click", () => {
    if (!activeModalReel) return;
    activeModalReel.loop = !activeModalReel.loop;
    loopBtn.classList.toggle("is-active", activeModalReel.loop);
    loopBtn.setAttribute("aria-pressed", String(activeModalReel.loop));
  });

  fullscreenBtn?.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      videoStage?.requestFullscreen?.().catch(() => showToast("Fullscreen not supported in this view"));
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  scrubber?.addEventListener("input", () => {
    if (!activeModalReel) return;
    isScrubbing = true;
    const t = (Number(scrubber.value) / 1000) * activeModalReel.duration;
    currentTimeEl.textContent = formatTime(t);
    activeModalReel.seek(t);
  });

  scrubber?.addEventListener("change", () => {
    isScrubbing = false;
  });

  $("#videoInquireBtn")?.addEventListener("click", () => {
    const title = activeVideoItem?.title || "a motion video project";
    closeVideoModal();
    jumpToInquiry("motion", `Hi Akshay, I'd love to commission a motion film in a similar style to "${title}".`);
  });

  /* -------------------------------------------------------------------
     Illustration Artwork Lightbox Modal
     ------------------------------------------------------------------- */
  const imageModal = $("#imageModal");
  const modalImage = $("#modalImage");
  const imageStage = $("#imageStage");
  const zoomToggleBtn = $("#zoomToggleBtn");
  const downloadArtBtn = $("#downloadArtBtn");
  let activeImageIndex = 0;

  function setZoom(zoomed) {
    imageStage.classList.toggle("is-zoomed", zoomed);
    zoomToggleBtn.setAttribute("aria-pressed", String(zoomed));
    zoomToggleBtn.textContent = zoomed ? "Fit" : "Zoom";
  }

  function showIllustration(index) {
    const list = data.illustrations;
    activeImageIndex = (index + list.length) % list.length;
    const item = list[activeImageIndex];

    $("#imageModalMeta").textContent = `ILLUSTRATION · ${String(activeImageIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")} · ${item.year}`;
    $("#imageModalTitle").textContent = item.title;
    $("#imageModalDesc").textContent = item.description;
    $("#imageDetailsMeta").textContent = `${item.client || "Portfolio Study"} · ${item.tools || "Adobe Illustrator"}`;

    modalImage.src = item.image;
    modalImage.alt = `${item.title} — ${item.category}`;
    downloadArtBtn.href = item.image;
    downloadArtBtn.download = `${item.id}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;

    $("#imagePaletteSwatches").innerHTML = item.palette
      .map(
        (hex) =>
          `<button class="swatch-btn" type="button" style="background:${hex}" data-copy-hex="${hex}" title="Copy ${hex}" aria-label="Copy color ${hex}"></button>`
      )
      .join("");

    $$("[data-copy-hex]", $("#imagePaletteSwatches")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const hex = btn.dataset.copyHex;
        copyText(hex, `Copied color ${hex}`);
      });
    });

    $("#imageModalSpecs").innerHTML = item.specs
      .map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`)
      .join("");
    setZoom(false);
  }

  function openImageModal(index) {
    showIllustration(index);
    imageModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeImageModal() {
    imageModal.hidden = true;
    setZoom(false);
    const anyOpen = $$(".modal").some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  $("#imagePrevBtn")?.addEventListener("click", () => showIllustration(activeImageIndex - 1));
  $("#imageNextBtn")?.addEventListener("click", () => showIllustration(activeImageIndex + 1));
  zoomToggleBtn?.addEventListener("click", () => setZoom(!imageStage.classList.contains("is-zoomed")));
  modalImage?.addEventListener("click", () => setZoom(!imageStage.classList.contains("is-zoomed")));

  $("#imageInquireBtn")?.addEventListener("click", () => {
    const item = data.illustrations[activeImageIndex];
    closeImageModal();
    jumpToInquiry("illustration", `Hi Akshay, I'd love to commission vector illustration work inspired by "${item.title}".`);
  });

  /* -------------------------------------------------------------------
     Social Profile Modal
     ------------------------------------------------------------------- */
  let activeSocial = null;
  function openSocialModal(soc) {
    activeSocial = soc;
    $("#socialModalEyebrow").textContent = "SOCIAL PROFILE";
    $("#socialModalTitle").textContent = soc.label;
    $("#socialModalHandle").textContent = soc.handle;
    $("#socialModalNote").textContent = soc.note;

    const visitBtn = $("#visitSocialBtn");
    const status = $("#socialModalStatus");
    if (soc.url) {
      visitBtn.href = soc.url;
      visitBtn.hidden = false;
      status.textContent = "Direct link configured in data.js.";
    } else {
      visitBtn.hidden = true;
      status.textContent = "Placeholder handle — set the live URL inside data.js when ready.";
    }
    openGenericModal("socialModal");
  }

  $("#copyHandleBtn")?.addEventListener("click", () => {
    if (!activeSocial) return;
    copyText(activeSocial.handle, `Copied ${activeSocial.label} handle: ${activeSocial.handle}`);
  });

  /* -------------------------------------------------------------------
     Resume Modal Actions
     ------------------------------------------------------------------- */
  $("#printResumeBtn")?.addEventListener("click", () => {
    window.print();
  });

  $("#copyResumeBtn")?.addEventListener("click", () => {
    const txt = `${data.owner.name} — ${data.owner.role}\n${data.owner.location} | ${data.owner.email}\n\n${data.resume.summary}\n\nHighlights:\n- ${data.resume.highlights.join("\n- ")}`;
    copyText(txt, "Resume summary copied to clipboard");
  });

  /* -------------------------------------------------------------------
     Keyboard Shortcuts
     ------------------------------------------------------------------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!videoModal.hidden) closeVideoModal();
      else if (!imageModal.hidden) closeImageModal();
      else {
        $$(".modal").forEach((m) => {
          if (!m.hidden) closeGenericModal(m.id);
        });
      }
      return;
    }

    if (!imageModal.hidden) {
      if (e.key === "ArrowLeft") showIllustration(activeImageIndex - 1);
      if (e.key === "ArrowRight") showIllustration(activeImageIndex + 1);
    } else if (!videoModal.hidden) {
      if (e.key === "ArrowLeft") {
        const prev = (activeVideoIdx - 1 + videoPlaylist.length) % videoPlaylist.length;
        openVideoModal(videoPlaylist[prev]);
      } else if (e.key === "ArrowRight") {
        const next = (activeVideoIdx + 1) % videoPlaylist.length;
        openVideoModal(videoPlaylist[next]);
      } else if (e.key === " " && !modalReelCanvas.hidden && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        playPauseBtn?.click();
      }
    }
  });

  /* -------------------------------------------------------------------
     Copy Email & Working Contact Form (with mailto + Copy Draft!)
     ------------------------------------------------------------------- */
  $("#copyEmailBtn")?.addEventListener("click", () => {
    copyText(data.owner.email, "Email address copied to clipboard");
  });

  let lastDraftText = "";

  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const note = $("#formNote");
    const successActions = $("#formSuccessActions");
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const topicLabel = form.topic.options[form.topic.selectedIndex].text;
    const message = form.message.value.trim();

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.classList.add("is-error");
      note.textContent = "Please fill in your name, a valid email, and a short message.";
      successActions.hidden = true;
      return;
    }

    const subject = `Portfolio Inquiry — ${topicLabel} (${name})`;
    const body = `Hi Akshay,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${topicLabel}\n\n${message}\n`;
    lastDraftText = `To: ${data.owner.email}\nSubject: ${subject}\n\n${body}`;

    $("#formMailtoBtn").href = `mailto:${data.owner.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    successActions.hidden = false;

    note.classList.remove("is-error");
    note.textContent = `Thanks, ${name}! Your inquiry is ready — click below to open your email app or copy the draft.`;
    showToast("Inquiry ready to send");
  });

  $("#formCopyDraftBtn")?.addEventListener("click", () => {
    if (lastDraftText) copyText(lastDraftText, "Formatted inquiry draft copied");
  });

  /* -------------------------------------------------------------------
     Scroll Spy for Active Nav Highlight
     ------------------------------------------------------------------- */
  const navLinks = $$(".site-nav a[data-nav]");
  const trackedSections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    trackedSections.forEach((sec) => spy.observe(sec));
  }

  /* -------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
