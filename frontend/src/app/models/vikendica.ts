import { CenaPeriod } from "./cenaPeriod";

export class Vikendica {
    vlasnik:string = "";
    naziv:string = "";
    mesto:string = "";
    usluge:string = "";
    cenovnik:CenaPeriod[] = [];
    kontakt_telefon:string = "";
    geografska_duzina:string = "";
    geografska_sirina:string = "";
    slike:string[] = [];
}