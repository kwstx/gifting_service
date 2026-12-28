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

  // Interactive Carousel Stepper (1..4)
  const stepData = {
    1: { title: "Eng — Platform team", meta: "12 People · 1 Manager" },
    2: { title: "Q4 Performance Cycle", meta: "90% Faster · Auto-synthesized" },
    3: { title: "Continuous Feedback", meta: "93% Satisfaction · Zero nagging" },
    4: { title: "Company Goals — FY26", meta: "8 Active Objectives · On track" },
  };

  const stepButtons = document.querySelectorAll(".step-btn");
  const dirTitle = document.getElementById("dirTitle");
  const dirMeta = document.getElementById("dirMeta");

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.dataset.step;
      stepButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
        const existingRing = b.querySelector(".step-progress-ring");
        if (existingRing) existingRing.remove();
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      // Attach progress arc to active step circle
      const circle = btn.querySelector(".step-circle");
      if (circle && !circle.querySelector(".step-progress-ring")) {
        const ringNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ringNS, "svg");
        svg.setAttribute("class", "step-progress-ring");
        svg.setAttribute("viewBox", "0 0 36 36");
        svg.setAttribute("aria-hidden", "true");

        const track = document.createElementNS(ringNS, "circle");
        track.setAttribute("class", "ring-track");
        track.setAttribute("cx", "18");
        track.setAttribute("cy", "18");
        track.setAttribute("r", "16");

        const arc = document.createElementNS(ringNS, "circle");
        arc.setAttribute("class", "ring-arc");
        arc.setAttribute("cx", "18");
        arc.setAttribute("cy", "18");
        arc.setAttribute("r", "16");

        svg.appendChild(track);
        svg.appendChild(arc);
        circle.prepend(svg);
      }

      if (stepData[step]) {
        dirTitle.textContent = stepData[step].title;
        dirMeta.textContent = stepData[step].meta;
      }
    });
  });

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

  // Sarah's Journey 5-Step Interactive Carousel
  const journeyButtons = document.querySelectorAll(".journey-step-btn");
  const journeySlides = document.querySelectorAll(".journey-slide");

  journeyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetStep = btn.dataset.journeyStep;

      journeyButtons.forEach((b) => {
        const isActive = b.dataset.journeyStep === targetStep;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      journeySlides.forEach((slide) => {
        slide.classList.toggle("active", slide.dataset.journeySlide === targetStep);
      });
    });
  });
});
