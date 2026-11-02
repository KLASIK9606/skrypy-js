const kontener = document.getElementById('produkty-kontener');
const api = 'https://dummyjson.com/products?limit=8';

const odpowiedz = await fetch(api);

if (!odpowiedz.ok) {
  throw new Error('Błąd serwera');
}

const dane = await odpowiedz.json();
const lista_produktow = dane.products;

for (const produkt of lista_produktow) {
  const karta = document.createElement('div');
  karta.className = 'karta';
  
  karta.innerHTML = `
    <img>${produkt.thumbnail}</img>
    <h3>${produkt.title}</h3>
    <p>${produkt.description}</p>
    <p>${produkt.price}</p>
  `;
  
  kontener.appendChild(karta);
}