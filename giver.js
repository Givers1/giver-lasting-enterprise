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
const AudioContextConstructor = window.AudioContext;

if (!AudioContextConstructor) {
  musicToggle.disabled = true;
  musicSong.disabled = true;
  musicStatus.textContent = "Christmas music is not supported in this browser.";
} else {
  const songs = {
    jingleBells: {
      title: "Jingle Bells",
      tempo: 112,
      notes: [
        [64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2],
        [64, 1], [67, 1], [60, 1], [62, 1], [64, 3],
        [65, 1], [65, 1], [65, 1], [65, 1], [65, 1],
        [64, 1], [64, 1], [64, 0.5], [64, 0.5], [64, 1],
        [62, 1], [62, 1], [64, 1], [62, 2], [67, 2],
      ],
    },
    silentNight: {
      title: "Silent Night",
      tempo: 88,
      notes: [
        [67, 1], [69, 1], [67, 1], [64, 3], [67, 1], [69, 1], [67, 1], [64, 3],
        [74, 2], [74, 1], [71, 3], [72, 2], [72, 1], [67, 3],
        [69, 2], [69, 1], [72, 2], [71, 1], [69, 1], [67, 3],
        [69, 1], [67, 1], [64, 3], [69, 1], [67, 1], [64, 3],
      ],
    },
    deckTheHalls: {
      title: "Deck the Halls",
      tempo: 116,
      notes: [
        [67, 1], [66, 1], [64, 1], [62, 1], [60, 1], [62, 1], [64, 2], [60, 2],
        [62, 1], [64, 1], [66, 1], [62, 1], [64, 1], [66, 1], [67, 2], [67, 1],
        [69, 1], [67, 1], [66, 1], [64, 1], [62, 1], [60, 1], [62, 1], [64, 2], [60, 2],
        [62, 1], [64, 1], [66, 1], [62, 1], [64, 1], [62, 1], [60, 1], [59, 1], [57, 1], [55, 2],
      ],
    },
    joyToTheWorld: {
      title: "Joy to the World",
      tempo: 104,
      notes: [
        [67, 1], [65, 1], [64, 1], [62, 1], [60, 2], [60, 1], [59, 1], [57, 1], [55, 1], [53, 1], [52, 1],
        [50, 1], [48, 2], [48, 1], [50, 1], [55, 1], [57, 1], [57, 1], [59, 1], [59, 1], [60, 2],
        [67, 1], [65, 1], [64, 1], [62, 1], [60, 2], [60, 1], [59, 1], [57, 1], [55, 1], [53, 1], [52, 1],
        [50, 1], [48, 2],
      ],
    },
    christmasTree: {
      title: "O Christmas Tree",
      tempo: 96,
      notes: [
        [67, 1], [72, 1], [72, 1], [72, 1], [74, 1], [76, 2],
        [76, 1], [76, 1], [76, 1], [76, 1], [76, 1], [76, 1],
        [74, 1], [76, 1], [77, 1], [74, 1], [76, 1], [77, 1],
        [79, 2], [79, 1], [79, 1], [81, 1], [79, 1], [77, 1],
        [76, 1], [74, 1], [72, 2], [72, 1], [72, 1], [74, 1],
        [67, 2], [67, 1], [74, 1], [67, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 2],
      ],
    },
  };
  let audioContext;
  let noteIndex = 0;
  let playbackId = 0;
  let musicPlaying = false;
  let musicTimer;

  function selectedSong() {
    return songs[musicSong.value];
  }

  function playTone(frequency, volume, duration) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  function playNextNote(runId) {
    if (!musicPlaying || runId !== playbackId) return;

    const song = selectedSong();
    const [midiNote, beats] = song.notes[noteIndex];
    const duration = (60 / song.tempo) * beats;
    noteIndex = (noteIndex + 1) % song.notes.length;

    if (midiNote > 0) {
      const frequency = 440 * (2 ** ((midiNote - 69) / 12));
      playTone(frequency, 0.12, duration * 0.84);
      playTone(frequency * 2, 0.025, duration * 0.55);
    }
    musicTimer = window.setTimeout(() => playNextNote(runId), duration * 1000);
  }

  function resumeMusic(runId) {
    audioContext.resume().then(() => {
      if (musicPlaying && runId === playbackId) playNextNote(runId);
    }).catch((error) => {
      if (runId !== playbackId) return;
      musicPlaying = false;
      playbackId += 1;
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Play song";
      musicStatus.textContent = `${selectedSong().title} could not be played. Check your browser audio settings and try again.`;
      console.error("Could not resume Christmas music.", error);
    });
  }

  function startMusic() {
    if (!audioContext) {
      try {
        audioContext = new AudioContextConstructor();
      } catch (error) {
        musicStatus.textContent = "Festive music could not be started in this browser.";
        console.error("Could not create audio for festive music.", error);
        return;
      }
    }

    musicPlaying = true;
    const runId = ++playbackId;
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Pause song";
    musicStatus.textContent = `${selectedSong().title} is playing.`;
    resumeMusic(runId);
  }

  function pauseMusic() {
    musicPlaying = false;
    playbackId += 1;
    window.clearTimeout(musicTimer);
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play song";
    musicStatus.textContent = `${selectedSong().title} is paused.`;
    if (audioContext && audioContext.state === "running") {
      audioContext.suspend().catch((error) => {
        musicStatus.textContent = `${selectedSong().title} could not be paused. Check your browser audio settings.`;
        console.error("Could not pause Christmas music.", error);
      });
    }
  }

  musicSong.addEventListener("change", () => {
    noteIndex = 0;
    const song = selectedSong();
    if (musicPlaying) {
      window.clearTimeout(musicTimer);
      const runId = ++playbackId;
      musicStatus.textContent = `${song.title} is playing.`;
      resumeMusic(runId);
    } else {
      musicStatus.textContent = `${song.title} is selected. Press play to listen.`;
    }
  });

  musicStatus.textContent = `${selectedSong().title} is selected. Press play to listen.`;
  musicToggle.addEventListener("click", () => {
    if (musicPlaying) pauseMusic();
    else startMusic();
  });
}