const liczba_studentow = document.querySelector("#liczba_studentow");
const minimalna_liczba_punktow = document.querySelector("#minimalna_liczba_punktow");
const maksymalna_liczba_punktow = document.querySelector("#maksymalna_liczba_punktow");
const wynik = document.querySelector("#wynik");
const przycisk = document.querySelector("#przycisk");
const wynik2 = document.querySelector("#wynik2");

class student {
    constructor(id, punkty) {
        this.id = id;
        this.punkty = punkty;
    }

    ocena(maksymalnePunkty) {
        const procent = (this.punkty / maksymalnePunkty) * 100;

        if (procent >= 90) {
            return "5";
        } else if (procent >= 80) {
            return "4,5";
        } else if (procent >= 70) {
            return "4";
        } else if (procent >= 60) {
            return "3,5";
        } else if (procent >= 50) {
            return "3";
        } else {
            return "2";
        }
    }
}


if (przycisk) {
    przycisk.addEventListener("click", function (e) {
    e.preventDefault();
        const liczbaStudentow = parseInt(liczba_studentow.value);
        const minimalnaLiczbaPunktow = parseInt(minimalna_liczba_punktow.value);
        const maksymalnaLiczbaPunktow = parseInt(maksymalna_liczba_punktow.value);

        const studenci = [];
        for (let i = 0; i < liczbaStudentow; i++) {
            const studentObj = new student(i + 1, Math.floor(Math.random() * (maksymalnaLiczbaPunktow - minimalnaLiczbaPunktow + 1)) + minimalnaLiczbaPunktow);
            studenci.push(studentObj);
        }
        wynik.innerHTML = "<h3>Wyniki:</h3>";
        studenci.forEach(student => {
            wynik.innerHTML += `<p>Student ${student.id}: Punkty: ${student.punkty}, Ocena: ${student.ocena(maksymalnaLiczbaPunktow)}</p>`;
        });
        
    });
}
