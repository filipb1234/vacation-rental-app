import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../models/user';

@Component({
  selector: 'app-turistaopste',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './turistaopste.component.html',
  styleUrl: './turistaopste.component.css'
})
export class TuristaopsteComponent implements OnInit{
  ngOnInit(): void {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
    this.userService.getUser(korisnicko_ime).subscribe(data => {
      this.turista = data;
      this.postaviUrlSlikeKorisnika();
    });
  }

  private http = inject(HttpClient)
    private router = inject(Router)
    private userService = inject(UserService)
  
    turista: User = new User();
    new_ime:string=""
    new_prezime:string=""
    new_adresa:string=""
    new_kontakt_telefon:string=""
    new_imejl:string=""
    selectedFileBase64: string | null = null;
    errorMessage: string | null = null;

    baseUrl: string = 'http://localhost:4000'
  postaviUrlSlikeKorisnika(){
    this.turista.slika = this.baseUrl+"/"+this.turista.slika
  }

  azuriraj_ime(){
    this.userService.azurirajIme(this.turista.kor_ime,this.new_ime).subscribe(
      bool=>{
        if(bool){
          alert("uspesno azurirano")
          this.ngOnInit()
        }else{
          alert("nesto ne valja!")
        }
      }
    )
  }

  azuriraj_prezime(){
    this.userService.azurirajPrezime(this.turista.kor_ime,this.new_prezime).subscribe(
      bool=>{
        if(bool){
          alert("uspesno azurirano")
          this.ngOnInit()
        }else{
          alert("nesto ne valja!")
        }
      }
    )  
  }

  
  azuriraj_adresu(){
    this.userService.azurirajAdresu(this.turista.kor_ime,this.new_adresa).subscribe(
      bool=>{
        if(bool){
          alert("uspesno azurirano")
          this.ngOnInit()
        }else{
          alert("nesto ne valja!")
        }
      }
    )
  }

  azuriraj_kontakt_telefon(){
    this.userService.azurirajKontaktTelefon(this.turista.kor_ime,this.new_kontakt_telefon).subscribe(
      bool=>{
        if(bool){
          alert("uspesno azurirano")
          this.ngOnInit()
        }else{
          alert("nesto ne valja!")
        }
      }
    )
  }

  

  azuriraj_imejl(){
    this.userService.azurirajImejl(this.turista.kor_ime,this.new_imejl).subscribe(
      bool=>{
        if(bool){
          alert("uspesno azurirano")
          this.ngOnInit()
        }else{
          alert("nesto ne valja!")
        }
      }
    )
  }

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
          alert('Slika mora biti između 100x100 i 300x300 piksela.');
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

promeniSliku(){
    if (!this.selectedFileBase64) {
      alert("Niste izabrali sliku ili je slika nevalidna.");
      return;
    }else{
    this.userService.azurirajSliku(this.selectedFileBase64??'', this.turista.kor_ime).subscribe(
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

  }

  logout(){
    localStorage.removeItem("korisnik_kor_ime");
    this.router.navigate(['']);
  }

}
