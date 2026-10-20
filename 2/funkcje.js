    const tekst = document.querySelector("#tekst");
    const znaki = document.querySelector("#znaki");
    const tekstZWielkichLiter = document.querySelector("#tekst_z_wielkich_liter");
    const ilosc_Cyfr = document.querySelector("#ilosc_cyfr");
    const ilosc_Slow = document.querySelector("#ilosc_slow");
    const ilosc_Samoglosek = document.querySelector("#ilosc_samoglosek");
    const czyTo_Slowo = document.querySelector("#czy_to_slowo");
    const iloscZnakowBezSpacji = document.querySelector("#znaki_bez_spacji");
    const najdluzsze_Slowo = document.querySelector("#najdluzsze_slowo");
    const palindromem = document.querySelector("#palindromem");

    tekst.addEventListener('input', sprawdzTekst);
    
    function sprawdzTekst() {
        znaki.textContent = policzZnaki(tekst.value);
        tekstZWielkichLiter.textContent = tekstNaWielkieLitery(tekst.value);
        ilosc_Cyfr.textContent = iloscCyfr(tekst.value);
        ilosc_Samoglosek.textContent = iloscSamoglosek(tekst.value);
        ilosc_Slow.textContent = iloscSlow(tekst.value);
        najdluzsze_Slowo.textContent = najdluzszeSlowo(tekst.value);
        czyTo_Slowo.textContent = (czyToSlowo(tekst.value) ? "Tak" : "Nie");
        iloscZnakowBezSpacji.textContent = policzZnakiBezSpacji(tekst.value);
        palindromem.textContent = (czyPalindrom(tekst.value) ? "Tak" : "Nie");
    }


    function tekstNaWielkieLitery(tekst) {
        return tekst.toUpperCase();
    }


    function policzZnaki(tekst) {
        return tekst.length;
    }



    function policzZnakiBezSpacji(tekst) {
        return tekst.replace(/\s/g, "").length;
    }

    function iloscCyfr(tekst) {
        const cyfry = tekst.match(/\d/g);
        return cyfry ? cyfry.length : 0;
    }

    function iloscSamoglosek(tekst) {
        const samogloski = tekst.match(/[aeiouyąęó]/gi);
        return samogloski ? samogloski.length : 0;
    }

    function iloscSlow(tekst) {
        const slowa = tekst.trim().split(/\s+/);
        return slowa.filter(slowo => slowo.length > 0).length;
    }

    function najdluzszeSlowo(tekst) {
        const slowa = tekst.trim().split(/\s+/);
        return slowa.reduce((najdluzsze, slowo) => slowo.length > najdluzsze.length ? slowo : najdluzsze, "");
    }

    function czyToSlowo(tekst) {
        const wzorzec = /^[a-zA-Z]+$/;
        return wzorzec.test(tekst);
    }

    function czyPalindrom(tekst) {
  
    const czystyTekst = tekst.toLowerCase();
    const odwracony = Array.from(czystyTekst)
        .reverse()
        .join("");
    const porownanie = czystyTekst === odwracony;
   
    
  
    return odwracony;
}