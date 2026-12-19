import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { RezervacijaService } from '../services/rezervacija.service';
import { Rezervacija } from '../models/rezervacija';

@Component({
  selector: 'app-vlasnikrezervacije',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './vlasnikrezervacije.component.html',
  styleUrl: './vlasnikrezervacije.component.css'
})
export class VlasnikrezervacijeComponent implements OnInit{

  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private rezervacijaService = inject(RezervacijaService)

  rezervacije: Rezervacija[] = [];

  komentar_odbijeno: string = "";

  ngOnInit(): void {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
    this.rezervacijaService.getMyRezervacije(korisnicko_ime).subscribe(data=>{
      this.rezervacije = data;
      this.rezervacije.sort((a, b) => {
        const dateA = new Date(a.datumPocetka).getTime();
        const dateB = new Date(b.datumPocetka).getTime();
        return dateA - dateB; // rastuće: od najskorijeg ka najdaljem
      });
    });
  }

  potvrdi(rezervacija: Rezervacija){
    let datumPocetka = new Date(rezervacija.datumPocetka);
    let datumKraja = new Date(rezervacija.datumKraja);
    this.rezervacijaService.approveRezervacija(rezervacija.vikendicaNaziv, rezervacija.vikendicaVlasnik, rezervacija.korisnik, datumPocetka, datumKraja).subscribe(data=>{
      if(data){
        alert("Rezervacija je odobrena");
        this.ngOnInit();
      }else{
        alert("Doslo je do greske");
      }
    });
  }

  odbij(rezervacija: Rezervacija){
    let datumPocetka = new Date(rezervacija.datumPocetka);
    let datumKraja = new Date(rezervacija.datumKraja);
    if(this.komentar_odbijeno==""){
      alert("morate uneti zasto ste odbili rezervaciju")
      return;
    }
    this.rezervacijaService.rejectRezervacija(rezervacija.vikendicaNaziv, rezervacija.vikendicaVlasnik, rezervacija.korisnik, datumPocetka, datumKraja,this.komentar_odbijeno).subscribe(data=>{
      if(data){
        alert("Rezervacija je odbijena");
        this.ngOnInit();
      }else{
        alert("Doslo je do greske");
      }
    });
  }

  get imaNaCekanju(): boolean {
  return this.rezervacije?.some(r => r.tip === 'naCekanju') ?? false;
}

logout(){
  localStorage.removeItem("korisnik_kor_ime");
  this.router.navigate(['']);
}


}
