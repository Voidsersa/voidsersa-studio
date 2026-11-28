const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const WORKER_URL = "https://small-forest-d4e1.kvartiragerman.workers.dev/";

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
      siteNav.classList.remove("is-open");
    });
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const problem = document.getElementById("problem").value.trim();

    if (!name || !phone || !problem) {
      formMessage.textContent = "Пожалуйста, заполните все поля.";
      return;
    }

    const submitButton = contactForm.querySelector('[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Отправка...";
    }
    formMessage.textContent = "Отправляем заявку...";

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, problem })
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Не удалось отправить заявку.");
      }

      formMessage.textContent = "Спасибо! Заявка отправлена. Скоро свяжемся с вами.";
      contactForm.reset();
    } catch (error) {
      console.error("Ошибка отправки:", error);
      formMessage.textContent = "Не удалось отправить заявку. Попробуйте ещё раз позже.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Отправить заявку <b>↗</b>';
      }
    }
  });
}
