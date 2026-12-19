import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';

@Injectable({
  providedIn: 'root'
})
export class RezervacijaService {

  constructor() { }

  private http = inject(HttpClient)
  uri = "http://localhost:4000/rezervacija";

  createRezervacija(rezervacija:Rezervacija){
    let data = {
      vikendicaNaziv: rezervacija.vikendicaNaziv,
      vikendicaVlasnik: rezervacija.vikendicaVlasnik,
      korisnik: rezervacija.korisnik,
      datumPocetka: rezervacija.datumPocetka,
      datumKraja: rezervacija.datumKraja,
      odrasli: rezervacija.odrasli,
      deca: rezervacija.deca,
      brojKartice: rezervacija.brojKartice,
      opis: rezervacija.opis,
      ukupnaCena: rezervacija.ukupnaCena,
      tip: rezervacija.tip,
      komentar_odbijeno: rezervacija.komentar_odbijeno
    }
    return this.http.post<boolean>(`${this.uri}/createRezervacija`, data);
  }

  getMyRezervacije(username:string){
    return this.http.get<Rezervacija[]>(`${this.uri}/getMyRezervacije/${username}`);
  }

  approveRezervacija(vikendicaNaziv: string,vikendicaVlasnik:string,korisnik:string,datumPocetka:Date,datumKraja:Date) {
    let data = {
      vikendicaNaziv:vikendicaNaziv,
      vikendicaVlasnik:vikendicaVlasnik,
      korisnik:korisnik,
      datumPocetka:datumPocetka,
      datumKraja:datumKraja
    }
    return this.http.post<boolean>(`${this.uri}/approveRezervacija`, data);
  }

  rejectRezervacija(vikendicaNaziv: string,vikendicaVlasnik:string,korisnik:string,datumPocetka:Date,datumKraja:Date,komentar_odbijeno:string) {
    let data = {
      vikendicaNaziv:vikendicaNaziv,
      vikendicaVlasnik:vikendicaVlasnik,
      korisnik:korisnik,
      datumPocetka:datumPocetka,
      datumKraja:datumKraja,
      komentar_odbijeno:komentar_odbijeno
    }
    return this.http.post<boolean>(`${this.uri}/rejectRezervacija`, data);
  }

  getTouristRezervacije(username:string){
    return this.http.get<Rezervacija[]>(`${this.uri}/getTouristRezervacije/${username}`);
  }

  getTouristRezervacijeWaiting(username:string){
    return this.http.get<Rezervacija[]>(`${this.uri}/getTouristRezervacijeWaiting/${username}`);
  }

  getTouristRezervacijeRejected(username:string){
    return this.http.get<Rezervacija[]>(`${this.uri}/getTouristRezervacijeRejected/${username}`);
  }

  getAllRezervacije(){
    return this.http.get<Rezervacija[]>(`${this.uri}/getAllRezervacije`);
  }

}
