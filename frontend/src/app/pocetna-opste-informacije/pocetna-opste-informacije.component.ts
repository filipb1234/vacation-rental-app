import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { VikendicaService } from '../services/vikendica.service';
import { Rezervacija } from '../models/rezervacija';
import { RezervacijaService } from '../services/rezervacija.service';

@Component({
  selector: 'app-pocetna-opste-informacije',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './pocetna-opste-informacije.component.html',
  styleUrl: './pocetna-opste-informacije.component.css'
})
export class PocetnaOpsteInformacijeComponent implements OnInit{
  ngOnInit(): void {
    this.VikendicaService.getAllVikendice().subscribe(data => {
      this.brojVikendica = data.length;
      this.userService.getTourists().subscribe(data => {
        this.brojTurista = data.length;
        this.userService.getVlasnici().subscribe(data => {
          this.brojVlasnika = data.length;
          this.rezervacijeService.getAllRezervacije().subscribe(data => {
            this.rezervacije = data;
            const now = new Date();
            const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
            const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

            this.rezervacijeUOvomDanu = this.rezervacije.filter(r => r.createdAt && new Date(r.createdAt) >= oneDayAgo).length;
            this.rezervacijeUOvojNedelji = this.rezervacije.filter(r => r.createdAt && new Date(r.createdAt) >= sevenDaysAgo).length;
            this.rezervacijeUOvomMesecu = this.rezervacije.filter(r => r.createdAt && new Date(r.createdAt) >= thirtyDaysAgo).length;

          });
        });
      });
    });
  }

  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private VikendicaService = inject(VikendicaService)
  private rezervacijeService = inject(RezervacijaService)
  brojVikendica: number = 0;
  brojVlasnika: number = 0;
  brojTurista: number = 0;

  rezervacije: Rezervacija[] = [];

  rezervacijeUOvomDanu: number = 0;
  rezervacijeUOvojNedelji: number = 0;
  rezervacijeUOvomMesecu: number = 0;

}
