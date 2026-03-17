import { lista } from "./adatok.js";
import { megjelenit } from "./tablazatMegjelenit.js";

export function nevSorrend(lista) {
  let nevGomb = document.getElementById("nevSor");
  let kattintasSzamolo = 0;
  nevGomb.addEventListener("click", function () {
    
    if(kattintasSzamolo % 2 == 0){
    lista.sort((a, b) => a.nev.localeCompare(b.nev));
    }else{
    lista.sort((a, b) => b.nev.localeCompare(a.nev));
    }
    megjelenit(lista);
    kattintasSzamolo++
  });
}

export function nemzetisegSorrend(lista) {
  let nemzetGomb = document.getElementById("nemzSor");
  let kattintasSzamolo = 0;
  nemzetGomb.addEventListener("click", function () {
    
    if(kattintasSzamolo % 2 == 0){
    lista.sort((a, b) => a.nemzetiseg.localeCompare(b.nemzetiseg));
    }else{
    lista.sort((a, b) => b.nemzetiseg.localeCompare(a.nemzetiseg));
    }
    megjelenit(lista);
    kattintasSzamolo++
  });
}

export function gyozelmiSorrend(lista) {
  let gyozGomb = document.getElementById("gyozSor");
  let kattintasSzamolo = 0;
  gyozGomb.addEventListener("click", function () {
    
    if(kattintasSzamolo % 2 == 0){
    lista.sort((a, b) => a.gyozelmek_szama.localeCompare(b.gyozelmek_szama));
    }else{
    lista.sort((a, b) => b.gyozelmek_szama.localeCompare(a.gyozelmek_szama));
    }
    megjelenit(lista);
    kattintasSzamolo++
  });
}
