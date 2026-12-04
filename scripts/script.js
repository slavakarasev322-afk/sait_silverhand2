/* SAMURAI ARCHIVE — интерактивность страницы */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Мобильная навигация
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");
  const backdrop = document.querySelector(".backdrop");
  const menuClose = document.querySelector(".menu-close");

  function openMenu() {
    if (!toggle || !menu || !backdrop) return;
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    menu.inert = false;
    toggle.setAttribute("aria-expanded", "true");
    backdrop.hidden = false;
    document.body.classList.add("menu-open");
    menuClose?.focus();
  }

  function closeMenu() {
    if (!toggle || !menu || !backdrop) return;
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    toggle.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
    document.body.classList.remove("menu-open");
    toggle.focus();
  }

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });
  menuClose?.addEventListener("click", closeMenu);
  backdrop?.addEventListener("click", closeMenu);
  menu?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Галерея Lightbox
  const photos = [...document.querySelectorAll(".photo img")];
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lb-image");
  const counter = document.querySelector(".lb-count");
  const closeButton = document.querySelector(".lb-close");
  const previousButton = document.querySelector(".lb-prev");
  const nextButton = document.querySelector(".lb-next");
  let activePhoto = 0;
  let previousFocus = null;

  function showPhoto() {
    if (!photos.length || !lightboxImage || !counter) return;
    const photo = photos[activePhoto];
    lightboxImage.src = photo.currentSrc || photo.src;
    lightboxImage.alt = photo.alt;
    counter.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
  }

  function openPhoto(index) {
    if (!lightbox || !photos.length) return;
    previousFocus = document.activeElement;
    activePhoto = index;
    showPhoto();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    closeButton?.focus();
  }

  function closePhoto() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  }

  function changePhoto(direction) {
    if (!photos.length) return;
    activePhoto = (activePhoto + direction + photos.length) % photos.length;
    showPhoto();
  }

  document.querySelectorAll(".photo").forEach((button, index) => {
    button.addEventListener("click", () => openPhoto(index));
  });
  closeButton?.addEventListener("click", closePhoto);
  previousButton?.addEventListener("click", () => changePhoto(-1));
  nextButton?.addEventListener("click", () => changePhoto(1));
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closePhoto();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      closePhoto();
    }

    if (lightbox && !lightbox.hidden) {
      if (event.key === "ArrowRight") changePhoto(1);
      if (event.key === "ArrowLeft") changePhoto(-1);

      // Удерживаем клавиатурный фокус внутри модального окна.
      if (event.key === "Tab") {
        const focusable = [...lightbox.querySelectorAll('button:not([disabled])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
  });

  // Валидация и отправка формы Formspree
  const form = document.querySelector("#contact-form");
  const status = form?.querySelector(".form-status");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!status) return;

    const fields = [...form.querySelectorAll('input:not([type="hidden"]), textarea')];
    let isValid = true;

    fields.forEach((field) => {
      const fieldIsValid = field.checkValidity();
      field.classList.toggle("invalid", !fieldIsValid);
      if (!fieldIsValid) isValid = false;
    });

    if (!isValid) {
      status.textContent = "ОШИБКА // ПРОВЕРЬТЕ ВЫДЕЛЕННЫЕ ПОЛЯ";
      status.className = "form-status error";
      form.querySelector(":invalid")?.focus();
      return;
    }

    const endpoint = form.action;
    if (endpoint.includes("YOUR_FORM_ID")) {
      status.textContent = "НАСТРОЙКА // ДОБАВЬТЕ ID ФОРМЫ FORMSPREE В index.html";
      status.className = "form-status error";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "ОТПРАВКА...";
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error(`Formspree response: ${response.status}`);

      status.textContent = "СООБЩЕНИЕ ОТПРАВЛЕНО // СПАСИБО, САМУРАЙ";
      status.className = "form-status success";
      form.reset();
      fields.forEach((field) => field.classList.remove("invalid"));
    } catch (error) {
      status.textContent = "ОШИБКА ПЕРЕДАЧИ // ПРОВЕРЬТЕ СОЕДИНЕНИЕ";
      status.className = "form-status error";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'ОТПРАВИТЬ <b>↗</b>';
      }
    }
  });

  form?.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
    });
  });

  // Подсветка текущего раздела в навигации
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    document.querySelectorAll("main section[id]").forEach((section) => {
      observer.observe(section);
    });
  }
});
