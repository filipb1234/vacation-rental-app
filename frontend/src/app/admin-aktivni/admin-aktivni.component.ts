import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-aktivni',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './admin-aktivni.component.html',
  styleUrl: './admin-aktivni.component.css'
})
export class AdminAktivniComponent implements OnInit{
  
  userService = inject(UserService)
  router = inject(Router)
  http = inject(HttpClient)

  izmena_ime=""
  izmena_prezime = ""
  izmena_imejl = ""
  izmena_adresa = ""
  izmena_kontakt_telefon = ""
  korisnikZaIzmenu: User = new User()
  vlasnikZaIzmenu: User = new User()
  prikaz_forme = false
  prikaz_formeVlasnika = false

  selectedFileBase64: string | null = null;
  errorMessage: string | null = null;
  turisti: User[] = []
  vlasnici: User[] = [] 

    convertFileToBase64(file: File): void {
    const reader = new FileReader();
    reader.onload = () => {
      this.selectedFileBase64 = reader.result as string;
    };
    reader.onerror = () => {
      this.errorMessage = 'Greška pri učitavanju slike.';
      this.selectedFileBase64 = null;
    };
    reader.readAsDataURL(file);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const img = new Image();
      img.onload = () => {
        if (img.width < 100 || img.height < 100 || img.width > 300 || img.height > 300) {
          this.errorMessage = 'Slika mora biti između 100x100 i 300x300 piksela.';
          this.selectedFileBase64 = null;
        } else {
          this.errorMessage = '';
          this.convertFileToBase64(file);
        }
      };
      img.src = URL.createObjectURL(file);
    }
  }

  loadDefaultFile(): Promise<File> {
  return new Promise((resolve, reject) => {
    this.http.get('assets/default.jpg', { responseType: 'blob' }).subscribe({
      next: (blob) => {
        const file = new File([blob], 'default.jpg', { type: 'image/jpeg' });
        resolve(file);
      },
      error: (err) => reject(err)
    });
  });
}


  ngOnInit(): void {
    this.userService.getTourists().subscribe(
      data=>{
        this.turisti=data
        this.postaviUrlSlikeTurista()
        this.userService.getVlasnici().subscribe(
          dek=>{
            this.vlasnici=dek
            this.postaviUrlSlikeVlasnika()
          }
        )
      }
    )
  }


  baseUrl: string = 'http://localhost:4000'
  postaviUrlSlikeTurista(){
    this.turisti.forEach(d=>{
      d.slika = this.baseUrl+"/"+d.slika
    })
  }

  postaviUrlSlikeVlasnika(){
    this.vlasnici.forEach(v=>{
      v.slika = this.baseUrl+"/"+v.slika
    })
  }

  prikaziFormuZaIzmenuTuriste(korisnik:User){
    this.korisnikZaIzmenu = korisnik;
    this.prikaz_forme = true;
    this.vlasnikZaIzmenu = new User();
    this.prikaz_formeVlasnika = false;

  // Resetuj polja za unos
    this.izmena_ime = "";
    this.izmena_prezime = "";
    this.izmena_imejl = "";
    this.izmena_adresa = "";
    this.izmena_kontakt_telefon = "";
  }

  prikaziFormuZaIzmenuVlasnika(korisnik:User){
    this.vlasnikZaIzmenu = korisnik;
    this.prikaz_formeVlasnika = true;
    this.korisnikZaIzmenu = new User();
    this.prikaz_forme = false;

  // Resetuj polja za unos
    this.izmena_ime = "";
    this.izmena_prezime = "";
    this.izmena_imejl = "";
    this.izmena_adresa = "";
    this.izmena_kontakt_telefon = "";
  }

  promeniJednoPolje(tip:string, vrednost:string){
    if(vrednost==""){
      alert("Polje ne može biti prazno"); return;
    }
    let korisnicko_ime = "";
    if(this.korisnikZaIzmenu.kor_ime==""){
      if(this.vlasnikZaIzmenu.kor_ime==""){
        alert("Nijedan korisnik nije izabran"); return;
      }else{
         korisnicko_ime = this.vlasnikZaIzmenu.kor_ime;
      }
    }else{
       korisnicko_ime = this.korisnikZaIzmenu.kor_ime;
    }
    this.userService.adminChange(tip, vrednost, korisnicko_ime).subscribe(
      res=>{
        if(res){
          alert("Uspešna izmena");
          this.ngOnInit();
        }else{
          alert("Neuspešna izmena");
        }
      }
    )
  }

  promeniSliku(tip:string, slika:string){
    let korisnicko_ime = "";
    if(this.korisnikZaIzmenu.kor_ime==""){
      if(this.vlasnikZaIzmenu.kor_ime==""){
        alert("Nijedan korisnik nije izabran"); return;
      }else{
         korisnicko_ime = this.vlasnikZaIzmenu.kor_ime;
      }
    }else{
       korisnicko_ime = this.korisnikZaIzmenu.kor_ime;
    }
    this.userService.adminChangeSlika(tip, slika, korisnicko_ime).subscribe(
      res=>{
        if(res){
          alert("Uspešna izmena slike");
          this.ngOnInit();
        }else{
          alert("Neuspešna izmena slike");
        }
      }
    )

  }

  otkaziIzmenu(){
    this.prikaz_forme = false
    this.korisnikZaIzmenu = new User()
  }

  otkaziIzmenuVlasnika(){
    this.prikaz_formeVlasnika = false
    this.vlasnikZaIzmenu = new User()
  }

  blokirajkorisnika(korisnickoIme: string) {
    this.userService.adminBlockUser(korisnickoIme).subscribe(
      res => {
        if (res) {
          alert("Uspešno blokiranje korisnika");
          this.ngOnInit();
        } else {
          alert("Neuspešno blokiranje korisnika");
        }
      }
    );
  }

  otkljucajkorisnika(korisnickoIme: string) {
    this.userService.adminUnblockUser(korisnickoIme).subscribe(
      res => {
        if (res) {
          alert("Uspešno otključavanje korisnika");
          this.ngOnInit();
        } else {
          alert("Neuspešno otključavanje korisnika");
        }
      }
    );
  }

}
