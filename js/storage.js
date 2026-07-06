function getFavorites() {

    return JSON.parse(localStorage.getItem("favorites")) || [];

}

function saveFavorites(favorites) {

    localStorage.setItem("favorites", JSON.stringify(favorites));

}

function toggleFavorite(hotelId) {

    let favorites = getFavorites();

    if (favorites.includes(hotelId)) {

        favorites = favorites.filter(id => id !== hotelId);

    } else {

        favorites.push(hotelId);

    }

    saveFavorites(favorites);

}

function isFavorite(hotelId) {

    return getFavorites().includes(hotelId);

}