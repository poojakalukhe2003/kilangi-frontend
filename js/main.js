/* =====================================================
   MAIN JS – KILANGI (FINAL SUBMISSION)
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initExploreTabs();
  initSearchUX();
  initHeaderScroll();
  initTestimonialHover();
  initSmoothScroll();
  initButtonFeedback();
});

/* =====================================================
   1. EXPLORE BESTSELLER TABS
===================================================== */
function initExploreTabs() {
  const tabs = document.querySelectorAll(".explore-tabs .tab");
  const products = document.querySelectorAll(".product-card");

  if (!tabs.length || !products.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Simple UI refresh animation (frontend demo)
      products.forEach((card, index) => {
        card.style.opacity = "0";
        setTimeout(() => {
          card.style.opacity = "1";
        }, 120 + index * 80);
      });
    });
  });
}

/* =====================================================
   2. SEARCH INPUT UX
===================================================== */
function initSearchUX() {
  const searchInput = document.querySelector(".search-wrapper input");

  if (!searchInput) return;

  searchInput.addEventListener("focus", () => {
    searchInput.style.background = "#ffffff";
  });

  searchInput.addEventListener("blur", () => {
    searchInput.style.background = "#efe9e3";
  });

  // Clear on ESC
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchInput.value = "";
      searchInput.blur();
    }
  });
}

/* =====================================================
   3. HEADER SCROLL EFFECT
===================================================== */
function initHeaderScroll() {
  const header = document.querySelector(".header");

  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/* =====================================================
   4. TESTIMONIAL CARD HOVER
===================================================== */
function initTestimonialHover() {
  const cards = document.querySelectorAll(".testimonial-card");

  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-4px)";
      card.style.transition = "0.3s ease";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });
}

/* =====================================================
   5. SMOOTH SCROLL FOR ANCHORS
===================================================== */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}

/* =====================================================
   6. BUTTON CLICK FEEDBACK
===================================================== */
function initButtonFeedback() {
  const buttons = document.querySelectorAll("a, button");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.add("clicked");
      setTimeout(() => {
        btn.classList.remove("clicked");
      }, 150);
    });
  });
}