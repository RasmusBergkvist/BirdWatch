"use strict";

const errorBird = document.getElementById("error-bird");
const birdList = document.getElementById("birdlist");

const apiKey = "";


/**
 * getBirds
 * 
 * Hämtar inrapporterade fåglar på sökt plats med e-bird:s API. 
 * @param {number} latitud
 * @param {number} longitud 
 */
async function getBirds(lat, lon) {
    const url = `https://api.ebird.org/v2/data/obs/geo/recent?lat=${lat}&lng=${lon}&dist=25&maxResults=25&locale=sv`;

    try {
        //Skickar ett GET-anrop för att inhämta data.
const response = await fetch(url,
            {
                method: "GET",

                ///Headers innehåller api-nyckel samt JSON-data ska skickas vid svar.
                headers: {
                    "X-eBirdApiToken": apiKey,
                    "Accept": "application/json"
                },

    });
 
        if(!response.ok) {
            throw new Error("Det gick inte att hämta fågeldata just nu");
        }

           const data = await response.json();
           console.log("Statuskod:", response.status)

           console.log("Data från api:", data );

       // Kontroll om sökningen gav träff.
        if (!data || data.length === 0) {
            throw new Error("Inga fåglar hittades på orten");
            return;
        }

     //Fångar upp eventuella fel och skriver ut felmeddelande till användaren.      
    } catch(error) {
          if (errorBird) {
            errorBird.innerHTML = error.message;
        }
        console.error("Felmeddelande: ", error);
        
    }
}



export {getBirds};