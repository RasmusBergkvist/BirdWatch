"use strict";
import L from "leaflet";

let map;
let marker;
let viewPoints;
const errorMap = document.getElementById("error-map");

/**
 * initMap
 * Skaparen Leaflet-karta centrerad över Sverige.
 * @returns {void}
 */
function initMap() {
    //Markörer till kartan
    L.Icon.Default.imagePath = "/markers/";


    //Hämtar div-elment
    const mapEl = document.querySelector("#map");

    //Om inte div-element finnas, avbryt.
    if (!mapEl) return;

    //Kartan visar Sverige från start. 
    map = L.map("map").setView([62.0, 15.0], 5);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        detectRetina: true,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    //Skapar markörer som visas på kartan vid lyckat sökresultat.
    viewPoints = L.layerGroup().addTo(map);
}

/**
 * Hämtar koordinater från Nominatim vid sökning.
 * 
 * @param {string} place - Innehåller stad eller ort som söks efter.
 * @returns {Promise<{lat: number, lon: number, name: string}> } - Returnerar ett objekt koordinater och namn från sökning.
 */
async function getCoordinates(place) {
    errorMap.innerHTML = "";

    try {
        //Validerar input
        if (!place) {
            throw new Error("Du måste söka efter en plats.")
        }

        //Hämtar data från Nominatim
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}&countrycodes=se`);

        if (!response.ok) {
            throw new Error("Det gick inte inte hämta platsen. Försök igen senare!");
        
        }
        const data = await response.json();

        //Kontroll om sökningen gav träff.
        if (!data || data.length === 0) {
            throw new Error("Platsen hittades inte i Sverige. Kontrollera stavningen eller sök på en närliggande annan ort.")
           
        }

        //Sparar träffen i location
        const location = data[0];


        //Hämtar lattitude, longtitude och namn från sökträffen
        const lat = parseFloat(location.lat);
        const lon = parseFloat(location.lon);
        const name = location.name;

        //Flytta kartan till nya koordinater
        map.setView([lat, lon], 12);

        return { lat, lon, name };

        //Fångar upp eventuella fel och skriver ut felmeddelande till användaren.
    } catch (error) {
        if (errorMap) {
            errorMap.innerHTML = `<span class="material-symbols-outlined">error</span>${error.message}`;
        }
        console.error("Felmeddelande: ", error);

        return;
    }
}


/**
 * Hämtar fågeltorn, naturreservat, utsiktstorn) från Overpass API inom en radie av 10 km och sätter ut markörer på kartan.
 * 
 * @param {number} lat - Latitud för sökningen
 * @param {number} lon - Longitud för sökkningen
 * @returns {void}
 */
async function getViewPoints(lat, lon) {

    //Hämtar fågelställen 5 km omrking koordinaterna.
    try {
        //Rensar tidigare markörer
        viewPoints.clearLayers();


        const query = `[out:json][timeout:5];(
  nwr["leisure"="nature_reserve"](around:5000,${lat},${lon});
  nwr["leisure"="bird_hide"](around:5000,${lat},${lon});
  nwr["man_made"="observation_tower"](around:5000,${lat},${lon});
              );
            out center;`;

        const response = await fetch(`https://overpass-api.de/api/interpreter?data=${query}`);

        if (!response.ok) {
            throw new Error("Kunde inte hämta data om fågelställe just nu. Försök igen senare.")
        }
        const data = await response.json();

        //Kontroll om sökningen gav träff.
        if (!data.elements || data.elements.length === 0) {
            throw new Error("Inga fågelställen hittades. Prova att söka på en annan svensk ort.");
            return;
        }

        //Hämtar datan som ligger i arrayen i elements. 
        data.elements.forEach(element => {
            //Koordinater för kartpunkt vid träff. Om punkt saknas centreras punkten till områdets mittpunkt.
            const pointLat = element.lat || element.center.lat;
            const pointLon = element.lon || element.center.lon;
            const pointName = element.tags.name || element.tags.description || "Fågelskådningsplats"; // Prioritera name först med fallback till Utkiksplats.


            //Skapar markörer vid platser enligt queryn.
            if (pointLat && pointLon) {
                L.marker([pointLat, pointLon])
                    .addTo(viewPoints)
                    .bindPopup(`<strong>${pointName}</strong>`)

            }

        });



    } catch (error) {
        if (errorMap) {
            errorMap.innerHTML = `<span class="material-symbols-outlined">error</span>${error.message}`;
        }
        console.error("Felmeddelande: ", error);

        return;
    }
}

export { initMap, getCoordinates, getViewPoints };

