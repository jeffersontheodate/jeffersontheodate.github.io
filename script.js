// ===== CONTACT FORM SETTINGS =====
// While FORM_URL is empty, Submit opens the visitor's email app with the message filled in.
// To receive messages directly, create a form at https://formspree.io and paste its URL here.
const FORM_URL = "";
const MY_EMAIL = "hello@jeffersontheodate.dev";

// ===== Menu =====
const bar = document.getElementById("bar");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
};
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Project filter =====
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) => button.addEventListener("click", () => {
  filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  const kind = button.dataset.filter;
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.hidden = kind !== "all" && tile.dataset.kind !== kind;
  });
}));

// ===== Project details =====
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.open).showModal());
});

// ===== Contact form =====
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);

  if (!FORM_URL) {
    const subject = `Portfolio message from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}\n${data.get("phone")}`;
    window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${MY_EMAIL}.`;
    return;
  }

  formStatus.textContent = "Sending";
  try {
    const reply = await fetch(FORM_URL, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!reply.ok) throw new Error(reply.status);
    form.reset();
    formStatus.textContent = "Message sent.";
  } catch {
    formStatus.textContent = `The message was not sent. Try again, or write to ${MY_EMAIL}.`;
  }
});
