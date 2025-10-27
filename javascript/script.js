console.log("ciao mondo");

/* dati che abbiamo */
const scontoMinorenni = 20;
const scontoOver = 40;
const prezzoBiglietto = 0.21;
/* dati da raccogliere */
let eta = prompt("inserisci età");
let kmPercorsi = prompt("Inserisci km");
/* Converto dati promt da stringa a numero */
eta = parseInt(eta);
kmPercorsi = parseFloat(kmPercorsi);
console.log(typeof eta);
console.log(typeof kmPercorsi);
let risultato;
/* elaborazione dati */
if (isNaN(eta) || isNaN(kmPercorsi)) {
  alert("Inserisci un numero");
} else if (eta <= 0 || kmPercorsi <= 0) {
  alert("inserisci un numero maggiore di zero");
} else if (eta < 18) {
  risultato = (kmPercorsi * prezzoBiglietto * (100 - scontoMinorenni)) / 100;
} else if (eta > 65) {
  risultato = (kmPercorsi * prezzoBiglietto * (100 - scontoOver)) / 100;
} else {
  risultato = kmPercorsi * prezzoBiglietto;
}

/* output */

console.log(`Il prezzo del tuo biglietto è di ${risultato.toFixed(2)} $`);
