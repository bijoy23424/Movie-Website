let left_btn = document.querySelector(".bi-chevron-left");
let right_btn = document.querySelector(".bi-chevron-right");
let cards = document.querySelector(".cards");
let json_URL = "movie.json";
let search = document.querySelector(".search");
let search_input = document.getElementById("search-input");
let series = document.querySelector("#series");
let movies = document.querySelector("#movies");
let search_cards_array = []; 

// --- Helper function to render cards (Reduces repeated code) ---
const renderCards = (elements) => {
    cards.innerHTML = ""; // Clear existing cards
    elements.forEach((ele) => {
        let { name, imdb, date, sposter, bposter, genre, url } = ele;
        let card = document.createElement("a");
        card.classList.add("card");
        card.href = url;
        card.innerHTML = `<img src="${sposter}" alt="${name}" class="poster">
            <div class="rest-card">
            <img src="${bposter}" alt="rest-image">
            <div class="container">
            <h4>${name}</h4>
            <div class="sub">
                <p>${genre}, ${date}</p>
                <h3><span>IMDB</span><i class="bi bi-star-fill"></i>${imdb}</h3>
            </div>
            </div>
            </div>`;
        cards.appendChild(card);
    });
};
// ---------------------------------------------------------------- //

// 1. SCROLL BUTTON LOGIC (Does not need data)
if (left_btn && cards) {
    left_btn.addEventListener("click", () => {
        cards.scrollLeft -= 500;
    });
}
if (right_btn && cards) {
    right_btn.addEventListener("click", () => {
        cards.scrollLeft += 500;
    });
}

// ---------------------------------------------------------------- //
// 2. DATA FETCHING AND RENDERING (ALL data-dependent code MUST be inside here)
// ---------------------------------------------------------------- //
fetch(json_URL).then(Response => Response.json()).then((data) => {
    
    // Initial Render of ALL Cards
    renderCards(data);

    // Initial Header Update
    if (data.length > 0) {
        document.getElementById("title").innerText = data[0].name;
        document.getElementById("ttile-para").innerText = data[0].descr || " "; 
        document.getElementById("gen").innerText = data[0].genre;
        document.getElementById("date").innerText = data[0].date;
        document.getElementById("rate").innerHTML = `<span>IMDB</span><i class="bi bi-star-fill"></i>${data[0].imdb}`;
    }

    // RENDER CARDS FOR SEARCH SECTION (.search)
    data.forEach(element => {
        let { name, imdb, date, sposter, genre, url } = element;
        let card = document.createElement("a");
        card.classList.add("card");
        card.href = url;
        card.innerHTML = `
            <img src="${sposter}" alt="${name}">
            <div class="container">
                <h3>${name}</h3>
                <p>${genre}, ${date}, <span>IMDB</span> <i class="bi bi-star-fill"></i>${imdb}</p>
            </div>`;
        
        search.appendChild(card);
        search_cards_array.push(card); 
    });
    
    // ---------------------------------------------------------------- //
    // 3. SEARCH INPUT FILTERING LOGIC (Needs search_cards_array which is made above)
    // ---------------------------------------------------------------- //
    search_input.addEventListener('keyup', () => {
        let filter = search_input.value.toUpperCase();
        
        if (filter.length === 0) {
            search.style.visibility = "hidden";
            search.style.opacity = "0";
            return;
        } else {
            search.style.visibility = "visible";
            search.style.opacity = "1";
        }

        search_cards_array.forEach(card => {
            let h3 = card.querySelector('h3');
            if (h3) {
                let txtValue = h3.textContent || h3.innerText;
                card.style.display = (txtValue.toUpperCase().indexOf(filter) > -1) ? "flex" : "none";
            }
        });
    });

    // ---------------------------------------------------------------- //
    // 4. WATCH/PLAY BUTTON LOGIC (Correctly placed)
    // ---------------------------------------------------------------- //
    let video = document.getElementsByTagName("video")[0];
    let play = document.getElementById("watch");
    
    if (play) {
        play.addEventListener("click", () => {
            if (video && video.paused) {
                video.play();
                play.innerHTML = `Play <i class="bi bi-pause-fill"></i>`;
            } else if (video) {
                video.pause();
                play.innerHTML = `watch <i class="bi bi-play-fill"></i>`;
            }
        });
    }

    // ---------------------------------------------------------------- //
    // 5. SERIES AND MOVIES BUTTON LOGIC (FIXED: Both correctly placed)
    // ---------------------------------------------------------------- //
    if (series) {
        series.addEventListener("click", () => {
            let series_arr = data.filter(ele => ele.type === "series"); // Needs 'data'
            renderCards(series_arr);
        });
    }

    if (movies) {
        movies.addEventListener("click", () => {
            let movies_arr = data.filter(ele => ele.type === "movie"); // Needs 'data'
            renderCards(movies_arr);
        });
    }

}); // End of the master fetch() block

// ---------------------------------------------------------------- //
// 6. SEARCH BAR VISIBILITY LOGIC (Does not need data)
// ---------------------------------------------------------------- //
if (search_input && search) {
    search_input.addEventListener('focus', () => {
        if (search_input.value.length > 0) {
            search.style.visibility = "visible";
            search.style.opacity = "1";
        }
    });

    document.addEventListener('click', (e) => {
        if (e.target !== search_input && e.target !== search && !search.contains(e.target)) {
            search.style.visibility = "hidden";
            search.style.opacity = "0";
        }
    });
}