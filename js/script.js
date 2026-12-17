function filterPlaces() {
  const search = document.getElementById("search").value.toLowerCase().trim();
  const category = document.getElementById("category").value;
  const cards = document.querySelectorAll(".attraction-card");
  let total = 0;

  for (const card of cards) {
    const words = (card.textContent + " " + card.dataset.keywords).toLowerCase();

    if (words.includes(search) && (category === "All" || category === card.dataset.category)) {
      card.hidden = false;
      total++;
    } else {
      card.hidden = true;
    }
  }

  document.getElementById("results").textContent = "Places found: " + total;
  document.getElementById("no-results").hidden = total > 0;
}

function showDetails(button, id) {
  const description = document.getElementById(id);

  if (description.hidden) {
    description.hidden = false;
    button.textContent = "Hide details";
    button.setAttribute("aria-expanded", "true");
  } else {
    description.hidden = true;
    button.textContent = "View details";
    button.setAttribute("aria-expanded", "false");
  }
}

// Save and remove places in the browser.
const storageKey = "olsztyn-warmia-guide-favourites";
let favourites = [];

function toggleFavourite(id) {
  const position = favourites.indexOf(id);

  if (position === -1) {
    favourites.push(id);
  } else {
    favourites.splice(position, 1);
  }

  localStorage.setItem(storageKey, JSON.stringify(favourites));
  showFavourites();
}

function showFavourites() {
  document.getElementById("count").textContent = favourites.length;

  for (const button of document.querySelectorAll(".save")) {
    if (favourites.includes(button.dataset.place)) {
      button.textContent = "Saved";
      button.setAttribute("aria-pressed", "true");
    } else {
      button.textContent = "Save";
      button.setAttribute("aria-pressed", "false");
    }
  }

  for (const item of document.querySelectorAll(".saved-place")) {
    item.hidden = !favourites.includes(item.id);
  }

  const empty = document.getElementById("empty");

  if (empty) {
    empty.hidden = favourites.length > 0;
  }
}

window.addEventListener("pageshow", function () {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    favourites = JSON.parse(stored);
  }
  showFavourites();
});

function checkEnquiry() {
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("feedback");

  if (message.length < 10) {
    feedback.textContent = "Please enter at least 10 characters.";
  } else {
    feedback.textContent = "Thanks. Your enquiry passed the checks. This demo does not send it anywhere.";
  }

  return false;
}

// Change the home page banner every five seconds.
const bannerImages = [
  "media/images/NearBy/Olsztyn.jpg",
  "media/images/NearBy/Olsztyn_1.jpg",
  "media/images/NearBy/Olsztyn_2.jpg",
  "media/images/NearBy/Olsztyn_4.jpg"
];
const banner = document.querySelector(".banners");
let currentBanner = 0;

function changeBanner() {
  currentBanner++;

  if (currentBanner === bannerImages.length) {
    currentBanner = 0;
  }

  banner.src = bannerImages[currentBanner];
}

if (banner) {
  setInterval(changeBanner, 5000);
}

// Photos rotate only for the map point that is being hovered or focused.
const slidesByCity = {
  Olsztyn: [
    "media/images/NearBy/Olsztyn.jpg",
    "media/images/NearBy/Olsztyn_1.jpg",
    "media/images/NearBy/Olsztyn_2.jpg",
    "media/images/NearBy/Olsztyn_4.jpg"
  ],
  DobreMiasto: [
    "media/images/NearBy/Dobre Miasto.jpg",
    "media/images/NearBy/Dobre_Miasto_3.jpg",
    "media/images/NearBy/Dobre_Miasto_4.jpg",
    "media/images/NearBy/Dobre_Miasto_5.jpg",
    "media/images/NearBy/Dobre_Miasto_6.jpg"
  ],
  LidzbarkWarminski: [
    "media/images/NearBy/Lidzbark_Warminski.jpg",
    "media/images/NearBy/Lidzbark_Warminski_2.jpg",
    "media/images/NearBy/Lidzbark_Warminski_3.jpg"
  ],
  Mragowo: [
    "media/images/NearBy/Mragowo.jpg",
    "media/images/NearBy/Mragowo_2.jpg",
    "media/images/NearBy/Mragowo_3.jpg",
    "media/images/NearBy/Mragowo_4.jpg"
  ],
  Mikolajki: [
    "media/images/NearBy/Mikolajki.jpg",
    "media/images/NearBy/Mikolajki_2.jpg",
    "media/images/NearBy/Mikolajki_3.jpg"
  ]
};

const currentSlides = {};

function showNextCitySlides() {
  const activeImages = document.querySelectorAll(
    ".map-point:hover img.slides, .map-point:focus-within img.slides"
  );

  for (const image of activeImages) {
    const city = image.dataset.city;
    const pictures = slidesByCity[city];

    if (currentSlides[city] === undefined) {
      currentSlides[city] = 0;
    }

    currentSlides[city]++;

    if (currentSlides[city] === pictures.length) {
      currentSlides[city] = 0;
    }

    image.src = pictures[currentSlides[city]];
  }
}

if (document.querySelector(".nearby-map")) {
  setInterval(showNextCitySlides, 2500);
}

// videos speed

const winterVideo = document.getElementById("winter-video");
const regionVideo = document.getElementById("region-video");

if (winterVideo && regionVideo) {
  winterVideo.playbackRate = 1.5;
  regionVideo.playbackRate = 1;
}
