(() => {
  const menuButton = document.querySelector(".menu-button");
  const menu = document.getElementById("mainMenu");
  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const loginOverlay = document.getElementById("loginOverlay");
  const openLoginButtons = document.querySelectorAll(".open-login");
  const closeLoginButton = document.querySelector(".close-login");
  const loginForm = document.getElementById("loginForm");

  if (loginOverlay) {
    const openLogin = () => {
      loginOverlay.classList.add("open");
      document.body.style.overflow = "hidden";
      document.getElementById("loginEmail")?.focus();
    };
    const closeLogin = () => {
      loginOverlay.classList.remove("open");
      document.body.style.overflow = "";
    };
    openLoginButtons.forEach((button) => button.addEventListener("click", openLogin));
    closeLoginButton?.addEventListener("click", closeLogin);
    loginOverlay.addEventListener("click", (event) => {
      if (event.target === loginOverlay) closeLogin();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLogin();
    });
    loginForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      closeLogin();
    });
  }
})();
