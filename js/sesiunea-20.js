// Campus Hub · sesiunea 20 · clase, Date și string-uri
// Scrii sub fiecare bloc. Salvezi și rulezi fișierul cu Code Runner (Ctrl+Alt+N).
// Rezultatul apare în panoul Output din VS Code.
//
// Atenție: un nume (de variabilă, de clasă) se declară o singură dată într-un fișier.
// Clasa Eveniment o scrii la Exercițiul 1 și o completezi pe loc, la 3, 4, 6 și 7: nu o scrii din nou.
// Obiectele au nume proprii numerotate (workshop3, meetup4 ...), deci nu comentezi nimic după ce termini.
// Output arată o linie de titlu pentru fiecare exercițiu.

/* ===== Exercițiul 1 · GHIDAT · 5 min · Prima clasă: Eveniment =====
   CE FACI: Campus Hub are multe evenimente cu aceleași câmpuri. Scrii planul o singură
     dată, ca o clasă, și faci din el primul eveniment.
   PAȘI:
   1. Scrie class Eveniment { }, cu literă mare la început.
   2. În ea, scrie constructor(nume, locuri, pret) { }.
   3. În constructor, pune în obiect fiecare valoare primită: this.nume = nume; și la fel
      pentru locuri și pret.
   4. Sub clasă, fă evenimentul hack cu new: new Eveniment("Hackathon", 20, 90).
   5. Cu console.log, scrie pe rând "Eveniment: " + hack.nume, apoi locurile și prețul.
   OUTPUT AȘTEPTAT:
     Eveniment: Hackathon
     Locuri: 20
     Preț: 90
   INDICIU: class Eveniment { ... } → planul, cu literă mare · constructor(nume, locuri,
     pret) { ... } → se rulează la new · this.nume = nume; → pune valoarea primită în obiect
     · const hack = new Eveniment("Hackathon", 20, 90); → obiectul · hack.nume → citești o
     dată din obiect.
   GREȘEALĂ FRECVENTĂ: Uiți new înaintea lui Eveniment: JavaScript dă eroarea „Class
     constructor Eveniment cannot be invoked without 'new'”. */

console.log("--- Exercițiul 1 ---");

const meetup = {
  nume: "Meetup",
  afiseaza: function () {
    console.log(this.nume);
  },
};

const hack = {
  nume: "Hackoton",
  afiseaza: function () {
    console.log(this.nume);
  },
};

// meetup.saluta();

class Eveniment {
  constructor(nume, locuri, pret) {
    this.nume = nume;
    this.locuri = locuri;
    this.pret = pret;
  }

  // Ex: 3
  afiseaza() {
    console.log(this, this.nume);
  }

  // Ex: 4
  rezerva() {
    this.locuri = this.locuri - 1;
  }

  // Ex: 5
  incearcaRezervare() {
    if (this.locuri > 0) {
      this.locuri = this.locuri - 1;
      console.log("Rezervat: " + this.nume);
    } else {
      console.log("Plin: " + this.nume);
    }
  }

  // Ex: 6
  total(cantitate) {
    return cantitate * this.pret;
  }
}

const meetup2 = new Eveniment("Meetup", 90, 100);
const meetup3 = new Eveniment("Meetup", 90, 100);

console.log(meetup2.nume, "clasa");
console.log(meetup, "obiect simplu");

/* ===== Exercițiul 2 · SINGUR · 3 min · Clasa Resursa =====
   CE FACI: Campus Hub are și resurse (articole, pdf-uri). Scrie singur o clasă pentru ele.
   PAȘI:
   1. Scrie clasa Resursa, cu constructor(titlu, tip) și cele două this.
   2. Fă ghid2 cu new Resursa("Ghid CSS", "articol") și cheatSheet2 cu new Resursa("Cheat
      sheet Git", "pdf").
   3. Afișează pentru fiecare titlul și tipul, pe o linie: "Ghid CSS: articol".
   OUTPUT AȘTEPTAT:
     Ghid CSS: articol
     Cheat sheet Git: pdf
   INDICIU: class Resursa { constructor(titlu, tip) { ... } } → planul · this.titlu = titlu;
     și this.tip = tip; → datele resursei · const ghid2 = new Resursa("Ghid CSS",
     "articol"); → primul obiect · console.log(ghid2.titlu + ": " + ghid2.tip);
   GREȘEALĂ FRECVENTĂ: Scrii tip în loc de this.tip în constructor: valoarea rămâne doar în
     constructor, iar ghid2.tip arată undefined. */

console.log("--- Exercițiul 2 ---");

/* ===== Exercițiul 3 · GHIDAT · 5 min · Prima funcție din clasă: afiseaza() =====
   CE FACI: Un obiect știe și să facă lucruri. Îl înveți să se afișeze singur, cu o funcție.
   PAȘI:
   1. În clasa Eveniment, sub constructor, scrie afiseaza() { }, fără cuvântul function.
   2. În funcție, cu console.log, scrie this.nume + ": " + this.locuri + " locuri".
   3. Sub clasă, fă workshop3 cu new Eveniment("Workshop CSS", 30, 40).
   4. Cheamă workshop3.afiseaza(); și rulează.
   OUTPUT AȘTEPTAT:
     Workshop CSS: 30 locuri
   INDICIU: afiseaza() { ... } → în interiorul clasei, fără cuvântul function · this.nume și
     this.locuri → datele obiectului pe care îl chemi · const workshop3 = new
     Eveniment("Workshop CSS", 30, 40); → obiectul · workshop3.afiseaza(); → apelul, cu
     punct și paranteze.
   GREȘEALĂ FRECVENTĂ: Scrii console.log(nume + ...) fără this: în funcție, nume nu există;
     datele obiectului se citesc cu this.nume. */

console.log("--- Exercițiul 3 ---");

const workshop3 = new Eveniment("Workshop CSS", 30, 40);

workshop3.afiseaza();

/* ===== Exercițiul 4 · SINGUR · 1 min · Funcția rezerva() =====
   CE FACI: Adaugă a doua funcție în clasă, cea care scade un loc.
   PAȘI:
   1. În clasa Eveniment, lângă afiseaza(), scrie funcția rezerva(), care scade un loc din
      this.locuri.
   2. Fă meetup4 cu new Eveniment("Meetup", 35, 0).
   3. Cheamă meetup4.rezerva(); de două ori, apoi meetup4.afiseaza();
   OUTPUT AȘTEPTAT:
     Meetup: 33 locuri
   INDICIU: rezerva() { ... } → o funcție nouă, lângă afiseaza() · this.locuri = this.locuri
     - 1; → scazi un loc din obiect · meetup4.rezerva(); de două ori → două rezervări ·
     meetup4.afiseaza(); la final.
   GREȘEALĂ FRECVENTĂ: Scrii locuri = locuri - 1 fără this: JavaScript caută o variabilă
     locuri în afara clasei și dă eroare. */

console.log("--- Exercițiul 4 ---");
workshop3.rezerva();
workshop3.rezerva();
console.log(workshop3);

/* ===== Exercițiul 5 · SINGUR · 3 min · Funcția incearcaRezervare() =====
   CE FACI: O funcție poate și decide: rezervă doar dacă mai sunt locuri.
   PAȘI:
   1. În clasa Eveniment scrie incearcaRezervare(): dacă this.locuri > 0, scade un loc și
      scrie "Rezervat: " + this.nume.
   2. Altfel (else), scrie "Plin: " + this.nume.
   3. Fă gala5 cu new Eveniment("Gala", 1, 120) și cheamă gala5.incearcaRezervare(); de două
      ori.
   OUTPUT AȘTEPTAT:
     Rezervat: Gala
     Plin: Gala
   INDICIU: if (this.locuri > 0) { ... } → mai sunt locuri · în if: this.locuri =
     this.locuri - 1; și console.log("Rezervat: " + this.nume); · else { ... } →
     console.log("Plin: " + this.nume); · gala5.incearcaRezervare(); de două ori.
   GREȘEALĂ FRECVENTĂ: Scrii locuri > 0 în loc de this.locuri > 0: locuri nu există în
     funcție, iar datele obiectului se citesc mereu cu this. */

console.log("--- Exercițiul 5 ---");

/* ===== Exercițiul 6 · GHIDAT · 5 min · Funcție cu parametru și return: total() =====
   CE FACI: O funcție din clasă poate primi o valoare și poate întoarce un rezultat, ca
     funcțiile din sesiunea 14.
   PAȘI:
   1. În clasa Eveniment scrie total(cantitate), cu un parametru.
   2. În ea, cu return, întoarce this.pret * cantitate.
   3. Sub clasă, fă concert6 cu new Eveniment("Concert", 100, 50).
   4. Scrie console.log("Total 3 bilete: " + concert6.total(3));
   OUTPUT AȘTEPTAT:
     Total 3 bilete: 150
   INDICIU: total(cantitate) { ... } → un parametru, ca la funcții · return this.pret *
     cantitate; → ce iese din funcție · concert6.total(3) → apelul, cu valoarea între
     paranteze · pune apelul în interiorul lui console.log, ca să vezi rezultatul.
   GREȘEALĂ FRECVENTĂ: Uiți return: funcția calculează, dar nu trimite rezultatul, iar
     Output arată Total 3 bilete: undefined. */

console.log("--- Exercițiul 6 ---");
console.log(workshop3.total(3));

/* ===== Exercițiul 7 · GHIDAT · 4 min · Data Hackathonului, cu new Date() =====
   CE FACI: Campus Hub arată când începe Hackathonul. Faci un obiect Date și îi citești
     bucățile.
   PAȘI:
   1. Fă hack7 cu new Date(2026, 11, 5, 10, 0): 5 decembrie 2026, ora 10 (luna începe de la
      0).
   2. Scrie anul: "Anul: " + hack7.getFullYear().
   3. Scrie luna: "Luna: " + (hack7.getMonth() + 1), pentru că luna începe de la 0.
   4. Scrie în același fel ziua, cu getDate(), și ora, cu getHours().
   5. Scrie data întreagă: "Data: " + hack7.toLocaleDateString("ro-RO").
   OUTPUT AȘTEPTAT:
     Anul: 2026
     Luna: 12
     Ziua: 5
     Ora: 10
     Data: 05.12.2026
   EXPLICAȚIE:
   - new Date(2026, 11, 5, 10, 0) are cinci bucăți: anul, luna (de la 0, deci 11 =
     decembrie), ziua, ora și minutul.
   - ro-RO înseamnă limba (ro = română) și țara (RO = România): data iese scrisă ca la noi,
     zi.lună.an.
   INDICIU: new Date(2026, 11, 5, 10, 0) → an, lună (de la 0, deci 11 = decembrie), zi, oră,
     minut · hack7.getFullYear() → anul · hack7.getMonth() + 1 → luna, corectată cu 1 ·
     hack7.getDate() → ziua din lună · hack7.getHours() → ora ·
     hack7.toLocaleDateString("ro-RO") → data scrisă ca la noi · pune luna + 1 între
     paranteze, ca să se adune înainte de lipirea textului.
   GREȘEALĂ FRECVENTĂ: Scrii hack7.getMonth() fără + 1: decembrie apare ca 11, pentru că
     luna începe de la 0. */

console.log("--- Exercițiul 7 ---");
const hack7 = new Date();

console.log("Anul: " + hack7.getFullYear());
console.log("Luna: " + (hack7.getMonth() + 1));
console.log(hack7.getDate(), hack7.getHours());
console.log(hack7.toLocaleDateString("en-US"));
console.log(hack7);

/* ===== Exercițiul 8 · SINGUR · 1 min · Ora de start de la server =====
   CE FACI: Serverul Campus Hub trimite startul Workshop-ului ca număr de secunde. Îl faci
     oră.
   PAȘI:
   1. Folosește startSec8, numărul de secunde de la server, scris deja sub bloc.
   2. Fă start8 cu new Date(...), cu startSec8 înmulțit cu 1000 înăuntru.
   3. Scrie "Start: " și ora, cu start8.toLocaleTimeString("ro-RO").
   DATE DE PORNIRE: le găsești deja scrise sub acest bloc.
   OUTPUT AȘTEPTAT:
     Start: 10:00:00
   EXPLICAȚIE:
   - 1796457600 e un timestamp: secundele trecute de la 1 ianuarie 1970, ziua în care
     calculatoarele au pornit „cronometrul”. Așa trimit serverele un moment.
   - Ora o vezi în fusul tău orar; în România e 10:00:00.
   INDICIU: new Date(startSec8 * 1000) → secundele devin milisecunde ·
     start8.toLocaleTimeString("ro-RO") → ora scrisă ca la noi · lipești textul "Start: " în
     fața ei cu +.
   GREȘEALĂ FRECVENTĂ: Uiți * 1000: JavaScript citește numărul ca milisecunde, iar ora iese
     greșită, din ianuarie 1970. */

console.log("--- Exercițiul 8 ---");
const startSec8 = 1796457600;

const start8 = new Date(startSec8 * 1000);
console.log("Start: " + start8.toLocaleDateString("ro-RO"));

/* ===== Exercițiul 9 · SINGUR · 1 min · Rezervări până cu 2 zile înainte =====
   CE FACI: Rezervările pentru Hackathon se închid cu două zile înainte de eveniment.
     Calculezi data închiderii.
   PAȘI:
   1. Fă inchidere9 cu new Date(2026, 11, 5): 5 decembrie 2026.
   2. Mergi două zile înapoi: inchidere9.setDate(inchidere9.getDate() - 2);
   3. Scrie "Rezervări până pe: " și data, cu inchidere9.toLocaleDateString("ro-RO").
   OUTPUT AȘTEPTAT:
     Rezervări până pe: 03.12.2026
   EXPLICAȚIE:
   - setDate(getDate() - 2) citește ziua, scade 2 și o pune la loc. Minus merge înapoi, plus
     merge înainte; dacă treci de începutul sau sfârșitul lunii, JavaScript trece singur în
     luna vecină.
   INDICIU: new Date(2026, 11, 5) → 11 e decembrie, luna începe de la 0 ·
     inchidere9.setDate(inchidere9.getDate() - 2); → citești ziua, scazi 2 și o pui la loc ·
     minus merge înapoi, plus merge înainte · toLocaleDateString("ro-RO") → data scrisă ca
     la noi.
   GREȘEALĂ FRECVENTĂ: Scrii + 2 în loc de - 2: data merge înainte, la 07.12.2026, în loc să
     meargă înapoi. */

console.log("--- Exercițiul 9 ---");

const inchidere9 = new Date(2026, 11, 5);
inchidere9.setDate(inchidere9.getDate() - 2);
console.log("Rezervări până pe: " + inchidere9.toLocaleDateString("ro-RO"));

/* ===== Exercițiul 10 · GHIDAT · 4 min · Numele evenimentului, curățat =====
   CE FACI: Utilizatorul a scris numele evenimentului cu spații în plus. Îl cureți, ca să-l
     folosești în Campus Hub.
   PAȘI:
   1. Fă curat10 cu scris10.trim(), scris deja sub bloc, și scrie-l cu console.log.
   2. Scrie curat10.toUpperCase() și curat10.toLowerCase(), fiecare pe linia lui.
   3. Scrie ce întoarce curat10.includes("CSS").
   4. Scrie primele opt litere, cu curat10.slice(0, 8).
   DATE DE PORNIRE: le găsești deja scrise sub acest bloc.
   OUTPUT AȘTEPTAT:
     Workshop CSS
     WORKSHOP CSS
     workshop css
     true
     Workshop
   EXPLICAȚIE:
   - scris10 e ce a scris utilizatorul în căsuța „Numele evenimentului”, cu două spații la
     început și două la sfârșit.
   - Funcțiile unui text nu schimbă textul de la care pornești: întorc unul nou, de aceea îl
     păstrezi într-o variabilă (curat10).
   INDICIU: scris10.trim() → fără spațiile de la capete · curat10.toUpperCase() și
     curat10.toLowerCase() → litere mari, litere mici · curat10.includes("CSS") → true sau
     false · curat10.slice(0, 8) → de la poziția 0 până la 8.
   GREȘEALĂ FRECVENTĂ: Scrii curat10.toUpperCase fără paranteze: funcția nu rulează, iar
     Output arată [Function: toUpperCase]. */

console.log("--- Exercițiul 10 ---");
const scris10 = "  Workshop CSS  ";

const curat10 = scris10.trim();
console.log(curat10);
console.log(curat10.toUpperCase(), curat10.toLowerCase());
console.log(curat10.includes("CSS"), curat10.includes("JS"));
console.log(curat10.slice(0, 8));

/* ===== Exercițiul 11 · GHIDAT · 3 min · Căutarea în lista de evenimente =====
   CE FACI: Utilizatorul caută un eveniment în Campus Hub. Afișezi doar numele care conțin
     ce a scris.
   PAȘI:
   1. Fă cautare11 din scris11, scris deja sub bloc, cu trim() și toLowerCase().
   2. Parcurge nume11, array-ul scris deja sub bloc, cu forEach.
   3. În funcția arrow, cu if, scrie numele dacă, cu litere mici, conține cautare11.
   DATE DE PORNIRE: le găsești deja scrise sub acest bloc.
   OUTPUT AȘTEPTAT:
     Workshop CSS
     Workshop JS
   EXPLICAȚIE:
   - scris11 e ce a scris utilizatorul în căsuța de căutare, cu spații în plus și litere cum
     a apucat.
   - Comparația se face cu litere mici de ambele părți, ca să nu conteze cum a scris
     utilizatorul.
   INDICIU: scris11.trim().toLowerCase() → "workshop" · nume11.forEach((nume) => { ... }); →
     parcurgi lista · if (nume.toLowerCase().includes(cautare11)) { ... } → compari cu
     litere mici · console.log(nume); → scrii numele găsit.
   GREȘEALĂ FRECVENTĂ: Compari fără toLowerCase(): „Workshop CSS” nu conține „workshop” cu
     litere mici, deci nu găsești nimic. */

// CSS === css
// css === css

console.log("--- Exercițiul 11 ---");
const nume11 = ["Hackathon", "Workshop CSS", "Meetup", "Workshop JS"];
const scris11 = "  WorkShop ";
const cautare11 = scris11.trim().toLowerCase();

nume11.forEach((eveniment) => {
  if (eveniment.toLowerCase().includes(cautare11)) {
    console.log("Exista eveniment: ", eveniment);
  }
});

/* ===== Exercițiul 12 · GHIDAT · 4 min · Cardul evenimentului, cu template literal =====
   CE FACI: Construiești fraza de pe cardul unui eveniment în două feluri: cu +, apoi cu
     template literal.
   PAȘI:
   1. Fă nume12 cu "Hackathon", locuri12 cu 20 și pret12 cu 90.
   2. Scrie fraza cu +: nume12 + ": " + locuri12 + " locuri, " + pret12 + " lei".
   3. Scrie aceeași frază cu backtick și ${nume12}, ${locuri12}, ${pret12}.
   4. Scrie, cu backtick, "Total 2 bilete: " și ${pret12 * 2}, apoi " lei".
   OUTPUT AȘTEPTAT:
     Hackathon: 20 locuri, 90 lei
     Hackathon: 20 locuri, 90 lei
     Total 2 bilete: 180 lei
   EXPLICAȚIE:
   - Backtick-ul (`) e tasta din stânga lui 1, sub Esc, pe tastatura obișnuită. Textul scris
     între două backtick-uri se numește template literal.
   - Între ${ și } poți pune numele unei variabile sau un calcul întreg: JavaScript scrie în
     text rezultatul.
   INDICIU: backtick-ul (`) înlocuiește ghilimelele · ${nume12} → aici intră valoarea
     variabilei · între acolade poți scrie și un calcul: ${pret12 * 2} · nu uita spațiile
     din text: după ":" și în jurul lui "locuri".
   GREȘEALĂ FRECVENTĂ: Scrii ${nume12} între ghilimele, nu între backtick-uri: JavaScript
     scrie textul ${nume12} așa cum e, fără să pună valoarea. */

console.log("--- Exercițiul 12 ---");
const nume12 = "Hackathon";
const locuri12 = 20;
const pret12 = 90;
console.log(nume12 + ": " + locuri12 + " locuri, " + pret12 + " lei");

console.log(`${nume12}: ${locuri12} locuri, ${pret12} lei`);

/* ===== Exercițiul 13 · SINGUR · 1 min · Cardul cu dată =====
   CE FACI: Aduni nume curățat, dată și template literal într-o singură frază pentru card.
   PAȘI:
   1. Fă nume13 din scris13, scris deja sub bloc, curățat cu trim().
   2. Fă data13 din start13, scris deja sub bloc, cu toLocaleDateString("ro-RO").
   3. Scrie, cu template literal, fraza „Hackathon se ține pe 05.12.2026”.
   DATE DE PORNIRE: le găsești deja scrise sub acest bloc.
   OUTPUT AȘTEPTAT:
     Hackathon se ține pe 05.12.2026
   EXPLICAȚIE:
   - Exercițiul adună ce ai lucrat: trim() pentru nume, toLocaleDateString("ro-RO") pentru
     dată și template literal pentru frază.
   INDICIU: scris13.trim() → numele curat · start13.toLocaleDateString("ro-RO") → data
     scrisă ca la noi · în frază: `${nume13} se ține pe ${data13}`.
   GREȘEALĂ FRECVENTĂ: Uiți trim(): numele vine cu spațiile lui, iar fraza iese cu spații în
     plus înaintea lui „Hackathon”. */

console.log("--- Exercițiul 13 ---");
const scris13 = "  Hackathon  ";
const start13 = new Date(2026, 11, 5);

const nume13 = scris13.trim();
const data13 = start13.toLocaleDateString("ro-RO");
console.log(`${nume13} se ține pe ${data13}`);

/* ===== TEMĂ DE ACASĂ · Raportul evenimentului, ca funcție din clasă =====
   CE FACI: Clasa Eveniment primește o dată și o funcție raport(), iar pagina Campus Hub
     primește o căutare după nume.
   PAȘI:
   1. În clasa Eveniment adaugă în constructor al patrulea parametru, data, și salvează-l în
      this.data.
   2. Scrie funcția raport(). Cu if / else if / else, starea e „Plin” la 0 locuri, „Ultimele
      locuri” la cel mult 5, altfel „Locuri libere”.
   3. În raport(), cu template literal, afișează numele, data (cu
      toLocaleDateString("ro-RO")) și starea.
   4. Tot în raport(), un for de la 1 la 3 scrie pe fiecare linie, cu template literal:
      „Bilete: 1, total: 90”, cu i și i * this.pret înăuntru.
   5. Fă evenimenteTema cu Hackathon (20 de locuri, 90 lei, new Date(2026, 11, 5)) și
      Concert (0 locuri, 35 lei, new Date(2026, 11, 12)); parcurge-l cu forEach și cheamă
      raport().
   6. În evenimente.html adaugă <input id="cauta" placeholder="Caută eveniment"> și un
      fișier nou, js/cautare.js, legat cu <script> la finalul paginii.
   7. În cautare.js, la evenimentul "input" al câmpului, scrie în Console titlurile
      cardurilor (h3) care conțin textul căutat, curățat cu trim() și toLowerCase().
   8. Trimite lucrul pe GitHub: branch sesiunea-20, Pull Request unit în main.
   OUTPUT AȘTEPTAT (exemplu):
     Hackathon, 05.12.2026: Locuri libere
     Bilete: 1, total: 90
     Bilete: 2, total: 180
     Bilete: 3, total: 270
     Concert, 12.12.2026: Plin
     Bilete: 1, total: 35
     Bilete: 2, total: 70
     Bilete: 3, total: 105
     Pagina Campus Hub: scrii „work” în câmpul de căutare → Console arată „Workshop CSS”
   INDICIU: Revezi: if / else if / else și for (sesiunea 14), forEach (sesiunea 16),
     querySelector și addEventListener (sesiunile 17-18), this, funcțiile din clasă, new
     Date, funcțiile unui text și template literal (azi) · constructor(nume, locuri, pret,
     data) { ... this.data = data; } → al patrulea parametru · raport() { ... } → o funcție
     nouă, în clasa Eveniment · starea: this.locuri === 0 → „Plin”, this.locuri <= 5 →
     „Ultimele locuri”, altfel „Locuri libere” · console.log(`${this.nume},
     ${this.data.toLocaleDateString("ro-RO")}: ${stare}`); · for (let i = 1; i <= 3; i++) {
     console.log(`Bilete: ${i}, total: ${i * this.pret}`); } ·
     evenimenteTema.forEach((eveniment) => { eveniment.raport(); }); · în cautare.js: const
     campCautare = document.querySelector("#cauta"); campCautare.addEventListener("input",
     () => { const text = campCautare.value.trim().toLowerCase();
     document.querySelectorAll("h3").forEach((titlu) => { if
     (titlu.textContent.toLowerCase().includes(text)) { console.log(titlu.textContent); }
     }); });
   GREȘEALĂ FRECVENTĂ: Uiți this în fața datelor, de exemplu scrii pret în loc de this.pret:
     în funcție, datele obiectului se citesc mereu cu this. În cautare.js, alege un nume nou
     pentru variabilă (campCautare): camp există deja în scripturile paginii. Și uiți
     toLowerCase() la titlu: „Workshop CSS” nu conține „work” cu W mare. */
