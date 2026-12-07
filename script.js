
const photos = [
  { src: "images/floral-ring.jpg", title: "Floral ring backdrop" },
  { src: "images/birthday-balloons.jpg", title: "Birthday balloon setup" },
  { src: "images/canopy.jpg", title: "Colourful floral canopy" },
  { src: "images/floral-drape.jpg", title: "Pink and white drape decoration" },
  { src: "images/car.jpg", title: "Flower-decorated wedding car" },
  { src: "images/garland.jpg", title: "Rose and baby's breath garland" },
  { src: "images/neon-ring.jpg", title: "First birthday balloon ring" },
  { src: "images/bell-backdrop.jpg", title: "Floral backdrop with brass bells" },
  { src: "images/seat-backdrop.jpg", title: "Ceremony seating backdrop" },
  { src: "images/pink-arch.jpg", title: "Pink drape floral arch" },
  { src: "images/rose-frame.jpg", title: "Floral stage frame" }
];

// Elements
const gallery = document.getElementById("galleryGrid");
const viewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

let activePhoto = 0;

// Generate gallery
photos.forEach((photo, index) => {
  const button = document.createElement("button");
  button.className = "gallery-item";
  button.type = "button";
  button.setAttribute("aria-label", `View ${photo.title}`);

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.title;
  img.loading = "lazy";
  img.decoding = "async";

  const caption = document.createElement("span");
  caption.textContent = photo.title;

  button.append(img, caption);
  button.addEventListener("click", () => openPhoto(index));

  gallery.appendChild(button);
});

// Gallery viewer
function openPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;

  viewerImage.src = photos[activePhoto].src;
  viewerImage.alt = photos[activePhoto].title;
  viewerCaption.textContent = photos[activePhoto].title;

  if (!viewer.open) {
    viewer.showModal();
  }
}

function closePhoto() {
  if (viewer.open) viewer.close();
}

document.getElementById("viewerClose")
  .addEventListener("click", closePhoto);

document.getElementById("viewerPrev")
  .addEventListener("click", () => openPhoto(activePhoto - 1));

document.getElementById("viewerNext")
  .addEventListener("click", () => openPhoto(activePhoto + 1));

// Close viewer when clicking outside image
viewer.addEventListener("click", event => {
  if (event.target === viewer) closePhoto();
});

// Keyboard controls
document.addEventListener("keydown", event => {
  if (viewer.open) {
    if (event.key === "ArrowLeft") openPhoto(activePhoto - 1);
    if (event.key === "ArrowRight") openPhoto(activePhoto + 1);
  }
});

// Mobile navigation
function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close menu after selecting a link
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// Close menu when clicking outside
document.addEventListener("click", event => {
  if (
    nav.classList.contains("open") &&
    !nav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMenu();
  }
});

// Close menu with Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// Close mobile menu when switching to desktop
window.matchMedia("(min-width: 761px)")
  .addEventListener("change", closeMenu);

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// WhatsApp booking form
document.getElementById("bookingForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const get = id =>
      document.getElementById(id).value.trim();

    const message = [
      "Hello Mauli Events! I would like to enquire about a decoration booking.",
      `Name: ${get("name")}`,
      `Event: ${get("eventType")}`,
      get("eventDate") ? `Date: ${get("eventDate")}` : "",
      get("venue") ? `Venue/area: ${get("venue")}` : "",
      `Approximate budget: ${get("budget")}`,
      "Please share ideas, availability and a quote. Thank you!"
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappURL =
      `https://wa.me/919325972481?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
