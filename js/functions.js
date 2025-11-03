function saluta(nome, eta) {
  return `Hello ${nome}! Hai ${eta} anni`;
}

function somma(a, b) {
  const risultato = a + b;
  return risultato;
}

// La funzione che mi genera un numero random da 1 a X
// param: x - il numero massimo generabile
// return: numero generato
function generateRandomNumber(x) {
  const randomNumber = Math.floor(Math.random() * x) + 1;
  return randomNumber;
}

// param: il numero da verificare
// return: boolean
function isEvenNumber(num) {
  let result = num % 2 === 0;
  return result;
}

// param: il numero da verificare
// return: stringa pari o dispari
function pariDispari(num) {
  let result;
  if (num % 2 === 0) {
    result = "pari";
  } else {
    result = "dispari";
  }
  return result;
}

// Funzione che mi da orario attuale hh:mm:ss
// return: stringa  hh:mm:ss

function getCurrentTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const currentTime = `${hours}:${minutes}:${seconds}`;
  return currentTime;
}

// funzione che rende maiuscola solo l'iniziale di una parola
// param: parola da trasformare
// return: la parola trasformata (string)
function toCapitalize(word) {
  // prendere la prima lettera e trasformarla in maiuscola
  const firstLetter = word[0].toUpperCase();
  // sostituire la prima lettera della parola
  const restOfString = word.slice(1).toLowerCase();
  const newWord = firstLetter + restOfString;
  // ritornare la prola risultante
  return newWord;
}
