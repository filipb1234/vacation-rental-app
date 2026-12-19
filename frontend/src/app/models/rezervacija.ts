export class Rezervacija {
  vikendicaNaziv: string = "";       
  vikendicaVlasnik: string = "";     
  korisnik: string = "";             
  datumPocetka!: string;             
  datumKraja!: string;               
  odrasli: number = 1;               
  deca: number = 0;                  
  opis: string = "";                 
  brojKartice: string = "";          
  ukupnaCena: number = 0;            
  tip: "naCekanju" | "prihvacena" | "odbijena" = "naCekanju"; 
  komentar_odbijeno: string = "";  
  createdAt?: string;   
  updatedAt?: string;
}
