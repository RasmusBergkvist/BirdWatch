import '../scss/style.scss';
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { initMap, getCoordinates, getViewPoints } from './map.js';
import { getBirds } from './bird.js';
import { theme } from './theme.js';
import { scrollToTop } from './scroll.js';


const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");
const loader = document.getElementById("loader");
const placeHeading = document.getElementById("place-heading");
const birdList = document.getElementById("birdlist");

theme();
initMap();
scrollToTop();

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const place = searchInput.value;

    //Rensar listan från tidigare sökning.
    birdList.innerHTML = "";
    placeHeading.innerHTML = "";

    //Visar ladddningsanimation
    if (loader) { loader.classList.remove("hidden"); }

    try {
        const coordinates = await getCoordinates(place);

        if (!coordinates) { return };

        //Inväntar svar från getBirds och getViewPoints.
        await Promise.all([
            getBirds(coordinates.lat, coordinates.lon),
            getViewPoints(coordinates.lat, coordinates.lon)
        ]);

        if (placeHeading) {
            const location = coordinates.name || place;
            placeHeading.innerHTML = `
            <h2>Fåglar nära ${location}</h2>
            <p class="place-text">Skådats inom 20 km.</p>              
            `;
        }

    } catch (error) {
        console.error("Felmeddelande: ", error);

    } finally {
        //Döljer laddningsanimation
        if (loader) { loader.classList.add("hidden"); }

    }

});
