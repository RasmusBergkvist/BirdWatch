import '../scss/style.scss';
import L from "leaflet";                 
import "leaflet/dist/leaflet.css";  
import { initMap, getCoordinates} from './map.js';


const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");

initMap();

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const place = searchInput.value;

    if(place) {
        await getCoordinates(place);
    }

});
