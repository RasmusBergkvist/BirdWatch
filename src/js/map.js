"use strict";

let map;
let marker;
const errorMessage = document.getElementById("error-message");

/**
 * initMap
 * Skaparen Leaflet-karta centrerad över Sverige.
 * @returns {void}
 */
function initMap() {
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
}

/**
 * Hämtar koordinater från Nominatim vid sökning.
 * 
 * @param {string} place - Innehåller stad eller ort som söks efter.
 * @returns {Promise <{lat: string, lon: string, name: string}> } - Returnerar ett objekt koordinater och namn från sökning.
 */
async function getCoordinates(place) {
    errorMessage.innerHTML ="";
  
    try {
        //Validerar input
        if(!place) {
            throw new Error("Du måste söka efter en stad eller ort.")
        }

        //Hämtar data från Nominatim
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}&countrycodes=se`);

        if (!response.ok) {
            throw new Error("Det gick inte inte hämta platsen. Försök igen senare!");
        }
        const data = await response.json();

        //Kontroll om sökningen gav träff.
        if(!data || data.length === 0) {
            throw new Error("Platsen hittades inte. Kontrollera stavningen eller sök på en närliggande annan ort.")
        }

        //Sparar träffen i location
        const location = data[0];

        //Hämtar lattitude, longtitude och namn från sökträffen
        const lat = parseFloat(location.lat);
        const lon = parseFloat(location.lon);
        const name = location.display_name;

        //Flytta kartan till nya koordinater
        map.setView([lat, lon], 13);

        return {lat, lon, name};

        //Fångar upp eventuella fel och skriver ut felmeddelande till användaren.
    } catch (error) {
        if(errorMessage) {
        errorMessage.innerHTML = error.message;
        }
        console.error("Felmeddelande: ", error);

    }
}



export { initMap, getCoordinates };

