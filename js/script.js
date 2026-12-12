function filterPlaces() {
  const searchInput = document.getElementById("search");
  const categorySelect = document.getElementById("category");
  const results = document.getElementById("results");

  if (!searchInput || !categorySelect || !results) {
    return;
  }

  const search = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  let total = 0;

  for (const card of document.querySelectorAll(".attraction-card")) {
    const keywords = card.dataset.keywords || "";
    const words = (card.textContent + " " + keywords).toLowerCase();
    const matchesSearch = words.includes(search);
    const matchesCategory = category === "All" || category === card.dataset.category;

    if (matchesSearch && matchesCategory) {
      card.hidden = false;
      total++;
    } else {
      card.hidden = true;
    }
  }

  results.textContent = "Places found: " + total;
  const noResults = document.getElementById("no-results");
  if (noResults) {
    noResults.hidden = total !== 0;
  }
}

function showDetails(button, id) {
  const description = document.getElementById(id);
  if (!description) {
    return;
  }

  description.hidden = !description.hidden;
  button.setAttribute("aria-expanded", String(!description.hidden));
  button.textContent = description.hidden ? "View details" : "Hide details";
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
  const count = document.getElementById("count");
  if (count) {
    count.textContent = favourites.length;
  }

  for (const button of document.querySelectorAll(".save")) {
    const saved = favourites.includes(button.dataset.place);
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = saved ? "Saved" : "Save";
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

if (banner && bannerImages.length > 1) {
  let currentBanner = 0;
  setInterval(function () {
    currentBanner = (currentBanner + 1) % bannerImages.length;
    banner.src = bannerImages[currentBanner];
  }, 5000);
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
    "media/images/NearBy/Dobre_Miasto_2.jpg",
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

    if (!pictures || pictures.length < 2) {
      continue;
    }

    const nextSlide = ((currentSlides[city] || 0) + 1) % pictures.length;
    currentSlides[city] = nextSlide;
    image.src = pictures[nextSlide];
  }
}

if (document.querySelector(".nearby-map")) {
  setInterval(showNextCitySlides, 5000);
}

// Play the winter lorry clip at double speed, then continue with the next clip.
const winterVideo = document.getElementById("winter-video");
const regionVideo = document.getElementById("region-video");
const playNextButton = document.getElementById("play-next-video");
const videoStatus = document.getElementById("video-status");

if (winterVideo && regionVideo) {
  winterVideo.defaultPlaybackRate = 2;
  winterVideo.playbackRate = 2;
  winterVideo.addEventListener("loadedmetadata", function () {
    winterVideo.playbackRate = 2;
    regionVideo.playbackRate = 1.75;
  });

  function playRegionVideo() {
    regionVideo.currentTime = 0;
    regionVideo.play().then(function () {
      playNextButton.hidden = true;
      videoStatus.textContent = "";
    }).catch(function () {
      playNextButton.hidden = false;
      videoStatus.textContent = "Use the button to start the next video.";
    });
  }

  winterVideo.addEventListener("ended", playRegionVideo);
  playNextButton.addEventListener("click", playRegionVideo);
}
