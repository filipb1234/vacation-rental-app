import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { RezervacijaService } from '../services/rezervacija.service';
import { Rezervacija } from '../models/rezervacija';
import { Vikendica } from '../models/vikendica';
import { VikendicaService } from '../services/vikendica.service';

@Component({
  selector: 'app-turistarezervacije',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './turistarezervacije.component.html',
  styleUrl: './turistarezervacije.component.css'
})
export class TuristarezervacijeComponent implements OnInit{
  

  ngOnInit(): void {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
    this.rezervacijaService.getTouristRezervacije(korisnicko_ime).subscribe(data=>{
      this.rezervacijePrihvacene = data;
      this.rezervacijePrihvacene.forEach(rezervacija => {
        this.vikendicaService.getVikendica(rezervacija.vikendicaVlasnik,rezervacija.vikendicaNaziv).subscribe(vikendica => {
          this.vikendicePrihvacene.push(vikendica);
        });
      });
      this.rezervacijaService.getTouristRezervacijeWaiting(korisnicko_ime).subscribe(data=>{
        this.rezervacijeWaiting = data;
        this.rezervacijeWaiting.forEach(rezervacija => {
          this.vikendicaService.getVikendica(rezervacija.vikendicaVlasnik,rezervacija.vikendicaNaziv).subscribe(vikendica => {
            this.vikendiceWaiting.push(vikendica);
          });
        });
        this.rezervacijaService.getTouristRezervacijeRejected(korisnicko_ime).subscribe(data=>{
          this.rezervacijeRejected = data;
          this.rezervacijeRejected.forEach(rezervacija => {
            this.vikendicaService.getVikendica(rezervacija.vikendicaVlasnik,rezervacija.vikendicaNaziv).subscribe(vikendica => {
              this.vikendiceRejected.push(vikendica);
            });
          });
        });
      });
    });
  }

  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private rezervacijaService = inject(RezervacijaService)
  private vikendicaService = inject(VikendicaService)

  rezervacijePrihvacene: Rezervacija[] = [];  
  rezervacijeWaiting: Rezervacija[] = [];  
  rezervacijeRejected: Rezervacija[] = [];

  vikendicaMesto: string = "";
  vikendicePrihvacene: Vikendica[] = [];
  vikendiceWaiting: Vikendica[] = [];
  vikendiceRejected: Vikendica[] = [];

  logout(){
    localStorage.removeItem("korisnik_kor_ime");
    this.router.navigate(['']);
  }


}
