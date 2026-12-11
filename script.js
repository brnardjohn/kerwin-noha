/* =========================================================
   SIMPLE JAVASCRIPT FOR BERNARD JOHN J. FUTOLAN PORTFOLIO
   1. Mobile navigation menu toggle
   2. Back-to-top button visibility and smooth scroll
   3. Subtle entrance animation when scrolling sections
   4. Music player for the Listening to Music hobby card
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
      } else {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      }
    });

    // Close mobile menu after clicking any link
    const mobileLinks = mobileNav.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // 2. Back-to-Top Button
  const backToTopButton = document.getElementById("back-to-top");

  if (backToTopButton) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 360) {
        backToTopButton.classList.add("visible");
      } else {
        backToTopButton.classList.remove("visible");
      }
    });

    backToTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // 3. Subtle Entrance Animation on Scroll
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    // Fallback for very old browsers
    revealElements.forEach(function (element) {
      element.classList.add("in-view");
    });
  }

  // 4. Music player for the Listening to Music hobby card
  const hobbyAudio = document.getElementById("hobby-audio");
  const musicToggle = document.getElementById("music-toggle");
  const musicToggleIcon = document.getElementById("music-toggle-icon");
  const musicToggleLabel = document.getElementById("music-toggle-label");
  const musicStatus = document.getElementById("music-status");
  const musicVolume = document.getElementById("music-volume");

  if (hobbyAudio && musicToggle) {
    // Start at a comfortable volume. Browsers only allow playback after a user action.
    hobbyAudio.volume = musicVolume ? Number(musicVolume.value) : 0.7;

    musicToggle.addEventListener("click", async function () {
      if (hobbyAudio.paused) {
        try {
          await hobbyAudio.play();
        } catch (error) {
          musicStatus.textContent = "Add music.mp3 to the project folder first.";
        }
      } else {
        hobbyAudio.pause();
      }
    });

    hobbyAudio.addEventListener("play", function () {
      musicToggle.setAttribute("aria-label", "Pause music");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggleIcon.textContent = "Ⅱ";
      musicToggleLabel.textContent = "Pause music";
      musicStatus.textContent = "Now playing";
    });

    hobbyAudio.addEventListener("pause", function () {
      musicToggle.setAttribute("aria-label", "Play music");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggleIcon.textContent = "▶";
      musicToggleLabel.textContent = "Play music";
      if (!hobbyAudio.ended) musicStatus.textContent = "Paused";
    });

    hobbyAudio.addEventListener("ended", function () {
      musicStatus.textContent = "Finished playing";
    });

    hobbyAudio.addEventListener("error", function () {
      musicStatus.textContent = "Couldn't find music.mp3";
    });

    if (musicVolume) {
      musicVolume.addEventListener("input", function () {
        hobbyAudio.volume = Number(musicVolume.value);
      });
    }
  }

});
