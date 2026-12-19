import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Vikendica } from '../models/vikendica';
import { CenaPeriod } from '../models/cenaPeriod';

@Injectable({
  providedIn: 'root'
})
export class VikendicaService {

  constructor() { }

  private http = inject(HttpClient)
  uri = "http://localhost:4000/vikendica";

  getMyVikendice(korisnicko_ime:string) {
    let data = {
      vlasnik: korisnicko_ime
    }
    return this.http.get<Vikendica[]>(`${this.uri}/myVikendice`, { params: data });
  }

  getAllVikendice() {
    return this.http.get<Vikendica[]>(`${this.uri}/all`);
  }

  getVikendica(vlasnik: string, naziv: string) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv
    }
    return this.http.get<Vikendica>(`${this.uri}/getVikendica`, { params: data });
  }

  uploadVikendica(vikendica: Vikendica) {
    let data = {
        vlasnik: vikendica.vlasnik,
        naziv: vikendica.naziv,
        mesto: vikendica.mesto,
        usluge: vikendica.usluge,
        kontakt_telefon: vikendica.kontakt_telefon,
        geografska_sirina: vikendica.geografska_sirina,
        geografska_duzina: vikendica.geografska_duzina,
        cenovnik: vikendica.cenovnik,
        slike: vikendica.slike
    }
    return this.http.post<boolean>(`${this.uri}/uploadVikendica`, data);
  }

  deleteVikendica(vlasnik:string,naziv:string){
    let data = {
      vlasnik: vlasnik,
      naziv: naziv
    }
    return this.http.post<boolean>(`${this.uri}/deleteVikendica`, data);
  }

  azurirajPolje(vlasnik: string, naziv: string, polje: string, nova_vrednost: any) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv,
      polje: polje,
      nova_vrednost: nova_vrednost
    }
    return this.http.post<boolean>(`${this.uri}/azurirajPolje`, data);
  }

  obrisiCenu(vlasnik: string, naziv: string, cena: CenaPeriod) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv,
      cena: cena
    }
    return this.http.post<boolean>(`${this.uri}/obrisiCenu`, data);
  }

  dodajDodatnuCenu(vlasnik: string, naziv: string, cena: CenaPeriod) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv,
      cena: cena
    }
    return this.http.post<boolean>(`${this.uri}/dodajDodatnuCenu`, data);
  }

  dodajDodatneSlike(vlasnik: string, naziv: string, slike: string[]) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv,
      slike: slike
    }
    return this.http.post<boolean>(`${this.uri}/dodajDodatneSlike`, data);
  }

  obrisiSliku(vlasnik: string, naziv: string, slika: string) {
    let data = {
      vlasnik: vlasnik,
      naziv: naziv,
      slika: slika
    }
    return this.http.post<boolean>(`${this.uri}/obrisiSliku`, data);
  }

}
