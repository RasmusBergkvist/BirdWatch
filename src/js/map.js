
/**
 * initMap
 * Skaparen Leaflet-karta centrerad över Sverige.
 * @returns {void}
 */
function initMap(){
    const mapEl = document.querySelector('#map');

    if (!mapEl) return; 
    let map = L.map('map').setView([62.0, 15.0], 5);
    
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        detectRetina: true,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);   
}

export {initMap};