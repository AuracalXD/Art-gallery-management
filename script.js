// script.js

// Import artwork data
import artworks from "./data.js";

// =========================
// SELECT DOM ELEMENTS
// =========================
const galleryContainer = document.getElementById("gallery-container");

const modal = document.getElementById("art-modal");
const modalBody = document.getElementById("modal-body");

const closeModalBtn = document.getElementById("close-modal");
const modalOverlay = document.querySelector(".modal-overlay");

// =========================
// RENDER GALLERY
// =========================
function renderGallery(data) {
  galleryContainer.innerHTML = "";

  data.forEach((artwork) => {
    // Create Card
    const artCard = document.createElement("article");
    artCard.classList.add("art-card");

    // Store artwork ID
    artCard.dataset.id = artwork.id;

    // Image
    const artImage = document.createElement("img");
    artImage.src = artwork.image;
    artImage.alt = artwork.title;

    // Content Wrapper
    const cardContent = document.createElement("div");
    cardContent.classList.add("art-card-content");

    // Title
    const artTitle = document.createElement("h3");
    artTitle.textContent = artwork.title;

    // Artist
    const artistName = document.createElement("p");
    artistName.classList.add("artist-name");
    artistName.textContent = `By ${artwork.artist}`;

    // Append Elements
    cardContent.appendChild(artTitle);
    cardContent.appendChild(artistName);

    artCard.appendChild(artImage);
    artCard.appendChild(cardContent);

    galleryContainer.appendChild(artCard);

    // =========================
    // OPEN MODAL EVENT
    // =========================
    artCard.addEventListener("click", () => {
      openModal(artwork.id);
    });
  });
}

// =========================
// OPEN MODAL
// =========================
function openModal(id) {
  // Find selected artwork
  const artwork = artworks.find((item) => item.id === id);

  // Populate modal
  modalBody.innerHTML = `
    <div class="modal-image">
      <img src="${artwork.image}" alt="${artwork.title}">
    </div>

    <div class="modal-info">
      <h2>${artwork.title}</h2>

      <p class="modal-artist">
        By ${artwork.artist}
      </p>

      <span class="modal-category">
        ${artwork.category}
      </span>

      <p class="modal-description">
        ${artwork.description}
      </p>

      <p class="modal-price">
        $${artwork.price}
      </p>
    </div>
  `;

  // Show modal
  modal.classList.remove("hidden");

  // Prevent background scrolling
  document.body.style.overflow = "hidden";
}

// =========================
// CLOSE MODAL
// =========================
function closeModal() {
  modal.classList.add("hidden");

  // Restore scrolling
  document.body.style.overflow = "auto";
}

// Close on X button
closeModalBtn.addEventListener("click", closeModal);

// Close on background click
modalOverlay.addEventListener("click", closeModal);

// Optional: Close with ESC key
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// =========================
// INITIALIZE APP
// =========================
renderGallery(artworks);
// =========================
// FILTER BUTTONS
// =========================
const filterButtons = document.querySelectorAll(".filter-btn");

// =========================
// FILTER FUNCTIONALITY
// =========================
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    // Remove active class from all buttons
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Add active class to clicked button
    button.classList.add("active");

    // Get selected category
    const selectedCategory = button.dataset.category;

    // Filter artworks
    if (selectedCategory === "All") {
      renderGallery(artworks);
    } else {

      const filteredArtworks = artworks.filter((artwork) => {
        return artwork.category === selectedCategory;
      });

      renderGallery(filteredArtworks);
      image: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&w=800&q=80"
    }
  });
});