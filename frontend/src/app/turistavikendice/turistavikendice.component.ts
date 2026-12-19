import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Vikendica } from '../models/vikendica';
import { VikendicaService } from '../services/vikendica.service';

@Component({
  selector: 'app-turistavikendice',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './turistavikendice.component.html',
  styleUrl: './turistavikendice.component.css'
})
export class TuristavikendiceComponent implements OnInit{
  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private VikendicaService = inject(VikendicaService)

  vikendice: Vikendica[] = []
  searchNaziv: string = '';
  searchMesto: string = '';
  rezultatPretrage: Vikendica[] = [];

  ngOnInit() {
    this.VikendicaService.getAllVikendice().subscribe(vikendice => {
      this.vikendice = vikendice;
    });
  }

  otvoriDetalje(vikendica: Vikendica) {
    // Čuvamo naziv i vlasnika u localStorage
  localStorage.setItem('vikendicaNaziv', vikendica.naziv);
  localStorage.setItem('vikendicaVlasnik', vikendica.vlasnik);

  // Navigacija na komponentu detalja
  this.router.navigate(['/vikendicaDetaljiIRezervacija']);
  }

  pretrazi(){
    this.rezultatPretrage = this.vikendice.filter(v => {
      const matchNaziv = this.searchNaziv 
        ? v.naziv.toLowerCase() === this.searchNaziv.toLowerCase() 
        : true;

      const matchMesto = this.searchMesto 
        ? v.mesto.toLowerCase() === this.searchMesto.toLowerCase() 
        : true;

      return matchNaziv && matchMesto;
    });

  }
  logout(){
    localStorage.removeItem("korisnik_kor_ime");
    this.router.navigate(['']);
  }

}
