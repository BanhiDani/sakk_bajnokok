import { megjelenit } from "./tablazatMegjelenit.js";
import { lista } from "./adatok.js";
import { gyozelmiSorrend, nemzetisegSorrend, nevSorrend } from "./fuggvenyek.js";
import { megfogas, utesellenorzes } from "./queengambit.js";

megjelenit(lista)
nevSorrend(lista)
nemzetisegSorrend(lista)
gyozelmiSorrend(lista)
megfogas()

