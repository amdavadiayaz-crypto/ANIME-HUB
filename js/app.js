const animeData = [
    {
        name: "Naruto",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
        story: "Naruto एक ऐसे निंजा की कहानी है जो Hokage बनने का सपना देखता है।"
    },
    {
        name: "Demon Slayer",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        story: "Tanjiro अपनी बहन को बचाने और Demons से लड़ने के लिए सफर शुरू करता है।"
    },
    {
        name: "One Piece",
        genre: "Adventure",
        image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
        story: "Luffy अपने दोस्तों के साथ One Piece खजाने की खोज में निकलता है।"
    },
    {
        name: "Death Note",
        genre: "Mystery",
        image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
        story: "एक रहस्यमयी नोटबुक Light Yagami की जिंदगी बदल देती है।"
    },
    {
        name: "Jujutsu Kaisen",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        story: "Yuji Itadori Curses के खिलाफ लड़ाई में शामिल होता है।"
    },
    {
        name: "Attack on Titan",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        story: "इंसानियत विशाल Titans से बचने के लिए संघर्ष करती है।"
    },
    {
        name: "Solo Leveling",
        genre: "Fantasy",
        image: "https://cdn.myanimelist.net/images/anime/1801/142390.jpg",
        story: "Sung Jinwoo एक कमजोर Hunter से शक्तिशाली Hunter बनता है।"
    },
    {
        name: "Dragon Ball",
        genre: "Adventure",
        image: "https://cdn.myanimelist.net/images/anime/1887/92364.jpg",
        story: "Goku और उसके दोस्तों के रोमांच की कहानी।"
    },
    {
        name: "Big Buck Bunny Demo",
    genre: "Animation · Video Demo",
    image: "https://placehold.co/300x420/171127/ffffff?text=Video+Demo",
    story: "ANIME-HUB video player ka demo episode.",
    year: "2008",
    episodes: 1
}
];
const freeHindiCatalog = ['Jujutsu Kaisen', 'Blue Lock', 'Attack on Titan', 'My Hero Academia', 'Overlord', 'One Punch Man', 'Hunter x Hunter', "JoJo's Bizarre Adventure", 'Assassination Classroom', 'SPY x FAMILY', 'Fairy Tail', 'Fairy Tail: 100 Years Quest', 'Re:ZERO - Starting Life in Another World', 'That Time I Got Reincarnated as a Slime', 'Classroom of the Elite', 'Mob Psycho 100', 'Tokyo Revengers', 'DAN DA DAN', 'Pokémon Journeys: The Series', 'Pokémon Horizons: The Series', 'Pokémon the Series: XY', 'Pokémon the Series: XYZ', 'Pokémon: Diamond and Pearl', 'Zom 100: Bucket List of the Dead', 'Welcome to Demon School! Iruma-kun', 'Mushoku Tensei: Jobless Reincarnation', 'The God of High School', 'Yowayowa Sensei', 'Skeleton Knight in Another World', 'Cells at Work!', 'Junji Ito Collection', "BOFURI: I Don't Want to Get Hurt, so I'll Max Out My Defense!", 'Campfire Cooking in Another World with My Absurd Skill', 'Ragna Crimson', 'I Was Reincarnated as the 7th Prince', "The World's Finest Assassin Gets Reincarnated in Another World", "Welcome to the Outcast's Restaurant!", "As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World", 'Reborn to Master the Blade: From Hero-King to Extraordinary Squire', 'Dekin no Mogura: The Earthbound Mole', "Even Given the Worthless Appraiser Class, I'm Actually the Strongest", 'I Parry Everything', 'Easygoing Territory Defense by the Optimistic Lord'];

const freeHindiSet = new Set(freeHindiCatalog);

animeData.forEach(anime => {
    if (freeHindiSet.has(anime.name)) anime.hindiDub = true;
});

const extraHindiAnime = freeHindiCatalog
    .filter(name => !animeData.some(anime => anime.name === name))
    .map(name => ({
        name,
        genre: "Anime",
        image: "https://placehold.co/300x420/171127/ffffff?text=Anime+Poster",
        story: "Hindi dubbed anime catalogue.",
        hindiDub: true,
        year: "—",
        episodes: "Hindi release varies",
        rating: "—"
    }));

animeData.push(...extraHindiAnime);

const animeInfo = {
    "Naruto": { year: 2002, episodes: "220", rating: "8.4/10" },
    "Demon Slayer": { year: 2019, episodes: "63", rating: "8.6/10" },
    "One Piece": { year: 1999, episodes: "1000+", rating: "9.0/10" },
    "Death Note": { year: 2006, episodes: "37", rating: "8.6/10" },
    "Jujutsu Kaisen": { year: 2020, episodes: "47", rating: "8.5/10" },
    "Attack on Titan": { year: 2013, episodes: "87", rating: "9.1/10" },
    "Solo Leveling": { year: 2024, episodes: "25", rating: "8.5/10" },
    "Dragon Ball": { year: 1986, episodes: "153", rating: "8.0/10" }
};

animeData.forEach(anime => {
    Object.assign(anime, animeInfo[anime.name]);
});

const additionalAnimeNames = ['Naruto Shippuden', 'Black Clover', 'Haikyu!!', 'Dr. Stone', 'Vinland Saga', 'Fire Force', 'The Rising of the Shield Hero', 'KonoSuba', 'Sword Art Online', 'Tokyo Ghoul', 'Parasyte', 'Erased', 'Steins;Gate', 'Code Geass', 'Fullmetal Alchemist: Brotherhood', 'Bleach', 'Boruto', 'Hellsing Ultimate', 'The Seven Deadly Sins', 'Noragami', 'Blue Exorcist', 'Soul Eater', 'Black Butler', "Kuroko's Basketball", 'Slam Dunk', 'Initial D', 'Bungo Stray Dogs', 'The Promised Neverland', 'Made in Abyss', 'Drifters', 'Akame ga Kill!', 'Seraph of the End', 'Food Wars!', 'The Disastrous Life of Saiki K.', 'Hyouka', 'Your Lie in April', 'Violet Evergarden', 'Toradora!', 'Fruits Basket', 'Horimiya', 'Kaguya-sama: Love Is War', "The Ancient Magus' Bride", 'Log Horizon', 'No Game No Life', 'Grimgar: Ashes and Illusions', 'The Faraway Paladin', 'Tsukimichi: Moonlit Fantasy', 'The Eminence in Shadow', 'The Misfit of Demon King Academy', 'The Devil Is a Part-Timer!', "Frieren: Beyond Journey's End"];

const additionalAnime = additionalAnimeNames
    .filter(name => !animeData.some(anime => anime.name === name))
    .map(name => ({
        name,
        genre: "Anime",
        image: "https://placehold.co/300x420/171127/ffffff?text=Loading",
        story: "Anime details are being updated.",
        hindiDub: false,
        year: "—",
        episodes: "—",
        rating: "—"
    }));

animeData.push(...additionalAnime);


function displayAnime(list, elementId) {
    const container = document.getElementById(elementId);
    if (!container) return;

    container.innerHTML = "";

    list.forEach(anime => {
        const card = document.createElement("div");
        card.className = "anime-card";

        const img = document.createElement("img");
        img.src = anime.image;
        img.alt = anime.name;
        img.loading = "lazy";
        loadAnimePoster(anime, img);

        const title = document.createElement("h3");
        title.textContent = anime.name;

        const genre = document.createElement("p");
        genre.textContent = anime.genre;

        card.append(img, title, genre);
        card.addEventListener("click", () => showDetails(anime));
        container.appendChild(card);
    });
}

function showDetails(anime) {
    let page = document.getElementById("animeDetails");

    if (!page) {
        page = document.createElement("div");
        page.id = "animeDetails";
        page.className = "details-overlay";
        document.body.appendChild(page);
    }

    page.innerHTML = `
        <div class="details-box premium-details">
            <div class="details-hero">
                <img src="${anime.image}" alt="${anime.name}">
                <div class="details-hero-overlay"></div>
                <button class="close-btn" onclick="closeDetails()">✕</button>
                <div class="details-title">
                    <h2>${anime.name}</h2>
                    <p>${anime.genre}</p>
                </div>
            </div>

            <div class="details-content">
                <div class="details-meta">
                    <span>⭐ ${anime.rating || "—"}</span>
                    <span>📅 ${anime.year || "—"}</span>
                    <span>🎬 ${anime.episodes || "—"} Episodes</span>
                </div>

                <p class="details-language">
                    🌐 Language: ${anime.hindiDub ? "Hindi Dub listed (unverified)" : "Hindi Dub not confirmed"}
                </p>

                <p class="details-story">${anime.story || "इस Anime की कहानी की जानकारी जल्द उपलब्ध होगी।"}</p>

                <button class="details-main-btn" onclick="showSeasons('${anime.name}')">
                    📺 Watch Seasons & Episodes
                </button>
                <button onclick="window.open('https://www.justwatch.com/in/search?q=' + encodeURIComponent('${anime.name}'), '_blank')">
                    ▶️ Play Now
                </button>
                <button onclick="window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent('${anime.name} official trailer'), '_blank')">
                    🎬 Watch Trailer
                </button>
                <button onclick="addToList('${anime.name}')">
                    ❤️ Add to My List
                </button>
            </div>
        </div>
    `;
    page.style.display = "flex";
}

function closeDetails() {
    const page = document.getElementById("animeDetails");
    if (page) page.style.display = "none";
}

function addToList(name) {
    let myList = JSON.parse(localStorage.getItem("myAnimeList")) || [];

    if (!myList.includes(name)) {
        myList.push(name);
        localStorage.setItem("myAnimeList", JSON.stringify(myList));
        alert(name + " added to My List!");
    } else {
        alert("Already added to My List!");
    }

    displayMyList();
}

function displayMyList() {
    const savedNames = JSON.parse(localStorage.getItem("myAnimeList")) || [];
    const savedAnime = animeData.filter(anime => savedNames.includes(anime.name));
    const container = document.getElementById("myList");

    if (!container) return;

    if (savedAnime.length === 0) {
        container.innerHTML = "<p>अभी आपकी My List खाली है। Anime जोड़ें! ❤️</p>";
        return;
    }

    displayAnime(savedAnime, "myList");
}

function showMyList() {
    displayMyList();
    document.getElementById("myList").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function searchAnime() {
    const input = document.getElementById("search");
    if (!input) return;

    const query = input.value.toLowerCase();

    const filtered = animeData.filter(anime =>
        anime.name.toLowerCase().includes(query)
    );

    displayAnime(filtered, "animeList");
}

const freeHindiNames = [
    "Demon Slayer",
    "Jujutsu Kaisen",
    "Attack on Titan"
];

function initAnimeHub() {
    displayAnime(animeData, "animeList");
    displayAnime(animeData.slice(0, 4), "popularList");
    displayAnime(animeData.filter(anime => anime.hindiDub), "hindiList");
    displayAnime([], "movieList");
    displayMyList();
}

document.addEventListener("DOMContentLoaded", initAnimeHub);

const episodeSeasons = {
    "Demon Slayer": [26, 7, 11, 11, 8],
    "Death Note": [37],
    "Jujutsu Kaisen": [24, 23],
    "Attack on Titan": [25, 12, 22, 16, 12, 2],
    "Solo Leveling": [12, 13]
};

function showSeasons(name) {
    const page = document.getElementById("animeDetails");

    if (name === "Big Buck Bunny Demo") {
        showEpisodes(name, 1, 1);
        return;
    }

    if (name === "Naruto") {
        showEpisodes(name, 1, 220, true);
        return;
    }

    if (name === "Dragon Ball") {
        showEpisodes(name, 1, 153, true);
        return;
    }

    if (name === "One Piece") {
        showEpisodes(name, 1, 100, true);
        return;
    }

    const counts = episodeSeasons[name];
    if (!counts) return;

    page.innerHTML = `
        <div class="details-box">
            <button class="close-btn" onclick="closeDetails()">✕</button>
            <h2>📺 ${name} - Seasons</h2>
            <div class="season-list">
                ${counts.map((count, i) => `
                    <button onclick="showEpisodes('${name}', ${i + 1}, ${count})">
                        Season ${i + 1} (${count} Episodes)
                    </button>
                `).join("")}
            </div>
        </div>
    `;
    page.style.display = "flex";
}

function showEpisodes(name, season, count, ongoing = false, offset = 0) {
    const page = document.getElementById("animeDetails");
    const start = offset + 1;
    const end = Math.min(offset + 50, count);

    page.innerHTML = `
        <div class="details-box">
            <div class="back-btn" role="button" tabindex="0" style="display:inline-block!important;background:transparent!important;background-color:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:8px 0!important;color:white!important;" onclick="${['Naruto', 'One Piece', 'Dragon Ball'].includes(name) ? "showDetails('" + name + "')" : "showSeasons('" + name + "')"}">
                ⬅ Back
            </div>
            <h2>${name} ${ongoing ? "" : "- Season " + season}</h2>
            <div class="episode-list">
                ${Array.from({length: end - offset}, (_, i) => `
                    <button onclick="playEpisode('${name}', ${season}, ${start + i})">
                        Episode ${start + i}
                    </button>
                `).join("")}
            </div>
            ${(name === "One Piece" || offset + 50 < count) ? `
                <button onclick="showEpisodes('${name}', ${season}, ${name === "One Piece" ? count + 100 : count}, true, ${offset + 50})">
                    Next Episodes ➜
                </button>
            ` : ""}
        </div>
    `;
    page.style.display = "flex";
}



function playEpisode(name, season, episode) {
    const page = document.getElementById("animeDetails");

    page.innerHTML = `
        <div class="details-box anime-player-page">
            <div class="player-topbar">
                <button onclick="showSeasons('${name}')">❮</button>
                <span>${name} · S${season} E${episode}</span>
                <button onclick="togglePlayerMenu('playerMenu')">☰</button>
                <button onclick="togglePlayerFullscreen()">⛶</button>
            </div>

            <div class="custom-player" id="customPlayer">
                <video id="animePlayer" playsinline></video>

                <div class="player-center-controls">
                    <button onclick="skipVideo(-10)">↶ 10</button>
                    <button id="mainPlayBtn" onclick="toggleVideo()">▶</button>
                    <button onclick="skipVideo(10)">10 ↷</button>
                </div>

                <div class="player-bottom-controls">
                    <div class="player-timeline">
                        <span id="currentTime">0:00</span>
                        <input type="range" id="seekBar" value="0" min="0" max="100">
                        <span id="duration">0:00</span>
                    </div>

                    <div class="player-tools">
                        <button onclick="togglePlayerLock()">🔒 Lock</button>
                        <button onclick="toggleFit()">⛶ Fit Screen</button>
                        <button onclick="togglePlayerMenu('speedMenu')">⏩ Speed</button>
                        <button onclick="togglePlayerMenu('qualityMenu')">HD Quality</button>
                        <button onclick="document.getElementById('subtitleFile').click()">字幕 Subtitles</button>
                        <button onclick="showAudioInfo()">🌐 Audio</button>
                    </div>
                </div>

                <div class="player-popup" id="speedMenu">
                    <button onclick="setSpeed(0.75)">0.75x</button>
                    <button onclick="setSpeed(1)">1x ✓</button>
                    <button onclick="setSpeed(1.25)">1.25x</button>
                    <button onclick="setSpeed(1.5)">1.5x</button>
                    <button onclick="setSpeed(2)">2x</button>
                </div>

                <div class="player-popup" id="qualityMenu">
                    <button onclick="setQuality('contain')">Fit Screen</button>
                    <button onclick="setQuality('cover')">Fill Screen</button>
                </div>

                <div class="player-popup" id="playerMenu">
                    <button onclick="togglePlayerFullscreen()">Full Screen</button>
                    <button onclick="toggleFit()">Fit / Fill Screen</button>
                </div>
            </div>

            <label class="video-file-label" for="videoFile">
                📁 Select Video File
            </label>
            <input type="file" id="videoFile" class="video-file-input" accept="video/*">
            <input type="file" id="subtitleFile" accept=".vtt" hidden>

            <p id="videoStatus">Apni video file select karein.</p>
        </div>
    `;

    page.style.display = "flex";

    const video = document.getElementById("animePlayer");

    document.getElementById("videoFile").addEventListener("change", function() {
        const file = this.files[0];
        if (!file) return;

        video.src = URL.createObjectURL(file);
        document.getElementById("videoStatus").textContent = "Now Playing: " + file.name;
        video.play();
    });

    video.addEventListener("timeupdate", updatePlayerTime);
    video.addEventListener("loadedmetadata", updatePlayerTime);
    video.addEventListener("play", () => {
        document.getElementById("mainPlayBtn").textContent = "Ⅱ";
    });
    video.addEventListener("pause", () => {
        document.getElementById("mainPlayBtn").textContent = "▶";
    });

    document.getElementById("seekBar").addEventListener("input", function() {
        if (video.duration) video.currentTime = video.duration * this.value / 100;
    });

    document.getElementById("subtitleFile").addEventListener("change", function() {
        const file = this.files[0];
        if (!file) return;
        const track = document.createElement("track");
        track.kind = "subtitles";
        track.label = "Subtitles";
        track.srclang = "hi";
        track.src = URL.createObjectURL(file);
        track.default = true;
        video.appendChild(track);
        document.getElementById("videoStatus").textContent = "Subtitle loaded.";
    });
}

function updatePlayerTime() {
    const video = document.getElementById("animePlayer");
    if (!video) return;
    const format = t => {
        if (!Number.isFinite(t)) return "0:00";
        return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
    };
    document.getElementById("currentTime").textContent = format(video.currentTime);
    document.getElementById("duration").textContent = format(video.duration);
    document.getElementById("seekBar").value =
        video.duration ? video.currentTime / video.duration * 100 : 0;
}

function toggleVideo() {
    const video = document.getElementById("animePlayer");
    if (video.paused) video.play();
    else video.pause();
}

function skipVideo(seconds) {
    const video = document.getElementById("animePlayer");
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + seconds));
}

function setSpeed(speed) {
    document.getElementById("animePlayer").playbackRate = speed;
    document.querySelectorAll(".player-popup").forEach(menu => menu.style.display = "none");
}

function togglePlayerMenu(id) {
    document.querySelectorAll(".player-popup").forEach(menu => {
        menu.style.display = menu.id === id && menu.style.display !== "block" ? "block" : "none";
    });
}

function setQuality(mode) {
    document.getElementById("animePlayer").style.objectFit = mode;
    document.querySelectorAll(".player-popup").forEach(menu => menu.style.display = "none");
}

function toggleFit() {
    const video = document.getElementById("animePlayer");
    video.style.objectFit = video.style.objectFit === "cover" ? "contain" : "cover";
}

function togglePlayerFullscreen() {
    const player = document.getElementById("customPlayer");
    if (!document.fullscreenElement) {
        player.requestFullscreen?.();
    } else {
        document.exitFullscreen?.();
    }
}

function togglePlayerLock() {
    const controls = document.querySelector(".player-bottom-controls");
    controls.style.display = controls.style.display === "none" ? "block" : "none";
}

function showAudioInfo() {
    alert("Audio track selection is not available for this local video.");
}



// ANILIST AUTO ANIME POSTER SYSTEM
const posterCache = {};
const savedPosterCache = JSON.parse(
    localStorage.getItem("animeHubPosterCache") || "{}"
);
let posterQueue = Promise.resolve();

const posterSearchAliases = {
    "The Ancient Magus' Bride": "Mahoutsukai no Yome",
    "Grimgar: Ashes and Illusions": "Hai to Gensou no Grimgar",
    "Demon Slayer": "Kimetsu no Yaiba",
    "Frieren: Beyond Journey's End": "Sousou no Frieren",
    "Pokémon Horizons: The Series": "Pokemon Horizons",
    "Pokémon Journeys: The Series": "Pokemon Journeys",
    "Pokémon the Series: XY": "Pokemon XY",
    "Pokémon the Series: XYZ": "Pokemon XYZ",
    "Pokémon: Diamond and Pearl": "Pokemon Diamond and Pearl"
};

function normalizePosterTitle(value) {
    return (value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9 ]/g, " ")
        .split(/\s+/)
        .filter(word => word && !["the", "of", "and", "a", "no", "to"].includes(word));
}

function posterTitleMatches(searchName, media) {
    const wanted = normalizePosterTitle(searchName);
    const titles = [
        media.title?.english,
        media.title?.romaji
    ].filter(Boolean);

    return titles.some(title => {
        const found = normalizePosterTitle(title);
        const matches = wanted.filter(word => found.includes(word));
        return matches.length >= Math.min(2, wanted.length);
    });
}

function loadAnimePoster(anime, img) {
    if (savedPosterCache[anime.name]) {
        anime.image = savedPosterCache[anime.name];
        img.src = anime.image;
        return;
    }

    if (!posterCache[anime.name]) {
        const searchName = posterSearchAliases[anime.name] || anime.name;

        posterCache[anime.name] = posterQueue.then(async () => {
            try {
                const query = `
                    query ($search: String) {
                        Media(search: $search, type: ANIME) {
                            title {
                                romaji
                                english
                            }
                            coverImage {
                                extraLarge
                                large
                            }
                        }
                    }
                `;

                const response = await fetch("https://graphql.anilist.co", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        query,
                        variables: { search: searchName }
                    })
                });

                if (!response.ok) return null;

                const result = await response.json();
                const media = result.data?.Media;

                if (!media || !posterTitleMatches(searchName, media)) {
                    console.log("Verified poster not found:", anime.name);
                    return null;
                }

                return media.coverImage?.extraLarge ||
                       media.coverImage?.large || null;

            } catch (error) {
                console.log("Poster loading failed:", anime.name, error);
                return null;
            }
        });

        posterQueue = posterCache[anime.name].then(
            () => new Promise(resolve => setTimeout(resolve, 700)),
            () => new Promise(resolve => setTimeout(resolve, 700))
        );
    }

    posterCache[anime.name].then(url => {
        if (url) {
            anime.image = url;
            img.src = url;
            savedPosterCache[anime.name] = url;
            try {
                localStorage.setItem(
                    "animeHubPosterCache",
                    JSON.stringify(savedPosterCache)
                );
            } catch (error) {
                console.log("Poster cache save failed:", error);
            }
        }
    });
}

// ===== ANIME HUB FEATURED SLIDER =====

async function initFeaturedSlider() {
    const titles = [
        "Naruto",
        "Demon Slayer",
        "One Piece",
        "Jujutsu Kaisen",
        "Attack on Titan"
    ];

    const slide = document.getElementById("featuredSlide");
    if (!slide) return;

    const featured = [];
    const aliases = {
        "Demon Slayer": "Kimetsu no Yaiba"
    };

    for (const name of titles) {
        const anime = animeData.find(a => a.name === name);
        if (!anime) continue;

        const searchName = aliases[name] || name;

        try {
            const response = await fetch("https://graphql.anilist.co", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    query: `query ($search: String) {
                        Media(search: $search, type: ANIME) {
                            title { english romaji }
                            coverImage { extraLarge large }
                        }
                    }`,
                    variables: { search: searchName }
                })
            });

            const result = await response.json();
            const media = result.data?.Media;

            if (media && posterTitleMatches(searchName, media)) {
                anime.image = media.coverImage?.extraLarge ||
                              media.coverImage?.large || anime.image;
            }

            featured.push(anime);
        } catch (error) {
            console.log("Featured poster error:", name, error);
            featured.push(anime);
        }

        await new Promise(resolve => setTimeout(resolve, 700));
    }

    if (!featured.length) return;

    let current = 0;

    function showFeatured(index) {
        current = (index + featured.length) % featured.length;
        const anime = featured[current];

        slide.style.backgroundImage = "none";
        slide.innerHTML = `
            <img class="featured-poster" src="${anime.image}" alt="${anime.name}">
            <div class="featured-info">
                <span>⚡ FEATURED ANIME</span>
                <h2>${anime.name}</h2>
                <p>${anime.story || "Discover this amazing anime adventure."}</p>
                <button id="featuredWatch">▶ Explore Anime</button>
            </div>
        `;

        document.getElementById("featuredWatch")
            .addEventListener("click", () => showDetails(anime));
    }

    document.getElementById("sliderPrev").onclick = () => {
        showFeatured(current - 1);
        restartTimer();
    };

    document.getElementById("sliderNext").onclick = () => {
        showFeatured(current + 1);
        restartTimer();
    };

    let timer;

    function restartTimer() {
        clearInterval(timer);
        timer = setInterval(() => {
            showFeatured(current + 1);
        }, 5000);
    }

    showFeatured(0);
    restartTimer();
}

document.addEventListener("DOMContentLoaded", initFeaturedSlider);
