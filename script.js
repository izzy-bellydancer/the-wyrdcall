/* ==========================================================================
   THE WYRDCALL — Lightweight Interactive Enhancements (No Build Step)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Live Countdown Timer to June 12, 2027 (Edmonton MDT)
  const countdownEl = document.getElementById("countdown");
  if (countdownEl) {
    const targetTime = new Date(countdownEl.getAttribute("data-target")).getTime();
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minutesEl = document.getElementById("cd-minutes");
    const secondsEl = document.getElementById("cd-seconds");

    function updateCountdown() {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        daysEl.textContent = "0";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days);
      hoursEl.textContent = String(hours).padStart(2, "0");
      minutesEl.textContent = String(minutes).padStart(2, "0");
      secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 3. Add to Calendar (.ics download for Apple, Google, Outlook)
  const calendarBtn = document.getElementById("add-to-calendar-btn");
  if (calendarBtn) {
    calendarBtn.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//The Wyrdcall//Edmonton 2027//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:the-wyrdcall-2027@thewyrdcall.ca",
        "DTSTAMP:20261220T000000Z",
        "DTSTART;VALUE=DATE:20270612",
        "DTEND;VALUE=DATE:20270614",
        "SUMMARY:The Wyrdcall — Edmonton 2027 Inaugural Festival",
        "LOCATION:Edmonton, Alberta (Venue TBD)",
        "DESCRIPTION:The Wyrdcall Edmonton 2027 Inaugural Festival featuring headliner Daewen of the Stygian Collective, workshops, The Shadow Stage, and Vendor Bazaar. More info: https://thewyrdcall.ca",
        "URL:https://thewyrdcall.ca",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "the-wyrdcall-2027.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  // 4. Pre-Launch Modal for Coming-Soon Buttons
  const modal = document.getElementById("launch-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = modal ? modal.querySelector(".modal-close") : null;

  function openModal(title, message) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalBody.textContent = message;
    modal.hidden = false;
    closeBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  document.querySelectorAll("[data-coming-soon]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const title = trigger.getAttribute("data-modal-title") || "Coming Soon";
      const message =
        trigger.getAttribute("data-modal-message") ||
        "Details for The Wyrdcall Edmonton 2027 are launching soon. Join the mailing list below to be the first to know.";
      openModal(title, message);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  // 5. Mailing List Form Feedback (preview until Formspree/MailerLite action URL is added)
  const newsletterForm = document.getElementById("newsletter-form");
  const formStatus = document.getElementById("form-status");

  if (newsletterForm && formStatus) {
    newsletterForm.addEventListener("submit", (e) => {
      const action = newsletterForm.getAttribute("action") || "";
      if (!action || action === "#") {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        if (emailInput && emailInput.value.trim()) {
          formStatus.textContent =
            "Thank you — your thread is noted. (Connect Formspree or MailerLite in index.html to collect live signups.)";
          emailInput.value = "";
        }
      }
    });
  }
});