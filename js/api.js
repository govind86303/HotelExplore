const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

async function getHotels() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch hotels");
        }

        const data = await response.json();

        return data.data;

    } catch (error) {

        console.log(error);

        return [];
    }

}