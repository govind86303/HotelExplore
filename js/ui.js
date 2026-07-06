function showToast(message) {

    let toast = document.getElementById("toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}


function displayHotels(hotels) {
    const hotelContainer = document.getElementById("hotelContainer");
        if (hotels.length === 0) {

        hotelContainer.innerHTML = `

            <div class="no-results">

                <i class="fa-solid fa-magnifying-glass"></i>

                <h2>No Hotels Found</h2>

                <p>
                    Try changing your search or filters.
                </p>

            </div>

        `;

        return;

}

    let hotelHTML = "";

    hotels.forEach(hotel => {

        console.log(hotel);

        hotelHTML += `
            <div class="hotel-card">

                <div class="image-box">
                    <img src="${hotel.thumbnail}" alt="${hotel.name}" loading="lazy">

                    <span class="rating">
                        Rating: ${hotel.rating}
                    </span>
                </div>

                <div class="hotel-info">
                    <h3>${hotel.name}</h3>

                    <p class="location">
                        📍 ${hotel.location}
                    </p>

                    <h2>
                        ₹ ${Number(hotel.price).toLocaleString()}
                    </h2>

                    <div class="card-buttons">

                        <button
                            class="details-btn"
                            data-id="${hotel.id}">
                            View Details
                        </button>

                        <button
                            class="fav-btn"
                            data-id="${hotel.id}">
                            ${isFavorite(hotel.id) ? "❤️" : "🤍"}
                        </button>

                    </div>
                </div>

            </div>
        `;
    });

    hotelContainer.innerHTML = hotelHTML;

    // ================= FAVORITE =================

    document.querySelectorAll(".fav-btn").forEach(button => {
        button.addEventListener("click", () => {
            const hotelId = Number(button.dataset.id);

            const wasFavorite = isFavorite(hotelId);

            toggleFavorite(hotelId);

            showToast(
                wasFavorite
                    ? "💔 Removed from Favorites"
                    : "❤️ Added to Favorites"
            );

            applyFilters();
                    });
    });

    // ================= DETAILS =================

    document.querySelectorAll(".details-btn").forEach(button => {
        button.addEventListener("click", () => {
            const hotelId = Number(button.dataset.id);
            const hotel = allHotels.find(h => h.id === hotelId);

            currentImages = hotel.photos;
            currentIndex = 0;

            document.getElementById("hotelModal").style.display = "flex";

            document.getElementById("modalImage").src =
                currentImages[currentIndex];

            document.getElementById("imageCounter").textContent =
                `${currentIndex + 1} / ${currentImages.length}`;

            document.getElementById("modalName").textContent =
                hotel.name;

            document.getElementById("modalLocation").textContent =
                `📍 ${hotel.location}`;

            document.getElementById("modalRating").textContent =
                `⭐ ${hotel.rating}`;

            document.getElementById("modalPrice").textContent =
                `₹ ${Number(hotel.price).toLocaleString()}`;

            document.getElementById("modalDescription").textContent =
                hotel.description;
        });
    });
}

// ================= IMAGE SLIDER =================

let currentImages = [];
let currentIndex = 0;

// ================= CLOSE MODAL =================

document.querySelector(".close-btn").addEventListener("click", () => {
    document.getElementById("hotelModal").style.display = "none";
});


// ================= PREVIOUS IMAGE =================

document.getElementById("prevImage").addEventListener("click", () => {

    if (currentImages.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = currentImages.length - 1;

    }

    document.getElementById("modalImage").src =
        currentImages[currentIndex];

    document.getElementById("imageCounter").textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

});
// ================= NEXT IMAGE =================

document.getElementById("nextImage").addEventListener("click", () => {

    if (currentImages.length === 0) return;

    currentIndex++;

    if (currentIndex >= currentImages.length) {

        currentIndex = 0;

    }

    document.getElementById("modalImage").src =
        currentImages[currentIndex];

    document.getElementById("imageCounter").textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

});

window.addEventListener("click", (e) => {

    const modal = document.getElementById("hotelModal");

    if (e.target === modal) {

        modal.style.display = "none";

    }

});


document.addEventListener("keydown", (e) => {

    const modal = document.getElementById("hotelModal");

    if (modal.style.display !== "flex") return;

    if (e.key === "Escape") {

        modal.style.display = "none";

    }

});


document.addEventListener("keydown", (e) => {

    if (document.getElementById("hotelModal").style.display !== "flex") return;

    if (currentImages.length === 0) return;

    if (e.key === "ArrowRight") {

        document.getElementById("nextImage").click();

    }

    if (e.key === "ArrowLeft") {

        document.getElementById("prevImage").click();

    }

});