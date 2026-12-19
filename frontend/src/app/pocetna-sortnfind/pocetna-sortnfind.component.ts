import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pocetna-sortnfind',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './pocetna-sortnfind.component.html',
  styleUrl: './pocetna-sortnfind.component.css'
})
export class PocetnaSortnfindComponent implements OnInit{
  ngOnInit(): void {
    this.VikendicaService.getAllVikendice().subscribe(data => {
      this.vikendice = data;
    });
  }
  private http = inject(HttpClient)
    private router = inject(Router)
    private userService = inject(UserService)
    private VikendicaService = inject(VikendicaService)
  
    vikendice: Vikendica[] = []
    searchNaziv: string = '';
    searchMesto: string = '';
    rezultatPretrage: Vikendica[] = [];
    sortKolona: string = 'naziv';
    sortPravac: string = 'rastuce';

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

  sortiraj() {
  this.vikendice.sort((a, b) => {
    const aVal = a.naziv.toLowerCase();
    const bVal = b.naziv.toLowerCase();

    if (this.sortKolona === 'mesto') {
      // ako je izabrano sortiranje po mestu
      return this.sortPravac === 'rastuce'
        ? a.mesto.toLowerCase().localeCompare(b.mesto.toLowerCase())
        : b.mesto.toLowerCase().localeCompare(a.mesto.toLowerCase());
    } else {
      // sortiranje po nazivu
      return this.sortPravac === 'rastuce'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
  });
}

}
