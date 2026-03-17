import { lista } from "./adatok.js";

export function megjelenit(lista) {
  let tablaElem = document.getElementById("tabla");
  tablaElem.innerHTML = "";
  for (let i = 0; i < lista.length; i++) {
    const player = lista[i];
    tablaElem.innerHTML += `<tr>
       <td>${player.nev}</td>
       <td>${player.nemzetiseg}</td>
        <td>${player.gyozelmek_szama}</td>
        </tr>`;
  }
  console.log("A megjelenítés lefutott")
}
