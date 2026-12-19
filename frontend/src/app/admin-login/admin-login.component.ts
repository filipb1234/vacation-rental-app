import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  username:string="";
  password:string="";
  errormsg:string="";
  admin:User=new User()
  key: string = "filipPIAkljuc";

  private router = inject(Router)
  private userService = inject(UserService)

  login(){
    

    const decrypted = CryptoJS.AES.decrypt(this.password, this.key);
    const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);
    

    this.userService.adminLogin(this.username,this.password).subscribe(
      data=>{
        if(!data){
          this.errormsg="admin nema te kredencijale"
        }else{
          this.admin = data
          const decrypted = CryptoJS.AES.decrypt(this.admin.lozinka, this.key);
          const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);
          if(this.password==originalPassword ){
              alert("uspesno ste se ulogovali")
              this.router.navigate(['admin'])
          }else{
            this.errormsg="admin nema te kredencijale"
          }
        }
      }
    )
  }
}
