const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
const productCards = document.querySelectorAll(".product-card[data-brand]");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    filterTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    productCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.brand !== filter;
    });
  });
});

const phoneChoice = document.querySelector("#phone-choice");
const phoneForm = document.querySelector("#phone-form");

document.querySelectorAll(".product-button[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    phoneChoice.value = button.dataset.product;
    phoneForm.scrollIntoView({ behavior: "smooth", block: "center" });
    phoneChoice.focus({ preventScroll: true });
  });
});

function connectEnquiryForm(formId, statusId, details) {
  const form = document.querySelector(formId);
  const status = document.querySelector(statusId);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const message = [
      "Hello Giver Lasting Enterprise, I would like to make an enquiry.",
      ...details.map(([label, field]) => `${label}: ${values.get(field)}`),
    ].join("\n");
    const whatsappUrl = new URL("https://wa.me/233599143815");
    whatsappUrl.searchParams.set("text", message);
    const emailSubject = encodeURIComponent("Enquiry for Giver Lasting Enterprise");
    const emailBody = encodeURIComponent(message);

    const instructions = document.createElement("span");
    instructions.textContent = "Your enquiry is ready. Choose WhatsApp or email, review the message and send it from your app. ";

    const whatsappLink = document.createElement("a");
    whatsappLink.href = whatsappUrl.href;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.textContent = "Continue to WhatsApp";

    const emailLink = document.createElement("a");
    emailLink.href = `mailto:giveampong66@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    emailLink.textContent = "Email enquiry";

    const linkSeparator = document.createTextNode(" or ");
    status.replaceChildren(instructions, whatsappLink, linkSeparator, emailLink);
  });
}

connectEnquiryForm("#phone-form", "#phone-status", [
  ["Phone", "phone"],
  ["Name", "name"],
  ["Contact number", "contact"],
]);

connectEnquiryForm("#bundle-form", "#bundle-status", [
  ["Network", "network"],
  ["Bundle", "bundle"],
  ["Number to load", "number"],
]);

connectEnquiryForm("#afa-form", "#afa-status", [
  ["Name", "name"],
  ["Contact number", "contact"],
  ["District or area", "district"],
  ["Enquiry", "help"],
]);

document.querySelector("#current-year").textContent = new Date().getFullYear();

const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicStatus = document.querySelector("#music-status");
const musicSong = document.querySelector("#music-song");
const christmasAudio = document.querySelector("#christmas-audio");

if (!christmasAudio || typeof christmasAudio.play !== "function") {
  musicToggle.disabled = true;
  musicSong.disabled = true;
  musicStatus.textContent = "Christmas music is not supported in this browser.";
} else {
  let musicPlaying = false;

  function startMusic() {
    christmasAudio.play().then(() => {
      musicPlaying = true;
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause song";
      musicStatus.textContent = "Silent Night is playing.";
    }).catch(() => {
      musicPlaying = false;
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Play song";
      musicStatus.textContent = "Press play to start Silent Night.";
    });
  }

  function pauseMusic() {
    musicPlaying = false;
    christmasAudio.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play song";
    musicStatus.textContent = "Silent Night is paused.";
  }

  christmasAudio.volume = 0.75;
  musicStatus.textContent = "Silent Night is selected.";
  musicToggle.addEventListener("click", () => {
    if (musicPlaying) pauseMusic();
    else startMusic();
  });

  const startAfterFirstInteraction = (event) => {
    const outsideMusicControl = event.target !== musicToggle && !musicToggle.contains(event.target);
    if (outsideMusicControl && !musicPlaying) startMusic();
    document.removeEventListener("pointerdown", startAfterFirstInteraction);
    document.removeEventListener("keydown", startAfterFirstInteraction);
  };
  document.addEventListener("pointerdown", startAfterFirstInteraction, { once: true });
  document.addEventListener("keydown", startAfterFirstInteraction, { once: true });

  window.setTimeout(() => {
    if (!musicPlaying) startMusic();
  }, 400);
}