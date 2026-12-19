import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  private http = inject(HttpClient)
  uri = "http://localhost:4000/user";

  adminLogin(username: string, password: string) {
    let data = {
      username: username,
      password: password
    }
    return this.http.post<User>(`${this.uri}/adminlogin`, data);
  }

  getRequests(){
    return this.http.get<User[]>(`${this.uri}/getRequests`)
  }

  getTourists(){
    return this.http.get<User[]>(`${this.uri}/getTourists`)
  }

  getVlasnici(){
    return this.http.get<User[]>(`${this.uri}/getVlasnici`)
  }

  acceptUser(user:User){
    let data={
      kor_ime:user.kor_ime,
      lozinka:user.lozinka,
      ime:user.ime,
      prezime:user.prezime,
      pol:user.pol,
      adresa:user.adresa,
      kontakt_telefon:user.kontakt_telefon,
      imejl:user.imejl,
      kreditna_kartica:user.kreditna_kartica,
      slika:user.slika,
      tip:user.tip
    }
    return this.http.post<boolean>(`${this.uri}/acceptUser`,data)
  }
  deleteUser(user:User){
    let data={
      kor_ime:user.kor_ime,
      lozinka:user.lozinka,
      ime:user.ime,
      prezime:user.prezime,
      pol:user.pol,
      adresa:user.adresa,
      kontakt_telefon:user.kontakt_telefon,
      imejl:user.imejl,
      kreditna_kartica:user.kreditna_kartica,
      slika:user.slika,
      tip:user.tip
    }
    return this.http.post<boolean>(`${this.uri}/deleteUser`,data)
  }

  adminChange(polje:string,novavrednost:string,korisnickoime:string){
    let data={
      polje:polje,
      novavrednost:novavrednost,
      korisnickoime:korisnickoime
    }
    return this.http.post<boolean>(`${this.uri}/adminChange`,data)
  }

  adminBlockUser(korisnickoIme: string) {
    
    return this.http.post<boolean>(`${this.uri}/blockUser`,  { kor_ime: korisnickoIme });
  }

  adminUnblockUser(korisnickoIme: string) {
    return this.http.post<boolean>(`${this.uri}/unblockUser`,  { kor_ime: korisnickoIme });
  }

  adminChangeSlika(polje:string,novaslika:string,korisnickoime:string){
    let data={
      polje:polje,
      novaslika:novaslika,
      korisnickoime:korisnickoime
    }
    return this.http.post<boolean>(`${this.uri}/adminChangeSlika`,data)
  }
  
  login(username:string){
    let data={
      username: username
    }
    return this.http.post<User>(`${this.uri}/login`, data)
}

getUserPassword(username:string){
    return this.http.get<string>(`${this.uri}/getUserPassword/${username}`)
}

getUser(username:string){
  return this.http.get<User>(`${this.uri}/getUser/${username}`);
}

azurirajIme(username:string,ime:string){
    let data={
      username:username,
      ime:ime
    }
    
    return this.http.post<boolean>(`${this.uri}/updateIme`,data)
  }

  azurirajPrezime(username:string,prezime:string){
    let data={
      username:username,
      prezime:prezime
    }
    
    return this.http.post<boolean>(`${this.uri}/updatePrezime`,data)
  }

  azurirajImejl(username:string,imejl:string){
    let data={
      username:username,
      imejl:imejl
    }
    
    return this.http.post<boolean>(`${this.uri}/updateImejl`,data)
  }

  azurirajKontaktTelefon(username:string,kontakttelefon:string){
    let data={
      username:username,
      kontakttelefon:kontakttelefon
    }
    
    return this.http.post<boolean>(`${this.uri}/updateKontaktTelefon`,data)
  }

  azurirajAdresu(username:string,adresa:string){
    let data={
      username:username,
      adresa:adresa
    }
    
    return this.http.post<boolean>(`${this.uri}/updateAdresa`,data)
  }

  azurirajSliku(slika:string,korisnickoime:string){
    let data={
      slika:slika,
      korisnickoime:korisnickoime
    }
    return this.http.post<boolean>(`${this.uri}/updateSlika`,data)
  }

  azurirajLozinku(username:string,lozinka:string){
    let data={
      username:username,
      lozinka:lozinka
    }
    return this.http.post<boolean>(`${this.uri}/updateLozinka`,data)
  }


}