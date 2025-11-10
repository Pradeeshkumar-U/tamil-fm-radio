const jsonURL = "https://pradeeshkumar-u.github.io/radio/tamil.json";
const grid = document.getElementById("station-grid");
const nav = document.getElementById("category-nav");
const searchInput = document.getElementById("search");
const globalPlayer = document.getElementById("global-player");
const nowPlaying = document.getElementById("now-playing");
const playPauseBtn = document.getElementById("play-pause");
const volumeSlider = document.getElementById("volume");

let allStations = [];
let isPlaying = false;
let currentCategory = "Top";

fetch(jsonURL)
  .then(res => res.json())
  .then(data => {
    allStations = data;
    const categories = [...new Set(data.map(item => item.category))];
    categories.forEach(cat => {
      const li = document.createElement("li");
      
      li.textContent = cat;
      li.className = cat === "Top" ? "active-tab" : "";
      li.onclick = () => {
  currentCategory = cat;
  highlightTab(cat);
  renderStations(data.filter(item => item.category === cat));
};
      nav.appendChild(li);
      highlightTab("Top");
    });

    renderStations(data.filter(item => item.category === "Top")); // default tab
  });

function highlightTab(selected) {
  const tabs = document.querySelectorAll("#category-nav li");
  tabs.forEach(tab => {
    tab.classList.remove("active-tab");
    if (tab.textContent === selected) {
      tab.classList.add("active-tab");
    }
  });
}

function renderStations(stations) {
  grid.innerHTML = "";
  stations.forEach(station => {
    const card = document.createElement("div");
    card.className = "station-card";
    card.innerHTML = `
      <img src="${station.image_url}" alt="${station.channel_name}">
      <h3>${station.channel_name}</h3>
      <p>${station.category}</p>
    `;
    card.onclick = () => {
      globalPlayer.src = station.streaming_link;
      globalPlayer.play();
      playPauseBtn.textContent = "⏸";
      isPlaying = true;
      nowPlaying.textContent = `🎧 தற்போது ஒளிபரப்பாகிறது: ${station.channel_name}`;
    };
    grid.appendChild(card);
  });
}

playPauseBtn.addEventListener("click", () => {
  if (!globalPlayer.src) return;

  if (isPlaying) {
    globalPlayer.pause();
    playPauseBtn.textContent = "▶";
  } else {
    globalPlayer.play();
    playPauseBtn.textContent = "⏸";
  }
  isPlaying = !isPlaying;
});

volumeSlider.addEventListener("input", () => {
  globalPlayer.volume = volumeSlider.value;
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = allStations
    .filter(item => item.category === currentCategory)
    .filter(station => station.channel_name.toLowerCase().includes(query));
  renderStations(filtered);
});