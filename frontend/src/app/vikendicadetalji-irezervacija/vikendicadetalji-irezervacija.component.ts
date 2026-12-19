import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { VikendicaService } from '../services/vikendica.service';
import { Vikendica } from '../models/vikendica';
import { Rezervacija } from '../models/rezervacija';
import { User } from '../models/user';
import { RezervacijaService } from '../services/rezervacija.service';

@Component({
  selector: 'app-vikendicadetalji-irezervacija',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './vikendicadetalji-irezervacija.component.html',
  styleUrl: './vikendicadetalji-irezervacija.component.css'
})
export class VikendicadetaljiIRezervacijaComponent implements OnInit{
  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private vikendicaService = inject(VikendicaService)
  private rezervacijaService = inject(RezervacijaService)

  vikendica: Vikendica = new Vikendica();

  rezervacija : Rezervacija = new Rezervacija();

  turista: User = new User();
  step: number = 1;
  cardType: string = '';
  newBrojKartice: string = '';

  ngOnInit(): void {
    let naziv = localStorage.getItem('vikendicaNaziv');
    let vlasnik = localStorage.getItem('vikendicaVlasnik');
    naziv = naziv==null?"":naziv;
    vlasnik = vlasnik==null?"":vlasnik;
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
    this.vikendicaService.getVikendica(vlasnik, naziv).subscribe(vikendica => {
      this.vikendica = vikendica;
      this.postaviUrlSlikaVikendice();
      this.userService.getUser(korisnicko_ime).subscribe(data => {
        this.turista = data;
      });
  })
}

  baseUrl: string = 'http://localhost:4000'
  postaviUrlSlikaVikendice(){
    this.vikendica.slike.forEach((slika, index) => {
      this.vikendica.slike[index] = this.baseUrl + "/" + slika;
    });
  }

  nazadNaIzbor(){
    localStorage.removeItem("vikendicaNaziv");
    localStorage.removeItem("vikendicaVlasnik");
    this.router.navigate(['/turistaVikendice']);
  }

  nextStep() {
  if (!this.rezervacija.datumPocetka || !this.rezervacija.datumKraja) {
    alert("Morate uneti datume!");
    return;
  }

  const datumPocetka = new Date(this.rezervacija.datumPocetka);
  const datumKraja = new Date(this.rezervacija.datumKraja);

  const danas = new Date();
  danas.setHours(0, 0, 0, 0);

  // minimalno dozvoljen datum početka = sutra
  const sutra = new Date(danas);
  sutra.setDate(sutra.getDate() + 1);

  if (datumPocetka < sutra) {
    alert("Datum početka mora biti najmanje sutra!");
    return;
  }

  if (datumKraja <= datumPocetka) {
    alert("Datum kraja mora biti posle datuma početka!");
    return;
  }
  // Provera vremena početka ≥ 14:00
  if (datumPocetka.getHours() < 14) {
    alert("Vreme početka mora biti nakon 14:00 (2 PM)!");
    return;
  }

  // Provera vremena kraja ≤ 10:00
  if (datumKraja.getHours() > 10 || (datumKraja.getHours() === 10 && datumKraja.getMinutes() > 0)) {
    alert("Vreme kraja mora biti pre 10:00 (10 AM)!");
    return;
  }

  this.updateCena();
  this.step = 2;
}

prevStep() {
  this.step = 1;
}

// funkcija koja računa ukupnu cenu po noćima
updateCena() {
  const pocetak = new Date(this.rezervacija.datumPocetka);
  const kraj = new Date(this.rezervacija.datumKraja);

  let ukupno = 0;
  let date = new Date(pocetak);

  while (date < kraj) { // svaka iteracija = jedna noć
    // tražimo dodatnu cenu
    const dodatna = this.vikendica.cenovnik.find(c => {
      const start = new Date(date.getFullYear(), c.pocetak_mesec - 1, c.pocetak_dan);
      const end = new Date(date.getFullYear(), c.kraj_mesec - 1, c.kraj_dan);
      return c.tip === 'dodatna' && date >= start && date <= end;
    });

    if (dodatna) {
      ukupno += dodatna.cena;
    } else {
      // tražimo fiksnu cenu
      const fiksna = this.vikendica.cenovnik.find(c => {
        const start = new Date(date.getFullYear(), c.pocetak_mesec - 1, c.pocetak_dan);
        const end = new Date(date.getFullYear(), c.kraj_mesec - 1, c.kraj_dan);
        return c.tip === 'fiksna' && date >= start && date <= end;
      });

      if (fiksna) {
        ukupno += fiksna.cena;
      } else {
        ukupno += 0; // opcionalno: cena nije definisana
      }
    }

    // idemo na sledeću noć
    date.setDate(date.getDate() + 1);
  }

  this.rezervacija.ukupnaCena = ukupno;
}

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

submitRezervacija() {
  this.rezervacija.vikendicaNaziv = this.vikendica.naziv;
  this.rezervacija.vikendicaVlasnik = this.vikendica.vlasnik;
  this.rezervacija.korisnik = this.turista.kor_ime;
  this.rezervacija.tip = "naCekanju";
  this.rezervacija.komentar_odbijeno = "";
  if(this.newBrojKartice!=""){
    this.validateCardNumber(this.newBrojKartice);
    if(this.cardType==''){
      alert("Neispravan broj kartice!");
      return;
    }else{
      this.rezervacija.brojKartice = this.newBrojKartice;
    }
  }else{
    this.rezervacija.brojKartice = this.turista.kreditna_kartica;
  }

  this.rezervacijaService.createRezervacija(this.rezervacija).subscribe(message => {
    alert(message);
  });
}

}
