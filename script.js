const questionView = document.querySelector("#question-view");
const acceptedView = document.querySelector("#accepted-view");
const yesButton = document.querySelector("#yes-button");
const noButton = document.querySelector("#no-button");
const buttonZone = document.querySelector("#button-zone");
const hint = document.querySelector("#hint");
const emailStatus = document.querySelector("#email-status");

// Replace these values with the IDs from your EmailJS account and email template.
const emailConfig = {
  serviceId: "service_j9kc4r3",
  templateId: "template_sqlpkmj",
  publicKey: "pS-M2p5yMMaAkqFGs",
};

const isShareLink =
  new URLSearchParams(window.location.search).get("accepted") === "1";
const hasAcceptedHere =
  window.localStorage.getItem("violet-said-yes") === "true";

function showAcceptance() {
  questionView.hidden = true;
  acceptedView.hidden = false;
  document.title = "She said yes! Merry Christmas, Violet";
}

if (isShareLink || hasAcceptedHere) showAcceptance();

yesButton.addEventListener("click", () => {
  window.localStorage.setItem("violet-said-yes", "true");
  window.localStorage.removeItem("violet-email-sent");
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set("accepted", "1");
  window.history.replaceState({}, "", shareUrl);
  showAcceptance();
  celebrate();
  sendAcceptanceEmail(shareUrl.toString());
});

let retryInProgress = false;
const RETRY_DELAY_MS = 5000;

async function sendAcceptanceEmail(acceptedUrl) {
  if (window.localStorage.getItem("violet-email-sent") === "true") {
    emailStatus.textContent = "The happy news has been emailed! ♥";
    return;
  }

  const isConfigured = Object.values(emailConfig).every(
    (value) => value && !value.startsWith("YOUR_"),
  );

  if (!isConfigured) {
    emailStatus.textContent = "Email setup is incomplete. Retrying automatically…";
  } else if (!window.emailjs) {
    emailStatus.textContent = "EmailJS is unavailable. Retrying automatically…";
  } else {
    emailStatus.textContent = retryInProgress
      ? "Retrying the happy news…"
      : "Sending the happy news…";

    try {
      await window.emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          to_name: "Nate",
          accepted_name: "Violet",
          subject: "Violet said yes!",
          message: "Violet said Yes!!! 😃",
          accepted_url: acceptedUrl,
        },
        { publicKey: emailConfig.publicKey },
      );

      window.localStorage.setItem("violet-email-sent", "true");
      retryInProgress = false;
      emailStatus.textContent = "The happy news has been emailed! ♥";
      return;
    } catch (error) {
      console.error("EmailJS send failed:", error);
      emailStatus.textContent = "Email not sent yet. Retrying automatically…";
    }
  }

  retryInProgress = true;
  window.setTimeout(() => {
    retryInProgress = false;
    sendAcceptanceEmail(acceptedUrl);
  }, RETRY_DELAY_MS);
}

function celebrate() {
  const colors = ["#a94d5b", "#d7aa75", "#506b59", "#e8c8a9", "#c87e83"];
  const burst = document.createElement("div");
  burst.className = "confetti-burst";
  burst.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 36; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--fall-distance", `${45 + Math.random() * 55}vh`);
    piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 350}ms`;
    burst.append(piece);
  }

  document.body.append(burst);
  window.setTimeout(() => burst.remove(), 2400);
}

function dodgeNoButton() {
  const zoneRect = buttonZone.getBoundingClientRect();
  const yesRect = yesButton.getBoundingClientRect();
  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;
  const maxLeft = Math.max(0, zoneRect.width - buttonWidth);
  const maxTop = Math.max(0, zoneRect.height - buttonHeight);
  const yesLeft = yesRect.left - zoneRect.left;
  const yesRight = yesLeft + yesRect.width;
  let left = 0;
  let top = 0;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    left = Math.random() * maxLeft;
    top = Math.random() * maxTop;
    const overlapsYes = left < yesRight && left + buttonWidth > yesLeft;
    if (!overlapsYes || zoneRect.width < yesRect.width + buttonWidth + 8) break;
  }

  noButton.classList.add("is-dodging");
  noButton.style.left = `${left}px`;
  noButton.style.top = `${top}px`;
  hint.textContent = "Sorry but you're not catching that 'no' button 😂";
}

noButton.addEventListener("click", (event) => {
  event.preventDefault();
  dodgeNoButton();
});
