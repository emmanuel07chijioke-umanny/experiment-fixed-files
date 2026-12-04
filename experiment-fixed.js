document.addEventListener("DOMContentLoaded", () => {
  const hamburgerButton = document.querySelector(".hamburger-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  // Stop safely if the navigation elements are not present on this page.
  if (!hamburgerButton || !mobileMenu) {
    return;
  }

  const mobileMenuLinks = mobileMenu.querySelectorAll("a");

  const openMenu = () => {
    mobileMenu.classList.add("active");
    hamburgerButton.setAttribute("aria-expanded", "true");
    hamburgerButton.setAttribute("aria-label", "Close navigation menu");
    mobileMenu.setAttribute("aria-hidden", "false");
  };

  const closeMenu = () => {
    mobileMenu.classList.remove("active");
    hamburgerButton.setAttribute("aria-expanded", "false");
    hamburgerButton.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.setAttribute("aria-hidden", "true");
  };

  hamburgerButton.addEventListener("click", () => {
    const isExpanded =
      hamburgerButton.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close the menu after a visitor chooses a navigation link.
  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Allow visitors to close the menu with the Escape key.
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      hamburgerButton.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      hamburgerButton.focus();
    }
  });

  // Reset the mobile menu when returning to the desktop layout.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 670) {
      closeMenu();
    }
  });
});
