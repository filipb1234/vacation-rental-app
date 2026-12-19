import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'
import { UserService } from '../services/user.service';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private router = inject(Router)
  private userService = inject(UserService)
  private http = inject(HttpClient)

  username = "";
  password = "";
  message = "";
  user: User = new User();
  cardType: string | null = null;
  selectedFileBase64: string | null = null;
  korisnik: User = new User();

  key: string = "filipPIAkljuc"
  errorMessage: string = '';
  Successmessage:string="";

  validateCardNumber(cardNumber: string) {
    const dinersRegex = /^(300|301|302|303|36|38)\d{12}$/;
    const masterCardRegex = /^(51|52|53|54|55)\d{14}$/;
    const visaRegex = /^(4539|4556|4916|4532|4929|4485|4716)\d{12}$/;

    if (dinersRegex.test(cardNumber)) {
      this.cardType='diners'
    } else if (masterCardRegex.test(cardNumber)) {
      this.cardType='mastercard'
    } else if (visaRegex.test(cardNumber)) {
      this.cardType='visa'
    } else {
      this.cardType=''
    }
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



   register(){
    const passwordRegex = /^(?=[a-zA-Z])(?=(?:.*[A-Z]){1})(?=(?:.*[a-z]){3})(?=(?:.*\d){1})(?=(?:.*[\W_]){1})[a-zA-Z\d\W_]{6,10}$/;
    const emailRegex = /^[^\s@]+@gmail\.(com|rs)$/;

    this.errorMessage=""
    this.Successmessage=""
    if(!passwordRegex.test(this.user.lozinka)){
      alert("niste uneli sifru kako treba");
      return
    }

    if(!this.cardType){
      alert("niste uneli dozvoljenu karticu");
      return
    }

    if(!emailRegex.test(this.user.imejl)){
      alert("niste uneli validan email");
      return
    }

    this.user.lozinka = CryptoJS.AES.encrypt(this.user.lozinka, this.key).toString();

    // Dekripcija lozinke
    const decrypted = CryptoJS.AES.decrypt(this.user.lozinka, this.key);
    const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);
    


    // Pripremi payload - slika je base64 string ili prazan string ako nema slike
    const payload = {
      kor_ime: this.user.kor_ime,
      lozinka: this.user.lozinka,
      ime: this.user.ime,
      prezime: this.user.prezime,
      pol: this.user.pol,
      adresa: this.user.adresa,
      kontakt_telefon: this.user.kontakt_telefon,
      imejl: this.user.imejl,
      kreditna_kartica: this.user.kreditna_kartica,
      tip: this.user.tip,
      slika: this.selectedFileBase64 ?? '',  // ako nema slike, pošalji prazan string
    };

    this.http.post<any>('http://localhost:4000/user/register', payload).subscribe(
      response => {
        alert(response.message)
        //this.Successmessage = "Uspešno poslat zahtev za registrovanje";
      },
      error => {
        console.error('Greška pri registraciji', error);
        //this.errorMessage = 'Greška pri registraciji. Molimo pokušajte ponovo.';
      }
    );

  }

  login(){
    this.userService.login(this.username).subscribe(
      korisnik=>{
        if(korisnik){
          this.korisnik = korisnik;
          const decrypted = CryptoJS.AES.decrypt(this.korisnik.lozinka, this.key);
          const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);
          if(originalPassword === this.password){
            localStorage.setItem("korisnik_kor_ime",this.korisnik.kor_ime);
            if(korisnik.tip=="vlasnik"){
              alert("Uspesno ste se ulogovali kao vlasnik");
              this.router.navigate(['/vlasnik']);
            } else if(korisnik.tip=="turista"){
              alert("Uspesno ste se ulogovali kao turista");
              this.router.navigate(['/turista']);
            } 
          } else {
            alert("Pogresna lozinka");
          }

        }
          else {
          alert("Korisnik nije pronađen");
        }
      } 
    )

  }

  otvoriFormuZaPromenuLozinke(){
    this.router.navigate(['/promenaLozinke']);
  }
}
