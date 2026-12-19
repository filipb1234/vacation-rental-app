import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-promena-lozinke',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './promena-lozinke.component.html',
  styleUrl: './promena-lozinke.component.css'
})
export class PromenaLozinkeComponent {

  oldPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  username: string = '';
  key: string = "filipPIAkljuc"

  private router = inject(Router)
  private userService = inject(UserService)
  private http = inject(HttpClient)


  changePassword() {
    const passwordRegex = /^(?=[a-zA-Z])(?=(?:.*[A-Z]){1})(?=(?:.*[a-z]){3})(?=(?:.*\d){1})(?=(?:.*[\W_]){1})[a-zA-Z\d\W_]{6,10}$/;
    if(!passwordRegex.test(this.newPassword)){
      alert("niste uneli sifru kako treba");
      return
    }
    if (this.newPassword === this.confirmPassword) {
      this.userService.getUserPassword(this.username).subscribe(staraLozinkaIzBaze => {
      if(staraLozinkaIzBaze==""){
        alert("Korisnik ne postoji");
        return;
      }
      const decrypted = CryptoJS.AES.decrypt(staraLozinkaIzBaze, this.key);
      const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);
      if(originalPassword === this.oldPassword) {
        const encrypted = CryptoJS.AES.encrypt(this.newPassword, this.key).toString();
        this.userService.azurirajLozinku(this.username, encrypted).subscribe(() => {
          alert("Lozinka je uspešno promenjena");
          this.router.navigate(['/']);
        });
      } else {
        alert("Stara lozinka nije ispravna");
      }
    });
    } else {
      alert("Nova lozinka i potvrda se ne poklapaju");
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }

}
