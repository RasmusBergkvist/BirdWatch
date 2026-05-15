"use strict";

const errorBird = document.getElementById("error-bird");
const birdList = document.getElementById("birdlist");

const apiKey = "";


/**
 * getBirds
 * Hämtar inrapporterade fåglar på sökt plats med e-bird:s API. 
 * 
 * @param {number} latitud
 * @param {number} longitud 
 * @returns {Promise<Array>} Returnerar en array med fågelobservationer.
 */
async function getBirds(lat, lon) {
      //Hämtar 25 fågelobservationer från de 30 senaste dagarna inom en radie på 25 km från den sökta platsen.
    const url = `https://api.ebird.org/v2/data/obs/geo/recent?sppLocale=sv&lat=${lat}&lng=${lon}&dist=25&maxResults=25`;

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

           const obsData = await response.json();
           console.log("Statuskod:", response.status)

           console.log("Data från api:", obsData );

       // Kontroll om sökningen gav träff.
        if (!obsData || obsData.length === 0) {
            throw new Error("Inga fåglar hittades på orten");
            return;
        }

         //Anropar funktionen renderBirds
        renderBirds(obsData);

        return obsData;

     //Fångar upp eventuella fel och skriver ut felmeddelande till användaren.      
    } catch(error) {
          if (errorBird) {
            errorBird.innerHTML = error.message;
        }
        console.error("Felmeddelande: ", error);
        
    }
}


/**
 * renderBirds
 * Loopar igenom fågeldata och skapar HTML-element som skrivs ut till DOM.
 * 
 * @param {Array} - Array med fågelobservationer från eBird API.
 */
 function renderBirds(obsData) {
    if(!birdList) return;

    //Rensar listan från tidigare sökning.
    birdList.innerHTML = "";

    // Loopar igenom observationer och skiver ut element till DOM.
    obsData.forEach((bird) => {
        //Skapar artikel med tillhörande klass
        const articleEl = document.createElement("article");
        articleEl.className = "article-bird";

        articleEl.innerHTML = `
        <h3>${bird.comName}</h3>
        <p>${bird.sciName}</p>
        <p>Plats: ${bird.locName}</p>
        <p>Datum: ${bird.obsDt}</p>
        `

        birdList.appendChild(articleEl);

        
    });

} 

export {getBirds};