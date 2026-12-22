// 1. Navbar background & gold scroll progress bar
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  scrollProgress.style.width = `${progress}%`;
  navbar.classList.toggle("scrolled", scrollTop > 50);
});

// 2. Fade-up reveal animations as you scroll
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// 3. Toast notification for "Acquire" buttons
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

document.querySelectorAll(".btn-small").forEach((button) => {
  button.addEventListener("click", () => {
    const perfume = button.getAttribute("data-name");
    showToast(`${perfume} added to your private bag.`);
  });
});

// 4. Newsletter form feedback
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formFeedback = document.getElementById("formFeedback");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (emailInput.value.trim()) {
    formFeedback.textContent = "Welcome to the Maison Aurélia Private List.";
    emailInput.value = "";
  }
});