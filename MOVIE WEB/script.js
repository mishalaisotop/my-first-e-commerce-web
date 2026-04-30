const movies = [
    // English
    {
        title: "John Wick",
        description: "An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.",
        image: "https://image.tmdb.org/t/p/w500/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg",
        trailerId: "C0BMx-qxsP4",
        lang: "English",
        genre: "Action",
        mood: "Intense"
    },
    {
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
        image: "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
        trailerId: "YoHD9XEInc0",
        lang: "English",
        genre: "Thriller",
        mood: "Mysterious"
    },
    {
        title: "Deadpool",
        description: "A wisecracking mercenary gets experimented on and becomes immortal but ugly, and sets out to track down the man who ruined his looks.",
        image: "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
        trailerId: "Z5ezsCnWqBg",
        lang: "English",
        genre: "Comedy",
        mood: "Fun"
    },
    {
        title: "Spider-Man: Into the Spider-Verse",
        description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions.",
        image: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
        trailerId: "g4Hbz2j-fM0",
        lang: "English",
        genre: "Animation",
        mood: "Excited"
    },
    // Malayalam
    {
        title: "Minnal Murali",
        description: "An ordinary tailor gains superpowers after being struck by lightning, but must also face an unexpected adversary.",
        image: "https://image.tmdb.org/t/p/w500/efetKFDyptrRpoHBb103Tg3Auw5.jpg",
        trailerId: "tQ02g34t208",
        lang: "Malayalam",
        genre: "Action",
        mood: "Excited"
    },
    {
        title: "Drishyam",
        description: "A common man takes desperate measures to save his family from the dark side of the law after they commit an unexpected crime.",
        image: "https://image.tmdb.org/t/p/w500/7d8GLneJkF81q1POdK7VUrjWafX.jpg",
        trailerId: "DeS27376c9I",
        lang: "Malayalam",
        genre: "Thriller",
        mood: "Intense"
    },
    {
        title: "Premalu",
        description: "A romantic comedy set in Hyderabad following the lives of young Kochi natives navigating love and friendship.",
        image: "https://image.tmdb.org/t/p/w500/uPpmBjY3znUqGY8kYwI5xvOrSc0.jpg",
        trailerId: "rR_2ti4l3nM",
        lang: "Malayalam",
        genre: "Comedy",
        mood: "Happy"
    },
    {
        title: "Aavesham",
        description: "Three teens come to Bangalore for their engineering education and get involved in a fight, leading them to seek help from a local gangster.",
        image: "https://image.tmdb.org/t/p/w500/k5RWPaNjgRcNvGoawYaQHQwyctI.jpg",
        trailerId: "iL3l0l5q5wI",
        lang: "Malayalam",
        genre: "Action",
        mood: "Fun"
    },
    // Hindi
    {
        title: "Pathaan",
        description: "An Indian spy takes on the leader of a mercenary group who has a nefarious plan to spread a deadly lab-generated virus.",
        image: "https://image.tmdb.org/t/p/w500/arf00BkwvXo0CFKbaD9OpqdE4Nu.jpg",
        trailerId: "vCOER9I0wMq",
        lang: "Hindi",
        genre: "Action",
        mood: "Excited"
    },
    {
        title: "Andhadhun",
        description: "A series of mysterious events change the life of a blind pianist who must now report a crime that he should technically not have seen.",
        image: "https://image.tmdb.org/t/p/w500/dy3K6hNvwE05siGgiLJcEiwgpdO.jpg",
        trailerId: "u7a2l9wJjQo",
        lang: "Hindi",
        genre: "Thriller",
        mood: "Mysterious"
    },
    {
        title: "Hera Pheri",
        description: "Three unemployed men look for answers to all their financial problems, but when they reach their destination, they find themselves in trouble.",
        image: "https://image.tmdb.org/t/p/w500/23MKGUPT5laTStim4TaGhfgSltu.jpg",
        trailerId: "g5o9g5j3m7k1",
        lang: "Hindi",
        genre: "Comedy",
        mood: "Happy"
    },
    {
        title: "Animal",
        description: "A father-son bond is tested by the son's obsessive love and the violent path he takes to protect his family.",
        image: "https://image.tmdb.org/t/p/w500/hr9rjR3J0xBBKmlJ4n3gHId9ccx.jpg",
        trailerId: "dxK6g34t208",
        lang: "Hindi",
        genre: "Action",
        mood: "Intense"
    }
];

// State for filters
let activeFilters = {
    lang: 'all',
    genre: 'all',
    mood: 'all'
};

const movieGrid = document.getElementById('movie-grid');
const modal = document.getElementById('trailer-modal');
const trailerVideo = document.getElementById('trailer-video');
const closeModal = document.querySelector('.close-modal');

function renderMovies() {
    movieGrid.innerHTML = '';
    
    const filteredMovies = movies.filter(movie => {
        const langMatch = activeFilters.lang === 'all' || movie.lang === activeFilters.lang;
        const genreMatch = activeFilters.genre === 'all' || movie.genre === activeFilters.genre;
        const moodMatch = activeFilters.mood === 'all' || movie.mood === activeFilters.mood;
        return langMatch && genreMatch && moodMatch;
    });

    if (filteredMovies.length === 0) {
        movieGrid.innerHTML = '<div class="no-results">No movies found matching your criteria. Try different filters!</div>';
        return;
    }

    filteredMovies.forEach((movie, index) => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="poster-container">
                <img src="${movie.image}" alt="${movie.title}" 
                     loading="lazy"
                     onload="this.parentElement.classList.add('loaded')"
                     onerror="handleImageError(this, '${movie.title}')">
                <div class="trailer-overlay">
                    <button class="watch-trailer-btn" onclick="openTrailer('${movie.trailerId}')">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        Watch Trailer
                    </button>
                </div>
            </div>
            <div class="movie-info">
                <h2 class="movie-title">${movie.title}</h2>
                <p class="movie-description">${movie.description}</p>
                <div class="movie-tags">
                    <span class="tag">${movie.lang}</span>
                    <span class="tag">${movie.genre}</span>
                    <span class="tag">${movie.mood}</span>
                </div>
            </div>
        `;
        movieGrid.appendChild(card);
    });
}

function handleImageError(img, title) {
    img.src = `https://via.placeholder.com/500x750/141414/e50914?text=${encodeURIComponent(title)}`;
    img.parentElement.classList.add('loaded'); // Remove skeleton on error too
}

// Open trailer directly on YouTube (avoids embedding restrictions)
function openTrailer(id) {
    window.open(`https://www.youtube.com/watch?v=${id}`, '_blank');
}

// Event Listeners for Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const type = btn.dataset.type;
        const value = btn.dataset.value;
        
        // Update state
        activeFilters[type] = value;
        
        // Update UI of buttons in the same row
        const row = btn.parentElement;
        row.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Re-render
        renderMovies();
    });
});

// Initial Render
renderMovies();
