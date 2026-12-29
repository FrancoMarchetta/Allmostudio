/* Allmost Studio — vanilla JavaScript interactions */
(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Hero photo slideshow ---------- */
  function initHeroSlideshow() {
    const root = $("#hero-slideshow");
    if (!root) return;

    const slides = $$(".hero-slide", root);
    const dots = $$(".hero-dot");
    const label = $("#hero-slide-label");
    const toggle = $("#hero-toggle");
    if (slides.length < 2 || !dots.length) return;

    const duration = Math.max(2000, Number(root.dataset.autoplay) || 5500);
    let index = 0;
    let autoplay = !reduceMotion.matches;
    let inView = true;
    let elapsed = 0;
    let lastTime = 0;
    let frame = null;

    const canRun = () => autoplay && inView && !document.hidden;

    const activeFill = () => $(".hero-dot.is-active .hero-dot-fill");

    const stopLoop = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      lastTime = 0;
    };

    const tick = (time) => {
      frame = null;
      if (!canRun()) {
        lastTime = 0;
        return;
      }

      if (!lastTime) lastTime = time;
      elapsed += Math.min(time - lastTime, 250);
      lastTime = time;

      const ratio = Math.min(1, elapsed / duration);
      const fill = activeFill();
      if (fill) fill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

      if (elapsed >= duration) goTo(index + 1);

      if (canRun()) frame = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (canRun()) {
        if (frame === null) {
          lastTime = 0;
          frame = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const setUI = () => {
      if (!toggle) return;
      toggle.classList.toggle("is-paused", !autoplay);
      toggle.setAttribute("aria-label", autoplay ? "Hero-Slideshow pausieren" : "Hero-Slideshow abspielen");
    };

    const goTo = (nextIndex) => {
      index = ((nextIndex % slides.length) + slides.length) % slides.length;
      elapsed = 0;
      lastTime = 0;

      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === index);
      });

      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
        const fill = $(".hero-dot-fill", dot);
        if (fill) {
          fill.style.transform = "scaleX(" + (active && !autoplay ? 1 : 0) + ")";
        }
      });

      if (label) label.textContent = slides[index].dataset.label || "";
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.heroSlide) || i);
        syncLoop();
      });
    });

    if (toggle) {
      toggle.addEventListener("click", () => {
        autoplay = !autoplay;
        if (autoplay) {
          elapsed = 0;
          lastTime = 0;
          goTo(index);
        }
        setUI();
        syncLoop();
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            syncLoop();
          });
        },
        { threshold: 0.08 }
      );
      observer.observe(root);
    }

    document.addEventListener("visibilitychange", syncLoop);

    goTo(0);
    setUI();
    syncLoop();
  }

  /* ---------- Header & mobile menu ---------- */
  function initHeader() {
    const header = $("#site-header");
    const toggle = $("#menu-toggle");
    const menu = $("#mobile-menu");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!toggle || !menu) return;

    const inertTargets = [$("#main"), $(".site-footer")].filter(Boolean);
    const firstMenuLink = $("a", menu);

    const setMenu = (open, returnFocus = false) => {
      const isOpen = Boolean(open);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
      menu.hidden = !isOpen;
      document.documentElement.classList.toggle("menu-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      inertTargets.forEach((el) => {
        el.inert = isOpen;
      });

      if (isOpen && firstMenuLink) {
        firstMenuLink.focus({ preventScroll: true });
      } else if (!isOpen && returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        event.preventDefault();
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040 && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* ---------- Active navigation link ---------- */
  function initScrollSpy() {
    const links = $$(".nav-link[data-nav]");
    if (!links.length || !("IntersectionObserver" in window)) return;

    const bySection = new Map(links.map((link) => [link.dataset.nav, link]));

    const setActive = (id) => {
      links.forEach((link) => {
        const active = link.dataset.nav === id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    bySection.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 260) setActive("");
      },
      { passive: true }
    );
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    const showAll = () => elements.forEach((el) => el.classList.add("is-visible"));

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Non-commercial / commercial rate toggle ---------- */
  function initRateToggle() {
    const buttons = $$(".rate-toggle-btn");
    const definition = $("#rate-definition");
    const cells = $$(".rate-table td[data-noncommercial][data-commercial]");
    if (!buttons.length || !cells.length) return;

    const definitions = {
      noncommercial: "Für private Shootings, Editorial-Arbeit und unbezahlte Projekte.",
      commercial: "Für bezahlte Kundenaufträge, Werbung, Markenkampagnen und kommerzielle Produktionen."
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const rate = button.dataset.rate;
        if (!rate || !(rate in definitions)) return;

        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        cells.forEach((cell) => {
          const value = cell.dataset[rate];
          const valueEl = $(".rate-value", cell);
          if (!valueEl || valueEl.textContent === value) return;

          valueEl.textContent = value;
          if (!reduceMotion.matches) {
            valueEl.classList.remove("is-updating");
            void valueEl.offsetWidth;
            valueEl.classList.add("is-updating");
          }
        });

        if (definition) definition.textContent = definitions[rate];
      });
    });
  }

  /* ---------- Equipment tabs (with keyboard support) ---------- */
  function initTabs() {
    const tabs = $$(".tab-btn");
    if (!tabs.length) return;

    const selectTab = (tab, shouldFocus = false) => {
      tabs.forEach((item) => {
        const selected = item === tab;
        const panel = document.getElementById(item.getAttribute("aria-controls"));

        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        item.classList.toggle("is-active", selected);

        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle("is-active", selected);
        }
      });

      if (shouldFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;

        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          selectTab(tabs[nextIndex], true);
        }
      });
    });

    selectTab(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0]);
  }

  /* ---------- Gallery lightbox ---------- */
  function initLightbox() {
    const dialog = $("#lightbox");
    const items = $$(".work-item");
    if (!dialog || !items.length || typeof dialog.showModal !== "function") return;

    const image = $("#lightbox-img");
    const title = $("#lightbox-title");
    const category = $("#lightbox-cat");
    const count = $("#lightbox-count");
    const closeButton = $("#lightbox-close");
    const prevButton = $("#lightbox-prev");
    const nextButton = $("#lightbox-next");

    const gallery = items.map((item) => {
      const img = $("img", item);
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") : "",
        title: item.dataset.title || "",
        category: item.dataset.category || ""
      };
    });

    let current = 0;

    const render = (index, animate = true) => {
      current = (index + gallery.length) % gallery.length;
      const entry = gallery[current];

      if (image) {
        image.src = entry.src;
        image.alt = entry.alt;
        if (animate && !reduceMotion.matches) {
          image.style.animation = "none";
          void image.offsetWidth;
          image.style.animation = "";
        }
      }
      if (title) title.textContent = entry.title;
      if (category) category.textContent = entry.category;
      if (count) count.textContent = String(current + 1).padStart(2, "0") + " / " + String(gallery.length).padStart(2, "0");
    };

    const open = (index) => {
      render(index, false);
      dialog.showModal();
      document.documentElement.classList.add("lightbox-open");
    };

    const close = () => {
      if (dialog.open) dialog.close();
    };

    items.forEach((item, index) => {
      item.addEventListener("click", () => open(index));
    });

    if (closeButton) closeButton.addEventListener("click", close);
    if (prevButton) prevButton.addEventListener("click", () => render(current - 1));
    if (nextButton) nextButton.addEventListener("click", () => render(current + 1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        render(current - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        render(current + 1);
      }
    });

    dialog.addEventListener("close", () => {
      document.documentElement.classList.remove("lightbox-open");
    });
  }

  /* ---------- Reviews carousel ---------- */
  function initReviews() {
    const track = $("#reviews-track");
    const prev = $("#review-prev");
    const next = $("#review-next");
    const progress = $("#reviews-progress-bar");
    const status = $("#reviews-status");
    if (!track || !prev || !next) return;

    const cards = $$(".review-card", track);
    if (!cards.length) return;

    let frame = null;

    const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);

    const update = () => {
      frame = null;
      const max = maxScroll();
      const left = track.scrollLeft;

      if (max <= 1) {
        prev.disabled = true;
        next.disabled = true;
        if (progress) progress.style.transform = "scaleX(1)";
        return;
      }

      prev.disabled = left <= 2;
      next.disabled = left >= max - 2;
      if (progress) {
        const ratio = Math.max(0.12, Math.min(1, left / max));
        progress.style.transform = "scaleX(" + ratio.toFixed(3) + ")";
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const stepSize = () => {
      const first = cards[0];
      if (!first) return track.clientWidth;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    const go = (direction) => {
      const amount = direction * stepSize();
      const target = Math.max(0, Math.min(maxScroll(), track.scrollLeft + amount));

      track.scrollBy({
        left: amount,
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });

      if (status) {
        const index = Math.round(target / Math.max(1, stepSize()));
        const shown = Math.min(cards.length, Math.max(0, index) + 1);
        status.textContent = "Bewertung " + shown + " von " + cards.length + " angezeigt";
      }
    };

    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);

    update();
  }

  /* ---------- Studio tour slideshow ---------- */
  function initStudioSlideshow() {
    const root = $("#studio-slideshow");
    if (!root) return;

    const stage = $("#slideshow-stage", root);
    const slides = $$(".slide", root);
    const thumbs = $$(".thumb", root);
    const thumbsBar = $("#slideshow-thumbs", root);
    const chip = $("#slide-chip", root);
    const title = $("#slide-title", root);
    const text = $("#slide-text", root);
    const caption = $("#slideshow-caption", root);
    const counter = $("#slide-current", root);
    const progress = $("#slideshow-progress", root);
    const toggle = $("#slideshow-toggle", root);
    const toggleLabel = $("#slideshow-toggle-label", root);
    const autoNote = $("#slideshow-autonote", root);
    const prev = $("#slideshow-prev", root);
    const next = $("#slideshow-next", root);

    if (!stage || slides.length < 2) return;

    const duration = Math.max(2000, Number(root.dataset.autoplay) || 5000);
    const seconds = Math.round(duration / 1000);
    const pad = (number) => String(number).padStart(2, "0");

    let index = 0;
    let autoplay = !reduceMotion.matches;
    let hoverPaused = false;
    let inView = true;
    let elapsed = 0;
    let lastTime = 0;
    let frame = null;

    const canRun = () => autoplay && inView && !hoverPaused && !document.hidden;

    const stopLoop = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      lastTime = 0;
    };

    const tick = (time) => {
      frame = null;
      if (!canRun()) {
        lastTime = 0;
        return;
      }

      if (!lastTime) lastTime = time;
      elapsed += Math.min(time - lastTime, 250);
      lastTime = time;

      const ratio = Math.min(1, elapsed / duration);
      if (progress) progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

      if (elapsed >= duration) goTo(index + 1, { auto: true });

      if (canRun()) frame = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (canRun()) {
        if (frame === null) {
          lastTime = 0;
          frame = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const setAutoplayUI = () => {
      if (toggle) {
        toggle.classList.toggle("is-paused", !autoplay);
        toggle.setAttribute("aria-label", autoplay ? "Slideshow pausieren" : "Slideshow abspielen");
      }
      if (toggleLabel) toggleLabel.textContent = autoplay ? "Pause" : "Abspielen";
      if (autoNote) autoNote.textContent = autoplay
        ? "Auto-Play · " + seconds + " s pro Foto"
        : "Pausiert · stöbere in deinem Tempo";
      if (caption) caption.setAttribute("aria-live", autoplay ? "off" : "polite");
    };

    const centerThumb = (thumb) => {
      if (!thumbsBar || !thumb) return;
      if (thumbsBar.scrollWidth <= thumbsBar.clientWidth + 4) return;

      const barRect = thumbsBar.getBoundingClientRect();
      const thumbRect = thumb.getBoundingClientRect();
      const target =
        thumbsBar.scrollLeft +
        (thumbRect.left - barRect.left) -
        (thumbsBar.clientWidth - thumbRect.width) / 2;

      thumbsBar.scrollTo({
        left: Math.max(0, target),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    };

    const goTo = (nextIndex, options = {}) => {
      index = ((nextIndex % slides.length) + slides.length) % slides.length;
      elapsed = 0;
      lastTime = 0;
      if (progress) progress.style.transform = "scaleX(0)";

      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      thumbs.forEach((thumb, i) => {
        const active = i === index;
        thumb.classList.toggle("is-active", active);
        if (active) {
          thumb.setAttribute("aria-current", "true");
        } else {
          thumb.removeAttribute("aria-current");
        }
      });

      const data = slides[index].dataset;
      if (chip) chip.textContent = data.chip || "";
      if (title) title.textContent = data.title || "";
      if (text) text.textContent = data.text || "";
      if (counter) counter.textContent = pad(index + 1);

      if (caption && !reduceMotion.matches) {
        caption.classList.remove("is-updating");
        void caption.offsetWidth;
        caption.classList.add("is-updating");
      }

      if (!options.fromThumb) centerThumb(thumbs[index]);
    };

    if (prev) prev.addEventListener("click", () => goTo(index - 1));
    if (next) next.addEventListener("click", () => goTo(index + 1));

    thumbs.forEach((thumb, i) => {
      thumb.addEventListener("click", () => {
        goTo(Number(thumb.dataset.slideTo) || i, { fromThumb: true });
      });
    });

    stage.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    let touchStartX = null;
    stage.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null) return;
        const delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 45) goTo(index + (delta < 0 ? 1 : -1));
      },
      { passive: true }
    );

    root.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      hoverPaused = true;
      stopLoop();
    });
    root.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      hoverPaused = false;
      syncLoop();
    });

    if (toggle) {
      toggle.addEventListener("click", () => {
        autoplay = !autoplay;
        if (autoplay) hoverPaused = false;
        setAutoplayUI();
        syncLoop();
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            syncLoop();
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(root);
    }

    document.addEventListener("visibilitychange", syncLoop);

    goTo(0);
    setAutoplayUI();
    syncLoop();
  }

  /* ---------- Booking form ---------- */
  function initBookingForm() {
    const form = $("#booking-form");
    if (!form) return;

    const status = $("#form-status");
    const mailtoLink = $("#form-mailto");
    const copyButton = $("#copy-request");
    const studioSelect = $("#studio-select");
    const dateInput = $("#date");

    if (dateInput) {
      const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
      dateInput.min = today.toISOString().slice(0, 10);
    }

    const rules = {
      name: {
        el: $("#name"),
        validate: (value) => (value.trim().length >= 2 ? "" : "Bitte gib deinen Namen an.")
      },
      email: {
        el: $("#email"),
        validate: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Bitte gib eine gültige E-Mail-Adresse ein.")
      },
      project: {
        el: $("#project"),
        validate: (value) => (value ? "" : "Bitte wähle eine Projektart.")
      },
      message: {
        el: $("#message"),
        validate: (value) =>
          value.trim().length >= 10 ? "" : "Erzähl uns etwas mehr über dein Projekt (mindestens 10 Zeichen)."
      },
      privacy: {
        el: $("#privacy"),
        validate: (_, el) => (el.checked ? "" : "Bitte akzeptiere die Datenschutzerklärung, damit wir antworten können.")
      }
    };

    const setError = (key, message) => {
      const el = rules[key].el;
      if (!el) return;
      const field = el.closest(".field");
      const error = document.getElementById(el.id + "-error");
      if (field) field.classList.toggle("has-error", Boolean(message));
      el.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) {
        error.textContent = message;
        error.hidden = !message;
      }
    };

    const validateField = (key) => {
      const rule = rules[key];
      if (!rule.el) return true;
      const message = rule.validate(rule.el.value, rule.el);
      setError(key, message);
      return !message;
    };

    const revalidateIfNeeded = (key) => {
      const field = rules[key].el.closest(".field");
      if (field && field.classList.contains("has-error")) validateField(key);
    };

    Object.keys(rules).forEach((key) => {
      const el = rules[key].el;
      if (!el) return;
      const eventName = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, () => revalidateIfNeeded(key));
    });

    let requestBody = "";

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (error) {
          // Clipboard permission can be denied — fall back to the legacy copy command.
        }
      }
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-1000px";
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      helper.remove();
      return copied;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      Object.keys(rules).forEach((key) => {
        const valid = validateField(key);
        if (!valid && !firstInvalid) firstInvalid = rules[key].el;
      });

      if (firstInvalid) {
        if (status) status.hidden = true;
        firstInvalid.focus();
        return;
      }

      const value = (id) => {
        const el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };

      const name = value("name");
      const email = value("email");
      const phone = value("phone");
      const project = value("project");
      const studio = value("studio-select") || "Noch unsicher – hilf mir bei der Wahl";
      const rawDate = value("date");
      const message = value("message");

      let dateLabel = "";
      if (rawDate) {
        const parsed = new Date(rawDate + "T00:00:00");
        dateLabel = Number.isNaN(parsed.getTime())
          ? rawDate
          : parsed.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
      }

      const lines = [
        "Hallo Allmost Studio,",
        "",
        "ich möchte gern eine Studio-Buchung anfragen.",
        "",
        "Name: " + name,
        "E-Mail: " + email,
        phone ? "Telefon: " + phone : null,
        "Projektart: " + project,
        "Studio: " + studio,
        dateLabel ? "Wunschdatum: " + dateLabel : null,
        "",
        "Projektdetails:",
        message,
        "",
        "Gesendet über die Website des Allmost Studio."
      ].filter((line) => line !== null);

      const subject = "Studio-Anfrage – " + project + " – " + name;
      requestBody = lines.join("\r\n");
      const mailto = "mailto:info@allmostudio.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(requestBody);

      if (mailtoLink) mailtoLink.href = mailto;
      if (copyButton) copyButton.textContent = "Anfrage kopieren";

      if (status) {
        status.hidden = false;
        status.scrollIntoView({
          behavior: reduceMotion.matches ? "auto" : "smooth",
          block: "nearest"
        });
      }

      window.setTimeout(() => {
        window.location.href = mailto;
      }, 60);
    });

    if (copyButton) {
      copyButton.addEventListener("click", async () => {
        if (!requestBody) return;
        let copied = false;
        try {
          copied = await copyText(requestBody);
        } catch (error) {
          copied = false;
        }
        copyButton.textContent = copied ? "Kopiert!" : "Kopieren fehlgeschlagen — bitte den Text manuell markieren";
        window.setTimeout(() => {
          copyButton.textContent = "Anfrage kopieren";
        }, 2600);
      });
    }

    $$("[data-book-studio]").forEach((link) => {
      link.addEventListener("click", () => {
        if (!studioSelect) return;
        const wanted = link.dataset.bookStudio;
        const option = Array.from(studioSelect.options).find((item) => item.value === wanted);
        if (!option) return;
        studioSelect.value = wanted;
        if (!reduceMotion.matches) {
          studioSelect.classList.remove("is-prefilled");
          void studioSelect.offsetWidth;
          studioSelect.classList.add("is-prefilled");
        }
      });
    });
  }

  /* ---------- Small utilities ---------- */
  function initYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function initToTop() {
    const button = $("#to-top");
    if (!button) return;

    const update = () => {
      const visible = window.scrollY > 700;
      button.classList.toggle("is-visible", visible);
      button.tabIndex = visible ? 0 : -1;
      button.setAttribute("aria-hidden", String(!visible));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  }

  initHeroSlideshow();
  initHeader();
  initScrollSpy();
  initReveal();
  initStudioSlideshow();
  initRateToggle();
  initTabs();
  initLightbox();
  initReviews();
  initBookingForm();
  initYear();
  initToTop();
})();
