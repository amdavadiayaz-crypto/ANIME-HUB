// 1. Search wiring
document.getElementById("search")?.addEventListener("input", searchAnime);

// 2. Details buttons (apostrophe-safe)
const _showDetails = showDetails;
window.showDetails = function (anime) {
  _showDetails(anime);
  const b = document.querySelectorAll("#animeDetails .details-content > button");
  if (b.length < 4) return;
  b[0].onclick = () => showSeasons(anime.name);
  b[1].onclick = () => window.open("https://www.justwatch.com/in/search?q=" + encodeURIComponent(anime.name), "_blank");
  b[2].onclick = () => window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(anime.name + " official trailer"), "_blank");
  b[3].onclick = () => addToList(anime.name);
};

// 3. Seasons: no more silent failure
const _showSeasons = showSeasons;
window.showSeasons = function (name) {
  const known = ["Big Buck Bunny Demo", "Naruto", "Dragon Ball", "One Piece"];
  if (known.includes(name) || episodeSeasons[name]) return _showSeasons(name);
  const page = document.getElementById("animeDetails");
  page.innerHTML = `<div class="details-box">
    <button class="close-btn">✕</button>
    <h2 id="noEpTitle"></h2>
    <p>Is anime ki episode list abhi available nahi hai. Jaldi add hogi. 🚧</p>
    <button id="noEpBack">⬅ Back</button>
  </div>`;
  page.querySelector("#noEpTitle").textContent = name;
  page.querySelector(".close-btn").onclick = closeDetails;
  page.querySelector("#noEpBack").onclick = () => {
    const a = animeData.find(x => x.name === name);
    if (a) showDetails(a);
  };
  page.style.display = "flex";
};

// 4. Load posters only for cards that are on screen
const _loadAnimePoster = loadAnimePoster;
window.loadAnimePoster = function (anime, img) {
  if (savedPosterCache[anime.name]) return _loadAnimePoster(anime, img);
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        obs.disconnect();
        _loadAnimePoster(anime, img);
      }
    });
  }, { rootMargin: "200px" });
  io.observe(img);
};
