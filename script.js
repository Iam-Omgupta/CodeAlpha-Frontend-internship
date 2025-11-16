//  Select Elements 
const gallery = document.getElementById("gallery");
const buttons = document.querySelectorAll(".categories button");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let statesData = [];
let filteredImages = [];
let currentIndex = 0;

// Fetch JSON Data 
fetch("data/states.json")
  .then(res => res.json())
  .then(data => {
    statesData = data;
    const savedCategory = localStorage.getItem("selectedCategory") || "all";
    setActiveButton(savedCategory);
    showCategory(savedCategory);
  });

// Function to display all categories 
function displayAllCategories() {
  filteredImages = [];

  statesData.forEach(state => {
    for (let category of ["dance", "food", "heritage", "travel", "culture"]) {
      const item = state[category];
      if (item) {
        const imgData = {
          src: item.img,
          caption: `${item.name} (${state.state})`,
          category: category
        };
        filteredImages.push(imgData);
      }
    }
  });

  renderGallery(filteredImages);
}

// Render Gallery Cards 
function renderGallery(images) {
  gallery.innerHTML = "";
  images.forEach((img, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.category = img.category;
    card.innerHTML = `
      <img src="${img.src}" alt="${img.caption}">
      <div class="caption">${img.caption}</div>
    `;
    card.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(card);
  });
}

// Set active button styling
function setActiveButton(category) {
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
}

// Show category (and save it)
function showCategory(category) {
  localStorage.setItem("selectedCategory", category);
  if (category === "all") {
    displayAllCategories();
  } else {
    filteredImages = [];
    statesData.forEach(state => {
      const item = state[category];
      if (item) {
        filteredImages.push({
          src: item.img,
          caption: `${item.name} (${state.state})`,
          category: category
        });
      }
    });
    renderGallery(filteredImages);
  }
}

// Filter by Category
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    setActiveButton(category);
    showCategory(category);
  });
});

// Lightbox Controls 
function openLightbox(index) {
  currentIndex = index;
  showImage();
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
}

function showImage() {
  const img = filteredImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = img.caption;
}

function nextImage() {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  showImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  showImage();
}

// Event Listeners 
closeBtn.addEventListener("click", closeLightbox);
nextBtn?.addEventListener("click", nextImage);
prevBtn?.addEventListener("click", prevImage);

// Close when clicking outside image
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard Controls
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});
