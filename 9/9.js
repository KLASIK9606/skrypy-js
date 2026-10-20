

const nip = document.getElementById('nipInput');
nip.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    
    e.target.value = value;
});

const przycisk = document.getElementById('dodaj');
przycisk.addEventListener('click', function() {
    const poletekstowe = document.getElementById('nipInput').value;
    const miejscenawynik = document.getElementById('bledy');

    miejscenawynik.textContent = '';

    let czypoletekstowejestdobre = poletekstowe.toString().length;
    let d1 = Number(poletekstowe[0]);
    let d2 = Number(poletekstowe[1]);
    let d3 = Number(poletekstowe[2]);
    let d4 = Number(poletekstowe[3]);
    let d5 = Number(poletekstowe[4]);
    let d6 = Number(poletekstowe[5]);
    let d7 = Number(poletekstowe[6]);
    let d8 = Number(poletekstowe[7]);
    let d9 = Number(poletekstowe[8]);
    let d10 = Number(poletekstowe[9]);
    let suma = (d1 * 6) + (d2 * 5) + (d3 * 7) + (d4 * 2) +
        (d5 * 3) + (d6 * 4) + (d7 * 5) + (d8 * 6) + (d9 * 7);
    let cyfrakontrolna = suma % 11;

    if (czypoletekstowejestdobre !== 10 || cyfrakontrolna === 10 || cyfrakontrolna !== d10) {
        miejscenawynik.textContent = 'Niepoprawny numer NIP!';
        return;
    }

    const nip = poletekstowe;
    let data = new Date;
    let rok = data.getFullYear();
    let miesiac = data.getMonth() + 1;
    if (miesiac < 10){
         miesiac = `0${miesiac}`
    }
    let dzien = data.getDate();
    if (dzien < 10){
        dzien = `0${dzien}`
    }
    const base_url = `https://wl-api.mf.gov.pl/api/search/nip/${nip}?date=${rok}-${miesiac}-${dzien}`;
    const result = document.getElementById('result');
    const xhr = new XMLHttpRequest();

     xhr.addEventListener("load", e => {
        if (xhr.status === 200) {
            const json = JSON.parse(xhr.response);
            const subject = json.result.subject;

            document.getElementById('name').textContent = subject.name;
            document.getElementById('nip').textContent = subject.nip;
            document.getElementById('statusVat').textContent = subject.statusVat;
            document.getElementById('residenceAddress').textContent = subject.residenceAddress;
            document.getElementById('registrationLegalDate').textContent = subject.registrationLegalDate;
        } else {
            document.getElementById('bledy').textContent =
                `Błąd API: ${xhr.status} ${xhr.statusText}`;
        }
     });

    xhr.open("GET",base_url, true);
    xhr.send();


});
