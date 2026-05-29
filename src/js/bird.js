"use strict";

const errorBird = document.getElementById("error-bird");
const birdList = document.getElementById("birdlist");

const apiKey = import.meta.env.VITE_EBIRD_API_KEY;

/**
 * getBirds
 * Hämtar inrapporterade fåglar på sökt plats med E-Birds API. 
 * 
 * @param {number} lat- latitud till den sökta platsen.
 * @param {number} lon - latitud till den sökta platsen. 
 * @returns {Promise<Array>} Returnerar en array med fågelobservationer.
 */
async function getBirds(lat, lon) {

    //Hämtar 15 fågelobservationer från de 30 senaste dagarna inom en radie på 20 km från den sökta platsen.
    const url = `https://api.ebird.org/v2/data/obs/geo/recent?sppLocale=sv&lat=${lat}&lng=${lon}&dist=20&maxResults=15`;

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

        if (!response.ok) {
            throw new Error("Det gick inte att hämta fågeldata just nu");
        }

        const obsData = await response.json();
        console.log("Statuskod:", response.status)

        console.log("Data från api:", obsData);

        // Kontroll om sökningen gav träff.
        if (!obsData || obsData.length === 0) {
            throw new Error("Inga fåglar hittades på orten");
            return;
        }

        //Inväntar funktionen getBirdInfo
        await getBirdInfo(obsData);


        //Fångar upp eventuella fel och skriver ut felmeddelande till användaren.      
    } catch (error) {
        if (errorBird) {
            errorBird.innerHTML = `<span class="material-symbols-outlined">error</span>${error.message}`;
        }
        console.error("Felmeddelande: ", error);

    }


}


/**
 * getBirdInfo
 * 
 * Loopar igenom obsData och lägger till data från Wikipedia (sammanfattning,bild och länk).
 * @param {Array} obsData - Array med fågelobeservationer från E-birds API.
 */
async function getBirdInfo(obsData) {

    //Hämtar data för varje fågel asynkront från Wikipedia.
    const wikiInfo = obsData.map(async (bird) => {

        try {
            const response = await fetch(`https://sv.wikipedia.org/api/rest_v1/page/summary/${bird.comName}`);

            if (!response.ok) {
                throw new Error("Det gick inte att hämta information om fåglar just nu.");
            }

            const wikiData = await response.json();

            if (!wikiData) {
                throw new Error("Ingen information om fåglar hittades");
                return;
            }

            //Sparar wikidatan i bird-objeket med information, bild och länk till artikel
            bird.extract = wikiData.extract || "Information saknas."
            bird.thumbnail = wikiData.thumbnail.source || "";
            bird.url = wikiData.content_urls.desktop.page || "#" //Om länk saknas


        } catch (error) {
            if (errorBird) {
                errorBird.innerHTML = `<span class="material-symbols-outlined">error</span>${error.message}`;
            }

        }
    });

    //Inväntar samtliga svar från Wikipedia innan koden körs vidare.
    await Promise.all(wikiInfo);

    //Anropar funktionen renderBirds
    renderBirds(obsData);
}


/**
 * renderBirds
 * Loopar igenom obsData och skapar HTML-element som skrivs ut till DOM.
 * 
 * @param {Array} obsData - Array med fågelobservationer från eBird API och fågelinformation från WikiPedia.
 */
function renderBirds(obsData) {

    if (!birdList) return;

    //Rensar listan från tidigare sökning.
    birdList.innerHTML = "";

    // Loopar igenom observationer och skiver ut element till DOM.
    obsData.forEach((bird) => {
        //Skapar artikel med tillhörande klass
        const articleEl = document.createElement("article");
        articleEl.className = "article-bird";

        articleEl.innerHTML = `
        <div class="art-left">
        <img src="${bird.thumbnail}" alt="${bird.comName}" class="bird-img">
        <p><strong>Datum: </strong>${bird.obsDt}</p>
        <p><strong>Plats: </strong>${bird.locName}</p>
        </div>
         <div class="art-right">
         <h3 class="bird-name">${bird.comName}</h3>
        <p class="bird-latin"><i>${bird.sciName}</i></p>
        <p class="bird-text">${bird.extract}</p>
         <a href="${bird.url}" class="bird-link" target="_blank" rel="noreferrer noopener">Läs mer om ${bird.comName}</a>
        </div>

        `;

        birdList.appendChild(articleEl);


    });

}

export { getBirds };