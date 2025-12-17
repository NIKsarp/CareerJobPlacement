// --------------------------------------------
// DOM Elements Start
// ELEMENTS

const mobileMenu = document.getElementById("mobile-menu");
const navList = document.getElementById("nav-list");
const navbar = document.querySelector(".nav");
const testimonialContainer = document.getElementById("testimonial-container");
const testimonials = document.querySelectorAll(".testimonial__item");
const prevBtn = document.querySelector(".testimonial__btn--prev");
const nextBtn = document.querySelector(".testimonial__btn--next");
const contactForm = document.getElementById("contact-form");
const currentYearElement = document.getElementById("currentYear");

// DOM Elements End
// --------------------------------------------

// --------------------------------------------
// Navigation Functions Start

function toggleMobileMenu() {
  mobileMenu.classList.toggle("nav__toggle--active");
  navList.classList.toggle("nav__list--active");
}

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("nav--scrolled");
  } else {
    navbar.classList.remove("nav--scrolled");
  }
}

function smoothScroll(e) {
  e.preventDefault();
  const targetId = this.getAttribute("href");
  if (targetId === "#") return;

  const targetElement = document.querySelector(targetId);
  if (targetElement) {
    mobileMenu.classList.remove("nav__toggle--active");
    navList.classList.remove("nav__list--active");

    const headerHeight = 70;
    const targetPosition = targetElement.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }
}

// Navigation Functions End
// --------------------------------------------

// --------------------------------------------
// Testimonial Slider Functions Start

let currentTestimonial = 0;
let testimonialInterval;

function updateTestimonial() {
  if (!testimonials.length || !testimonialContainer) return;

  const width = testimonials[0].offsetWidth;
  testimonialContainer.style.transform = `translateX(-${
    currentTestimonial * width
  }px)`;
}

function nextTestimonial() {
  if (!testimonials.length) return;

  const testimonialCount = testimonials.length;
  currentTestimonial = (currentTestimonial + 1) % testimonialCount;
  updateTestimonial();
}

function prevTestimonial() {
  if (!testimonials.length) return;

  const testimonialCount = testimonials.length;
  currentTestimonial =
    (currentTestimonial - 1 + testimonialCount) % testimonialCount;
  updateTestimonial();
}

function startTestimonialAutoSlide() {
  if (!testimonials.length) return;

  stopTestimonialAutoSlide();
  testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialAutoSlide() {
  if (testimonialInterval) {
    clearInterval(testimonialInterval);
    testimonialInterval = null;
  }
}

// Testimonial Slider Functions End
// --------------------------------------------

// --------------------------------------------
// Form Handling Functions Start

function handleFormSubmit(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    service: document.getElementById("service").value,
    message: document.getElementById("message").value.trim(),
  };

  if (!formData.name || !formData.email || !formData.message) {
    alert("Please fill in all required fields.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    alert("Please enter a valid email address.");
    return;
  }

  console.log("Form submitted:", formData);
  alert("Thank you for your inquiry! We will contact you shortly.");
  contactForm.reset();
}

// Form Handling Functions End
// --------------------------------------------

// --------------------------------------------
// Scroll Animations Functions Start

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <=
      (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
    rect.bottom >= 0
  );
}

function handleScrollAnimations() {
  const fadeElements = document.querySelectorAll(".js-fade-up");

  fadeElements.forEach((element) => {
    if (isInViewport(element)) {
      element.classList.add("js-fade-up--visible");
    }
  });
}

// Scroll Animations Functions End
// --------------------------------------------

// --------------------------------------------
// Counter Component Functions Start

const counterConfig = {
  duration: 2000,
  easeOut: true,
  threshold: 0.2,
};

function animateCounter(element, target) {
  if (!element) return;

  const startValue = 0;
  const startTime = Date.now();
  const duration = counterConfig.duration;

  element.classList.add("counter__value--animating");

  function updateCounter() {
    const currentTime = Date.now();
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);

    let currentValue;
    if (counterConfig.easeOut) {
      currentValue =
        startValue + (target - startValue) * (1 - Math.pow(1 - progress, 3));
    } else {
      currentValue = startValue + (target - startValue) * progress;
    }

    // Handle number display for different ranges
    // For numbers 1000 and above, show the full number
    if (target >= 1000) {
      // Get the rounded value to display
      const displayValue = Math.round(currentValue);
      // Show the complete number without shortening
      element.textContent = displayValue.toString();
    } else {
      // For numbers below 1000, just show the rounded number
      element.textContent = Math.round(currentValue).toString();
    }

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      // Set the final value when animation completes
      // Always show the full target number
      element.textContent = target.toString();
      element.classList.remove("counter__value--animating");
    }
  }

  requestAnimationFrame(updateCounter);
}

function initCounters() {
  const counterElements = document.querySelectorAll(".js-counter");

  if (!counterElements.length) return;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counterItem = entry.target;
          const valueElement = counterItem.querySelector(".counter__value");

          if (!valueElement) return;

          const target = parseInt(valueElement.getAttribute("data-target"), 10);
          animateCounter(valueElement, target);
          counterObserver.unobserve(counterItem);
        }
      });
    },
    {
      threshold: counterConfig.threshold,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  counterElements.forEach((counter) => {
    counterObserver.observe(counter);
  });
}

function resetCounters() {
  const counterValues = document.querySelectorAll(".counter__value");
  counterValues.forEach((element) => {
    element.textContent = "0";
    element.classList.remove("counter__value--animating");
  });
}

function triggerCounterAnimation(counterId = "counter") {
  const counterSection = document.getElementById(counterId);
  if (!counterSection) return;

  const counterElements = counterSection.querySelectorAll(".js-counter");
  counterElements.forEach((counter) => {
    const valueElement = counter.querySelector(".counter__value");
    if (!valueElement) return;

    const target = parseInt(valueElement.getAttribute("data-target"), 10);
    valueElement.textContent = "0";
    animateCounter(valueElement, target);
  });
}

// Counter Component Functions End
// --------------------------------------------

// --------------------------------------------
// Team Section Functions Start

function initTeamHoverEffects() {
  const teamCards = document.querySelectorAll(".team__card");

  teamCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });
}

// Team Section Functions End
// --------------------------------------------

// --------------------------------------------
// Projects Section Functions Start

function initProjectsAnimation() {
  const projectCards = document.querySelectorAll(".project__card");

  projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });
}

// Projects Section Functions End
// --------------------------------------------

// --------------------------------------------
// Hiring Process Functions Start

function initHiringProcessAnimation() {
  const processSteps = document.querySelectorAll(".process__step");

  processSteps.forEach((step, index) => {
    step.style.transitionDelay = `${index * 0.1}s`;
  });
}

// Hiring Process Functions End
// --------------------------------------------

// --------------------------------------------
// Clients Section Functions Start

function initClientsAnimation() {
  const clientLogos = document.querySelectorAll(".client__logo");

  clientLogos.forEach((logo, index) => {
    logo.style.transitionDelay = `${index * 0.05}s`;
  });
}

// Clients Section Functions End
// --------------------------------------------

// --------------------------------------------
// Current Year Function Start

function displayCurrentYear() {
  if (currentYearElement) {
    const currentYear = new Date().getFullYear();
    currentYearElement.textContent = currentYear;
  }
}

// Current Year Function End
// --------------------------------------------

// --------------------------------------------
// Event Listeners Start

function initEventListeners() {
  if (mobileMenu) {
    mobileMenu.addEventListener("click", toggleMobileMenu);
  }

  window.addEventListener("scroll", handleNavbarScroll);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", smoothScroll);
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevTestimonial();
      stopTestimonialAutoSlide();
      startTestimonialAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextTestimonial();
      stopTestimonialAutoSlide();
      startTestimonialAutoSlide();
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
  }

  window.addEventListener("scroll", handleScrollAnimations);
  window.addEventListener("resize", updateTestimonial);

  window.addEventListener("resize", () => {
    if (window.innerWidth < 768) {
      initCounters();
    }
  });
}

// Event Listeners End
// --------------------------------------------

// --------------------------------------------
// Initialization Function Start

function init() {
  initEventListeners();
  handleNavbarScroll();
  handleScrollAnimations();
  initCounters();
  displayCurrentYear();

  if (testimonials.length > 0) {
    startTestimonialAutoSlide();
  }

  initTeamHoverEffects();
  initProjectsAnimation();
  initHiringProcessAnimation();
  initClientsAnimation();
}

// Initialization Function End
// --------------------------------------------

// --------------------------------------------
// Document Ready Start

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// Document Ready End
// --------------------------------------------
