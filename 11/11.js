const api = 'https://danepubliczne.imgw.pl/api/data/meteo/';

import {Map as LeafletMap, TileLayer, Marker} from 'leaflet';

  const map = new LeafletMap('map').setView([54.21259350707578, 18.039232840350362],7);

  const tiles = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

const miejsca = {
    "WEJHEROWO": [54.598333, 18.270278],
    "HEL": [54.603611, 18.811944],
    "GDYNIA": [54.518889, 18.559444],
    "GDAŃSK-ŚWIBNO": [54.333611, 18.934444],
    "GDAŃSK-RĘBIECHOWO": [54.371111, 18.486667],
    "GDAŃSK-PORT PÓŁNOCNY": [54.399722, 18.697778],
    "KOŚCIERZYNA": [54.128611, 17.961944],
    "LĘBORK": [54.553056, 17.756944],
    "ŁEBA": [54.753611, 17.534722],
    "SŁUPSK": [54.463333, 17.035556],
    "USTKA": [54.588333, 16.854167],
    "CHOJNICE": [53.715278, 17.532500],
    "STAROGARD GDAŃSKI": [53.982222, 18.548889],
    "ELBLĄG-MILEJEWO": [54.223333, 19.543611],
    "CZARNA WODA": [53.840556, 18.092778],
    "DARŁOWO": [54.433333, 16.368333],
    "KWIDZYN": [53.734167, 18.871667],
    "SZEMUD": [54.493056, 18.213611],
    "KOSZALIN": [54.204444, 16.155278],
    "KOŁOBRZEG-DŹWIRZYNO": [54.158333, 15.388889],
};

const button = document.getElementById('fetchButton');
button.addEventListener('click', pobierzDanePogodowe);
async function pobierzDanePogodowe() {
    try {
        const response = await fetch('https://danepubliczne.imgw.pl/api/data/meteo/');
        const dane = await response.json();

        
        dane.forEach(stacja => {
            const nazwa = stacja.nazwa_stacji;
            if (!miejsca.hasOwnProperty(nazwa)) {
                return; // Pomijamy stacje, które nie znajdują się w obiekcie miejsca
            }
            const lat = stacja.lat;
            const lng = stacja.lon;
            const temperatura = stacja.temperatura_powietrza;
            const predkoscWiatru = stacja.wiatr_srednia_predkosc;

            new Marker([lat, lng])
                .addTo(map)
                .bindPopup(`<b>${nazwa}</b><br>Temperatura: ${temperatura}°C<br>Prędkość wiatru: ${predkoscWiatru} m/s`);
        });
    }
    catch (error) {
        console.error('Błąd podczas pobierania danych pogodowych:', error);
    }
    
}

   Object.entries(miejsca).forEach(([name, [lat, lng]]) => {
  new Marker([lat, lng])
    .addTo(map)
    .bindPopup(`<b>${name}</b>`);
});

const yourLocationButton = document.getElementById('yourLocation');
yourLocationButton.addEventListener('click', () => {
  if (!navigator.geolocation) {
    console.error('Geolokalizacja nie jest obsługiwana przez tę przeglądarkę.');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
       map.setView([lat, lng], 13);
      new Marker([lat, lng])
        .addTo(map)
        .bindPopup(`<b>Twoja lokalizacja</b>`).openPopup();
    },
    (error) => {
      console.error('Nie udało się pobrać lokalizacji:', error.message);
    }
  );
});
