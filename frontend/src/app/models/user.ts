export class User{
    _id?: string; 
    kor_ime:string="";
    lozinka:string="";
    ime:string="";
    prezime:string="";
    pol:string="";
    adresa:string="";
    kontakt_telefon:string="";
    imejl:string="";
    slika:string="";
    kreditna_kartica:string="";
    tip:string="";
    aktivan:boolean = false;
    blokiran:boolean = false;
}