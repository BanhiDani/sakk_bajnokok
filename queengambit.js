export function megfogas() {
  let lepes1Elem = document.getElementById("pozicio1");
  let lepes2Elem = document.getElementById("pozicio2");
  let gombElem = document.getElementById("button");
 
  gombElem.addEventListener("click", function () {
    let lepes1 = lepes1Elem.value;
    let lepes2 = lepes2Elem.value;
    console.log(lepes1, lepes2);
    let x = utesellenorzes(lepes1, lepes2);
    console.log(x);
  });
}

export function utesellenorzes(lepes1, lepes2) {
  let o1 = lepes1[0];
  let s1 = Number(lepes1[1]);
  let o2 = lepes2[0];
  let s2 = Number(lepes2[1]);

  switch (o1) {
    case "a":
      o1 = 1;
      break;
    case "b":
      o1 = 2;
      break;
    case "c":
      o1 = 3;
      break;
    case "d":
     o1 = 4;
      break;
    case "e":
      o1 = 5;
      break;
    case "f":
      o1 = 6;
      break;
    case "g":
      o1 = 7;
      break;
    case "h":
      o1 = 8;
      break;
  }
  switch (o2) {
    case "a":
      o2 = 1;
      break;
    case "b":
      o2 = 2;
      break;
    case "c":
      o2 = 3;
      break;
    case "d":
      o2 = 4;
      break;
    case "e":
      o2 = 5;
      break;
    case "f":
      o2 = 6;
      break;
    case "g":
      o2 = 7;
      break;
    case "h":
      o2 = 8;
      break;
  }

  if (s1 === s2) {
    return true;
  } else if (o1 === o2) {
    return true;
  } else if (Math.abs(o1 - o2) === Math.abs(s1 - s2)) {
    return true;
  } else {
    return false;
  }
}
