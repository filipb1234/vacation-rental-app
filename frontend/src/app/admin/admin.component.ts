import { CommonModule } from '@angular/common';
import { Component, inject, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit{

  private userService = inject(UserService)
  private router = inject(Router) 

  Zahtevi:User[]=[]
  message:string=""

  ngOnInit(): void {
      this.userService.getRequests().subscribe(
      data=>{
        if(data){
          this.Zahtevi = data
          console.log(this.Zahtevi)
        }
        else{
          this.message = "trenutno nemate zahteve za registraciju"
        }
      }
    )
  }

  prihvati(zahtev:User){
    this.userService.acceptUser(zahtev).subscribe(
      bool=>{
        if(bool){
          alert("uspesno ste dodali korisnika!")
          this.ngOnInit()
        }
        else{
          alert("niste dodali korisnika popravi aplikaciju!")
        }
      }
    )
  }

  odbij(zahtev:User){
    this.userService.deleteUser(zahtev).subscribe(
      bool=>{
        if(bool){
          alert("zahtev odbijen!")
          this.ngOnInit()
          
        }
      }
    )
  }

}
