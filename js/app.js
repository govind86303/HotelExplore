// ==============================
// GLOBAL VARIABLES
// ==============================

let allHotels = [];
let filteredHotels = [];
let visibleCount = 20;

let disableInfiniteScroll = false;

const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const sortSelect = document.getElementById("sortSelect");

let favoriteMode = false;

const homeLink = document.querySelector('a[href="#home"]');
const hotelsLink = document.querySelector('a[href="#hotels"]');
const favoritesLink = document.querySelector('a[href="#favorites"]');



// ==============================
// LOAD HOTELS (API CALL ONLY ONCE)
// ==============================

async function loadHotels() {

    const hotelContainer = document.getElementById("hotelContainer");

    hotelContainer.innerHTML = "";

    for (let i = 0; i < 6; i++) {

        hotelContainer.innerHTML += `

            <div class="skeleton-card">

                <div class="skeleton-image"></div>

                <div class="skeleton-content">

                    <div class="skeleton-line"></div>

                    <div class="skeleton-line short"></div>

                    <div class="skeleton-line"></div>

                    <div class="skeleton-btn"></div>

                </div>

            </div>

        `;

    }

    allHotels = await getHotels();

    applyFilters();

}

loadHotels();


// ==============================
// MAIN FILTER FUNCTION
// ==============================

function applyFilters() {
    
    const sectionTitle = document.querySelector(".hotel-section h2");

    if (favoriteMode) {

    const favoriteIds = getFavorites();

    filteredHotels = allHotels.filter(hotel =>
        favoriteIds.includes(hotel.id)
    );

    sectionTitle.innerHTML =
        `❤️ Favorite Hotels (${filteredHotels.length})`;

} else {

    filteredHotels = [...allHotels];

    sectionTitle.innerHTML =
        `🏨 Popular Hotels (${filteredHotels.length})`;

}

    // ---------------- SEARCH ----------------

    const searchText = searchInput.value.trim().toLowerCase();

    if (searchText !== "") {

        filteredHotels = filteredHotels.filter(hotel =>

            hotel.name.toLowerCase().includes(searchText)

        );

    }


    // ---------------- LOCATION ----------------

    const selectedCity = locationFilter.value;

    if (selectedCity !== "") {

        filteredHotels = filteredHotels.filter(hotel =>

            hotel.location === selectedCity

        );

    }


    // ---------------- SORT ----------------

    if (sortSelect.value === "low") {

        filteredHotels.sort((a, b) =>

            Number(a.price) - Number(b.price)

        );

    }

    else if (sortSelect.value === "high") {

        filteredHotels.sort((a, b) =>

            Number(b.price) - Number(a.price)

        );

    }


    // ---------------- SHOW HOTELS ----------------

    filteredHotels = [...filteredHotels];
    visibleCount = 20;
    displayHotels(filteredHotels.slice(0, visibleCount));

   

const badge = document.getElementById("favCount");

if (badge) {

    const count = getFavorites().length;

    if (count > 0) {

        badge.style.display = "inline-flex";
        badge.textContent = count;

    } else {

        badge.style.display = "none";

    }

}

}



// ==============================
// EVENTS
// ==============================

searchInput.addEventListener("input", applyFilters);

locationFilter.addEventListener("change", applyFilters);

sortSelect.addEventListener("change", applyFilters);



window.addEventListener("scroll", () => {


    if (disableInfiniteScroll) return; 

    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
    ) {

        if (visibleCount < filteredHotels.length) {

            visibleCount += 20;

            displayHotels(filteredHotels.slice(0, visibleCount));

        }

    }

});

// ================= DARK MODE =================

const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.textContent = "🌙";

    }

});

// ================= EXPLORE BUTTON =================

const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", () => {

    document.getElementById("hotels").scrollIntoView({

        behavior: "smooth"

    });

});

// ================= LEARN MORE BUTTON =================

const learnBtn = document.getElementById("learnBtn");

learnBtn.addEventListener("click", () => {

    const features = document.getElementById("features");

    window.scrollTo({
        top: features.offsetTop - 100,
        behavior: "instant"
    });

});

// ================= NAVIGATION =================

homeLink.addEventListener("click", () => {

    favoriteMode = false;

    applyFilters();

});

hotelsLink.addEventListener("click", () => {

    favoriteMode = false;

    applyFilters();

});

favoritesLink.addEventListener("click", (e) => {

    e.preventDefault();

    favoriteMode = true;

    applyFilters();

    document.getElementById("hotels").scrollIntoView({
        behavior: "smooth"
    });

});



// ================= NAVBAR SCROLL EFFECT =================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// ================= PREMIUM NAVBAR =================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("scrolled", window.scrollY > 40);

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("scrollProgress").style.width =
        progress + "%";

});


// ===== ACTIVE NAV =====

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        link.classList.add("active");

    });

});