"use strict";

const errorBird = document.getElementById("error-bird");

const apiKey = "";


/**
 * getBirds
 * 
 * Hämtar inrapporterade fåglar på sökt plats med SLU:s API. 
 * @param {number} longitud 
 * @param {number} latitud
 */
async function getBirds(lon, lat) {

    try {
        //Skickar ett POST-anrop med sökparametrar i request body.
const response = await fetch(
            "https://api.artdatabanken.se/species-observation-system/v1/Observations/Search",
            {
                method: "POST",

                ///Headers innehåller api-nyckel, samt att JSON-data ska användas vid förfrågan och svar.
                headers: {
                    "Ocp-Apim-Subscription-Key": apiKey,
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                //Sökparametrar skickas med JSON-data med latitud, longitud, 5 km radie, taxonId för fåglar (taxonIds: [4000104]).
                body: JSON.stringify({
                    latitude: lat,
                    longitude: lon,
                    radius: 5000,
                    taxonIds: [4000104]
                }),
            }
        );
 
        if(!response.ok) {
            throw new Error("Det gick inte att hämta fågeldata just nu");
        }

           const data = await response.json();

           console.log("Data från api:", data );
           console.log("Antal:", data.records.length);

        Kontroll om sökningen gav träff.
        if (!data.records || data.records === 0) {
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