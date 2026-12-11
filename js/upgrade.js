(function () {
  const INFO_KEY = "animeHubInfo_v1";
  const MOVIE_KEY = "animeHubMovies_v1";
  const GENRES = ["All","Action","Adventure","Comedy","Drama","Fantasy","Romance","Sci-Fi","Mystery","Supernatural","Sports"];
  const API = "https://graphql.anilist.co";
  let activeGenre = "All";

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const isEmpty = v => !v || v === "—" || String(v).startsWith("Hindi release");
  const isPlaceholder = s => !s || s === "Hindi dubbed anime catalogue." || s === "Anime details are being updated.";
  const clean = h => (h || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300);
  const aliasFor = n => (posterSearchAliases && posterSearchAliases[n]) || n;

  let infoCache = load(INFO_KEY, {});
  let movies = load(MOVIE_KEY, []);

  function compact(m) {
    return { y: m.seasonYear || (m.startDate && m.startDate.year) || null, e: m.episodes || null,
             r: m.averageScore || null, g: m.genres || [], s: clean(m.description), st: m.status };
  }

  function apply(a, c) {
    if (!c || c.none) return;
    if (isEmpty(a.year) && c.y) a.year = c.y;
    if (isEmpty(a.episodes)) a.episodes = c.e || (c.st === "RELEASING" ? "Ongoing" : a.episodes);
    if (isEmpty(a.rating) && c.r) a.rating = (c.r / 10).toFixed(1) + "/10";
    if (c.g && c.g.length) { a.genres = c.g; a.genre = c.g.slice(0, 2).join(" · "); }
    if (isPlaceholder(a.story) && c.s) a.story = c.s;
  }

  async function fillInfo() {
    const todo = animeData.filter(a => !a.isMovie && a.name !== "Big Buck Bunny Demo" && !infoCache[a.name]);
    const fields = "title{romaji english} seasonYear startDate{year} episodes status averageScore genres description";
    for (let i = 0; i < todo.length; i += 6) {
      const batch = todo.slice(i, i + 6);
      const query = "query{" + batch.map((a, j) =>
        `a${j}:Media(search:${JSON.stringify(aliasFor(a.name))},type:ANIME){${fields}}`).join(" ") + "}";
      try {
        const r = await fetch(API, { method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ query }) });
        const j = await r.json();
        if (!j || !j.data) { await sleep(5000); continue; }
        batch.forEach((a, k) => {
          const m = j.data["a" + k];
          if (m && posterTitleMatches(aliasFor(a.name), m)) { infoCache[a.name] = compact(m); apply(a, infoCache[a.name]); }
          else infoCache[a.name] = { none: true };
        });
        save(INFO_KEY, infoCache);
      } catch (e) { console.log("Info fetch failed", e); }
      await sleep(1500);
    }
  }

  function toMovie(m) {
    return {
      name: m.title.english || m.title.romaji,
      genre: (m.genres || []).slice(0, 2).join(" · ") || "Movie",
      genres: m.genres || [],
      image: m.coverImage.extraLarge || m.coverImage.large,
      story: clean(m.description) || "Anime movie.",
      year: m.seasonYear || "—", episodes: "Movie",
      rating: m.averageScore ? (m.averageScore / 10).toFixed(1) + "/10" : "—",
      isMovie: true
    };
  }

  function addMovies() {
    movies.forEach(m => {
      if (animeData.some(a => a.name === m.name)) return;
      savedPosterCache[m.name] = m.image;
      animeData.push(Object.assign({}, m));
    });
  }

  async function loadMovies() {
    if (!movies.length) {
      const query = "query{Page(perPage:24){media(type:ANIME,format:MOVIE,sort:POPULARITY_DESC){title{romaji english} coverImage{extraLarge large} seasonYear averageScore genres description}}}";
      try {
        const r = await fetch(API, { method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ query }) });
        const j = await r.json();
        const list = (j.data && j.data.Page && j.data.Page.media) || [];
        movies = list.map(toMovie);
        if (movies.length) save(MOVIE_KEY, movies);
      } catch (e) { console.log("Movies fetch failed", e); }
    }
    addMovies();
  }

  function matches(a) {
    if (activeGenre === "All") return true;
    const gs = a.genres || String(a.genre || "").split(/\s*·\s*/);
    return gs.includes(activeGenre);
  }

  function applyFilters() {
    const input = document.getElementById("search");
    const q = ((input && input.value) || "").trim().toLowerCase();
    const list = animeData.filter(a => (q ? a.name.toLowerCase().includes(q) : !a.isMovie) && matches(a));
    displayAnime(list, "animeList");
    if (!list.length) document.getElementById("animeList").innerHTML = "<p>Koi anime nahi mila 😅</p>";
  }

  function refresh() {
    applyFilters();
    displayAnime(animeData.filter(a => a.hindiDub), "hindiList");
    displayAnime(animeData.filter(a => a.isMovie), "movieList");
    displayMyList();
  }

  function buildGenreBar() {
    const first = document.querySelector("main > h2");
    if (!first || document.getElementById("genreBar")) return;
    const st = document.createElement("style");
    st.textContent = "#genreBar{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;margin-top:10px}" +
      ".genre-chip{padding:8px 16px;border-radius:20px;border:1px solid #7041a0;background:#171127;color:#e9d5ff;font-size:13px}" +
      ".genre-chip.active{background:linear-gradient(120deg,#9333ea,#2563eb);border-color:#22d3ee;color:#fff}";
    document.head.appendChild(st);
    const bar = document.createElement("div");
    bar.id = "genreBar";
    GENRES.forEach(g => {
      const b = document.createElement("button");
      b.textContent = g;
      b.className = "genre-chip" + (g === "All" ? " active" : "");
      b.onclick = () => {
        activeGenre = g;
        bar.querySelectorAll(".genre-chip").forEach(x => x.classList.toggle("active", x === b));
        applyFilters();
      };
      bar.appendChild(b);
    });
    first.before(bar);
  }

  async function start() {
    buildGenreBar();
    const input = document.getElementById("search");
    if (input) {
      input.removeEventListener("input", searchAnime);
      input.addEventListener("input", applyFilters);
    }
    animeData.forEach(a => apply(a, infoCache[a.name]));
    await loadMovies();
    refresh();
    await fillInfo();
    refresh();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
