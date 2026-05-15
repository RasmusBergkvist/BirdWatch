import '../scss/style.scss';
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { initMap, getCoordinates, getViewPoints } from './map.js';
import { getBirds } from './bird.js';


const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");

initMap();

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const place = searchInput.value;
    const coordinates = await getCoordinates(place);

    if(coordinates) {
        await getBirds(coordinates.lat, coordinates.lon);
    }


});
