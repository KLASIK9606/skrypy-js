//pobrnaie danych
const imie = document.querySelector("#imie");
const blad_imie = document.querySelector("#blad_imie");
const nazwisko = document.querySelector("#nazwisko");
const blad_nazwisko = document.querySelector("#blad_nazwisko");
const email = document.querySelector("#email");
const blad_email = document.querySelector("#blad_email");
const wiek = document.querySelector("#wiek");
const blad_wiek = document.querySelector("#blad_wiek");
const haslo = document.querySelector("#haslo");
const blad_haslo = document.querySelector("#blad_haslo");
const powtorz_haslo = document.querySelector("#powtorz_haslo");
const blad_powtorz_haslo = document.querySelector("#blad_powtorz_haslo");
const przycisk = document.querySelector("#przycisk");
const wynik = document.querySelector("#wynik");

const pola = [imie, nazwisko, email, wiek, haslo, powtorz_haslo];

pola.forEach(pole => {
    pole.addEventListener('input', glownaFunkcjaSprawdzajaca);
});

// 2. Główna funkcja sterująca formularzem
function glownaFunkcjaSprawdzajaca() {
   
    let iloscBledow = 0;

    if (sprawdzPuste(imie.value)) {
        iloscBledow++;
    }
    
 
    if (sprawdzPuste(nazwisko.value)) {
        iloscBledow++;
    }

    // Miejsce na Twoje kolejne weryfikacje:
    // if (sprawdzEmail(email.value)) { iloscBledow++; }
    if (sprawdzEmail(email.value)) {
        iloscBledow++;
    }
    // if (sprawdzWiek(wiek.value)) { iloscBledow++; }
    if (sprawdzWiek(wiek.value)) {
        iloscBledow++;
    }
    // if (sprawdzHasla(haslo.value, powtorz_haslo.value)) { iloscBledow++; }
    if (sprawdzHasla(haslo.value,)) {
        iloscBledow++;
    }
    if (sprawdzPowtorzHaslo(powtorz_haslo.value)) {
        iloscBledow++;
    }
    // Krok 3: Wyświetlanie błędów na żywo w interfejsie
    wynik.textContent = "Liczba błędów: " + iloscBledow;

    // Krok 4: Zarządzanie przyciskiem wysyłania
    if (iloscBledow === 0) {
        przycisk.disabled = false; // Odblokuj, gdy brak błędów
    } else {
        przycisk.disabled = true;  // Zablokuj w każdym innym wypadku
    }

    blad_imie.textContent = sprawdzPuste(imie.value);
    blad_nazwisko.textContent = sprawdzPuste(nazwisko.value);
    blad_email.textContent = sprawdzEmail(email.value);
    blad_wiek.textContent = sprawdzWiek(wiek.value);
    blad_haslo.textContent = sprawdzHasla(haslo.value);
    blad_powtorz_haslo.textContent = sprawdzPowtorzHaslo(haslo.value, powtorz_haslo.value);
}
function sprawdzPowtorzHaslo(pierwszeHaslo, drugieHaslo) {
    if (pierwszeHaslo !== drugieHaslo) {
        return "hasła nie są identyczne";
    } else {
        return ""; 
    }
}
function sprawdzHasla(haslo) {
    
    // 2. Sprawdzenie, czy hasło ma co najmniej 8 znaków
    if (haslo.length < 8) {
        return "hasło musi mieć co najmniej 8 znaków";
    }

    // 3. Sprawdzenie, czy hasło zawiera co najmniej jedną wielką literę
    const wielkaLitera = /[A-Z]/;
    if (wielkaLitera.test(haslo) === false) {
        return "hasło musi zawierać co najmniej jedną wielką literę";
    }

    // 4. Sprawdzenie, czy hasło zawiera co najmniej jedną cyfrę
    const cyfra = /[0-9]/;
    if (cyfra.test(haslo) === false) {
        return "hasło musi zawierać co najmniej jedną cyfrę";
    }

    // Jeśli program doszedł aż tutaj, znaczy to, że żaden błąd nie wystąpił
    return ""; 
}

function sprawdzPuste(wartoscPola) {
    if (wartoscPola.length === 0) {
        return "to pole jest wymagane"; // Jest błąd - pole puste
    } else {
        return ""; // Brak błędu
    }
}

// Przykład 2: Miejsce na weryfikację e-mail (musisz uzupełnić)
function sprawdzEmail(wartoscEmail) {
    const wzorzec = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Metoda test() sprawdza czy wpisany tekst pasuje do wzorca
    if (wzorzec.test(wartoscEmail) === false) {
        return "nieprawidłowy format e-mail"; // Zgłaszamy błąd do głównego licznika, bo format jest zły
    } else {
        return ""; // Brak błędu, wszystko gra
    }
}

// Przykład 3: Miejsce na weryfikację wieku (musisz uzupełnić)
function sprawdzWiek(wartoscWiek) {
   if (wartoscWiek < 18 ) {
        return "wiek musi być większy niż 18"; // Zgłaszamy błąd do głównego licznika, bo wiek jest zbyt mały
    } else {
        return ""; // Brak błędu, wszystko gra
    }
}