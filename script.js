const API_KEY = "DEMO_KEY";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const currentImageContainer = document.getElementById(
  "current-image-container"
);
const searchHistory = document.getElementById("search-history");

window.onload = () => {
  getCurrentImageOfTheDay();
  addSearchToHistory();
};

// Fetch current day's image
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];

  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${currentDate}`
    );

    const data = await response.json();

    showImage(data);
  } catch (error) {
    currentImageContainer.innerHTML =
      "<p>Failed to load image.</p>";
  }
}

// Fetch selected date image
async function getImageOfTheDay(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
    );

    const data = await response.json();

    showImage(data);

    saveSearch(date);
    addSearchToHistory();
  } catch (error) {
    currentImageContainer.innerHTML =
      "<p>Failed to load image.</p>";
  }
}

// Display image data
function showImage(data) {
  currentImageContainer.innerHTML = `
    <h2>${data.title}</h2>
    <img src="${data.url}" alt="${data.title}" width="100%">
    <p>${data.explanation}</p>
  `;
}

// Save search in localStorage
function saveSearch(date) {
  let searches =
    JSON.parse(localStorage.getItem("searches")) || [];

  searches.push(date);

  localStorage.setItem(
    "searches",
    JSON.stringify(searches)
  );
}

// Render search history
function addSearchToHistory() {
  searchHistory.innerHTML = "";

  const searches =
    JSON.parse(localStorage.getItem("searches")) || [];

  searches.forEach((date) => {
    const li = document.createElement("li");

    li.textContent = date;

    li.addEventListener("click", () => {
      getImageOfTheDay(date);
    });

    searchHistory.appendChild(li);
  });
}

// Form submit
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const date = searchInput.value;

  if (date) {
    getImageOfTheDay(date);
  }
});