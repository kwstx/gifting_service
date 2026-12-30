// Subtle interactive polish while preserving the exact initial visual state

document.addEventListener("DOMContentLoaded", () => {
  // Interactive Directory Tabs
  const tabs = document.querySelectorAll(".dir-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
    });
  });

  // Interactive Hero Showcase Carousel (1..4) with Circular Progress Timer
  const stepButtons = Array.from(document.querySelectorAll(".step-btn"));
  const showcaseViews = Array.from(document.querySelectorAll(".showcase-view"));
  const SHOWCASE_STEP_MS = 5000;
  let showcaseCurrentStep = 1;
  let showcaseTimer = null;

  function activateShowcaseStep(stepNum) {
    showcaseCurrentStep = Number(stepNum);
    if (showcaseTimer) {
      clearTimeout(showcaseTimer);
      showcaseTimer = null;
    }

    stepButtons.forEach((b) => {
      const isActive = Number(b.dataset.step) === showcaseCurrentStep;
      b.classList.remove("is-running");
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", isActive ? "true" : "false");

      if (isActive) {
        b.style.setProperty("--showcase-duration", `${SHOWCASE_STEP_MS}ms`);
        // Force reflow so the SVG stroke animation restarts cleanly from 0%
        void b.offsetWidth;
        b.classList.add("is-running");
      }
    });

    showcaseViews.forEach((view) => {
      view.classList.toggle(
        "active",
        Number(view.dataset.showcaseView) === showcaseCurrentStep
      );
    });

    showcaseTimer = setTimeout(() => {
      const nextStep = (showcaseCurrentStep % stepButtons.length) + 1;
      activateShowcaseStep(nextStep);
    }, SHOWCASE_STEP_MS);
  }

  if (stepButtons.length && showcaseViews.length) {
    stepButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateShowcaseStep(btn.dataset.step);
      });
    });

    activateShowcaseStep(1);
  }

  // Interactive "Recommend for promotion" toggle on Showcase Slide 4
  const perspPromoToggle = document.getElementById("perspPromoToggle");
  if (perspPromoToggle) {
    perspPromoToggle.addEventListener("click", () => {
      const isPressed = perspPromoToggle.getAttribute("aria-pressed") === "true";
      perspPromoToggle.setAttribute("aria-pressed", isPressed ? "false" : "true");
    });
  }

  // Floating Windy AI Chat Dock interaction
  const windyInput = document.getElementById("windyInput");
  const windyForm = document.getElementById("windyForm");
  const windyChips = document.querySelectorAll(".windy-chip");
  const heroAiDemoBtn = document.getElementById("heroAiDemoBtn");

  windyChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      windyInput.value = chip.dataset.prompt || chip.textContent.trim();
      windyInput.focus();
    });
  });

  if (heroAiDemoBtn) {
    heroAiDemoBtn.addEventListener("click", () => {
      windyInput.value = "Start product demo";
      windyInput.focus();
    });
  }

  if (windyForm) {
    windyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!windyInput.value.trim()) {
        windyInput.focus();
        return;
      }
      windyInput.value = "";
      windyInput.placeholder = "Windy is preparing your walkthrough...";
      setTimeout(() => {
        windyInput.placeholder = "Ask any question!";
      }, 2800);
    });
  }

  // Use Cases Carousel Next/Toggle Scroll Button
  const usecasesTrack = document.getElementById("usecasesTrack");
  const usecasesNextBtn = document.getElementById("usecasesNextBtn");
  if (usecasesTrack && usecasesNextBtn) {
    usecasesNextBtn.addEventListener("click", () => {
      const maxScroll = usecasesTrack.scrollWidth - usecasesTrack.clientWidth;
      if (usecasesTrack.scrollLeft >= maxScroll - 16) {
        usecasesTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        usecasesTrack.scrollBy({ left: 400, behavior: "smooth" });
      }
    });
  }

  // Sarah's Journey 5-Step Interactive Carousel with Circular Progress Timer
  const journeyButtons = Array.from(document.querySelectorAll(".journey-step-btn"));
  const journeySlides = Array.from(document.querySelectorAll(".journey-slide"));
  const JOURNEY_STEP_MS = 6000;
  let journeyCurrentStep = 1;
  let journeyTimer = null;

  function activateJourneyStep(stepNum) {
    journeyCurrentStep = Number(stepNum);
    if (journeyTimer) {
      clearTimeout(journeyTimer);
      journeyTimer = null;
    }

    journeyButtons.forEach((b) => {
      const isActive = Number(b.dataset.journeyStep) === journeyCurrentStep;
      b.classList.remove("is-running");
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", isActive ? "true" : "false");

      if (isActive) {
        // Force reflow so the SVG stroke animation restarts cleanly from 0%
        void b.offsetWidth;
        b.classList.add("is-running");
      }
    });

    journeySlides.forEach((slide) => {
      slide.classList.toggle(
        "active",
        Number(slide.dataset.journeySlide) === journeyCurrentStep
      );
    });

    journeyTimer = setTimeout(() => {
      const nextStep = (journeyCurrentStep % journeyButtons.length) + 1;
      activateJourneyStep(nextStep);
    }, JOURNEY_STEP_MS);
  }

  if (journeyButtons.length && journeySlides.length) {
    journeyButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateJourneyStep(btn.dataset.journeyStep);
      });
    });

    activateJourneyStep(1);
  }

  // Responsive proportional scaling for the "Real feedback from real users" collage
  const feedbackCollage = document.getElementById("feedbackCollage");
  const feedbackViewport = feedbackCollage?.parentElement;
  function updateFeedbackCollageScale() {
    if (!feedbackCollage || !feedbackViewport) return;
    const baseWidth = 1210;
    const baseHeight = 540;
    const availWidth = Math.max(320, feedbackViewport.clientWidth - 48);
    const scale = Math.min(1, availWidth / baseWidth);
    feedbackCollage.style.transform = scale < 1 ? `scale(${scale})` : "";
    feedbackViewport.style.height = scale < 1 ? `${Math.ceil(baseHeight * scale) + 18}px` : "";
  }
  updateFeedbackCollageScale();
  window.addEventListener("resize", updateFeedbackCollageScale);
});
