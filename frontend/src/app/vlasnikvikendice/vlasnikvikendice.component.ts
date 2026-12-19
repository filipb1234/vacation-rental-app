import { Component, inject, OnInit } from '@angular/core';
import { CenaPeriod } from '../models/cenaPeriod';
import { Vikendica } from '../models/vikendica';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../services/user.service';
import { VikendicaService } from '../services/vikendica.service';
import { SafePipe } from '../pipes/safe.pipe';

@Component({
  selector: 'app-vlasnikvikendice',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule,SafePipe],
  templateUrl: './vlasnikvikendice.component.html',
  styleUrl: './vlasnikvikendice.component.css'
})
export class VlasnikvikendiceComponent implements OnInit{


  ngOnInit(): void {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
    this.vikendicaService.getMyVikendice(korisnicko_ime).subscribe(
      vikendice => {
        this.mojeVikendice = vikendice;
        this.postaviUrlSlikaVikendice();
      });
  }

  baseUrl: string = 'http://localhost:4000'
  postaviUrlSlikaVikendice(){
    this.mojeVikendice.forEach(vikendica => {
      vikendica.slike.forEach((slika, index) => {
        vikendica.slike[index] = this.baseUrl + "/" + slika;
      });
    });
  }

  vratiOriginalnoImeSlike(slikaSaUrl: string): string {
  const prefix = this.baseUrl + '/';
  if (slikaSaUrl.startsWith(prefix)) {
    return slikaSaUrl.substring(prefix.length);
  }
  return slikaSaUrl; // ako ne počinje sa baseUrl, vraća nepromenjeno
}

  private http = inject(HttpClient)
  private router = inject(Router)
  private userService = inject(UserService)
  private vikendicaService = inject(VikendicaService)


  mojeVikendice: Vikendica[] = [];
  vikendica: Vikendica = new Vikendica();

  // fiksne cene
  zimaCena: number = 0;
  letoCena: number = 0;

  selectedFileBase64: string | null = null;
  errorMessage: string | null = null;

  // pomoćno polje za novu dodatnu cenu
  novaCena: CenaPeriod = new CenaPeriod();

  prikaziDodatnuCenu: boolean = false;

  showForm: boolean = false;
  selektovanaVikendicanaziv: string = '';

  // polja za unos
  newNaziv: string = '';
  newMesto: string = '';
  newUsluge: string = '';
  newKontaktTelefon: string = '';
  noveSlike: string[] = [];

  prikaziFormu(naziv: string) {
  this.showForm = true;
  this.selektovanaVikendicanaziv = naziv;

  // forma je prazna, korisnik unosi šta želi
  this.newNaziv = '';
  this.newMesto = '';
  this.newUsluge = '';
  this.newKontaktTelefon = '';
}

zatvoriFormu() {
  this.showForm = false;
  this.selektovanaVikendicanaziv = '';
  this.newNaziv = '';
  this.newMesto = '';
  this.newUsluge = '';
  this.newKontaktTelefon = '';
}

azurirajPolje(polje:string, nova_vrednost:string){
  let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
  korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
  if(korisnicko_ime=="" || this.selektovanaVikendicanaziv==""){
    alert("Niste dobro uneli podatke.");
    return;
  }
  if(nova_vrednost==""){
    alert("Niste uneli novu vrednost.");
    return;
  }
  this.vikendicaService.azurirajPolje(korisnicko_ime,this.selektovanaVikendicanaziv,polje,nova_vrednost).subscribe(
    bool => {
      if(bool){
        alert("Uspešno ste ažurirali polje.");
        if(polje=="naziv"){
          this.selektovanaVikendicanaziv = nova_vrednost;
        }
        this.ngOnInit();
      } else {
        alert("Došlo je do greške prilikom ažuriranja polja.");
      }
    }
  )
}

  meseci = [
    { value: 1, naziv: 'Januar' },
    { value: 2, naziv: 'Februar' },
    { value: 3, naziv: 'Mart' },
    { value: 4, naziv: 'April' },
    { value: 5, naziv: 'Maj' },
    { value: 6, naziv: 'Jun' },
    { value: 7, naziv: 'Jul' },
    { value: 8, naziv: 'Avgust' },
    { value: 9, naziv: 'Septembar' },
    { value: 10, naziv: 'Oktobar' },
    { value: 11, naziv: 'Novembar' },
    { value: 12, naziv: 'Decembar' },
  ];

  dani(mesec: number): number[] {
    const maxDani = [31,28,31,30,31,30,31,31,30,31,30,31];
    return Array.from({length: maxDani[mesec-1]}, (_, i) => i+1);
  }

  dodajDodatniPeriodKlik() {
    this.prikaziDodatnuCenu = true;
  }

  obrisiVikendicu(vlasnik:string,naziv:string){
    this.vikendicaService.deleteVikendica(vlasnik,naziv).subscribe(
      bool => {
        if(bool){
          alert("Vikendica je uspešno obrisana.");
          this.ngOnInit();
        } else {
          alert("Došlo je do greške prilikom brisanja vikendice.");
        }
      }
    )
  }

  obrisiSliku(naziv: string, slika: string) {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime == null ? "" : korisnicko_ime;
    if (korisnicko_ime == "" || naziv == "" || slika == "") {
      alert("Niste dobro uneli podatke.");
      return;
    }

    let slikaUbazi = this.vratiOriginalnoImeSlike(slika);
    this.vikendicaService.obrisiSliku(korisnicko_ime, naziv, slikaUbazi).subscribe(
      bool => {
        if (bool) {
          alert("Uspešno ste obrisali sliku.");
          this.ngOnInit();
        } else {
          alert("Došlo je do greške prilikom brisanja slike.");
        }
      }
    );
  }

  validnaNovaCena(): boolean {
    return (
      this.novaCena.pocetak_mesec != null &&
      this.novaCena.pocetak_dan != null &&
      this.novaCena.kraj_mesec != null &&
      this.novaCena.kraj_dan != null &&
      this.novaCena.cena != null &&
      this.novaCena.cena > 0
    );
  }
  dodajDodatnuCenuUpdate(naziv:string, novaCena:CenaPeriod) {
    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime

    if (!this.validnaNovaCena()) {
      alert('niste dobro uneli novu cenu');
      return;
    }
    else {
      this.novaCena.tip = "dodatna";
      this.vikendicaService.dodajDodatnuCenu(korisnicko_ime,naziv,novaCena).subscribe(
        bool => {
          if(bool){
            alert("Uspešno ste dodali dodatnu cenu.");
            this.ngOnInit();
          } else {
            alert("Došlo je do greške prilikom dodavanja dodatne cene.");
          }
        }
      );
      this.novaCena = new CenaPeriod();
    }
  }

  obrisiCenu(naziv:string, c:CenaPeriod){
      let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
      korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime
      if(korisnicko_ime=="" || naziv==""){
          alert("Niste dobro uneli podatke.");
          return;
      }
      this.vikendicaService.obrisiCenu(korisnicko_ime,naziv,c).subscribe(
          bool => {
              if(bool){
                  alert("Uspešno ste obrisali cenu.");
                  this.ngOnInit();
              } else {
                  alert("Došlo je do greške prilikom brisanja cene.");
              }
          }
      )
  }

  dodajDodatnuCenu() {
    if (!this.validnaNovaCena()) {
      alert('niste dobro uneli novu cenu');
      return;
    }
    else {
      this.novaCena.tip = "dodatna";
      this.vikendica.cenovnik.push({...this.novaCena});
      alert('Dodatni period je uspešno dodat.');
      this.novaCena = new CenaPeriod();
    }
  }

  obrisiPeriod(index: number) {
    this.vikendica.cenovnik.splice(index, 1);
  }

 convertFileToBase64(file: File): void {
  const reader = new FileReader();
  reader.onload = () => {
    this.vikendica.slike.push(reader.result as string);
  };
  reader.onerror = () => {
    this.errorMessage = 'Greška pri učitavanju slike.';
  };
  reader.readAsDataURL(file);
}

onFileSelected(event: any) {
  const files: FileList = event.target.files;
  if (files && files.length > 0) {
    Array.from(files).forEach(file => {
      this.convertFileToBase64(file);
    });
  }
}

onFilesSelected(event: any) {
  const files: FileList = event.target.files;
  if (files && files.length > 0) {
    Array.from(files).forEach(file => {
      this.convertFileToBase64New(file);
    });
  }
}

convertFileToBase64New(file: File): void {
  const reader = new FileReader();
  reader.onload = () => {
    this.noveSlike.push(reader.result as string);
  };
  reader.onerror = () => {
    this.errorMessage = 'Greška pri učitavanju slike.';
  };
  reader.readAsDataURL(file);
}

dodajDodatneSlike(naziv:string){
  let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
  korisnicko_ime = korisnicko_ime==null?"":korisnicko_ime

  if (this.noveSlike.length === 0) {
    alert("Niste dodali nove slike.");
    return;
  }

  this.vikendicaService.dodajDodatneSlike(korisnicko_ime, naziv, this.noveSlike).subscribe(
    bool => {
      if (bool) {
        alert("Uspešno ste dodali nove slike.");
        this.noveSlike = [];
        this.ngOnInit();
      } else {
        alert("Došlo je do greške prilikom dodavanja slika.");
      }
    }
  );
  this.noveSlike = [];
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

  ucitajSlike(event: any) {
    const files = event.target.files;
    for (let file of files) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.vikendica.slike.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }

  getOsmUrl(latStr: string, lngStr: string): string {
  const lat = parseFloat(latStr);
  const lng = parseFloat(lngStr);

  const delta = 0.01; // veličina bbox oko lokacije
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}&layer=mapnik`;
}


  dodajVikendicu() {

    let korisnicko_ime = localStorage.getItem("korisnik_kor_ime");
    
    if (this.vikendica.naziv === "" || this.vikendica.mesto === "" || this.vikendica.usluge === "" ||
        this.vikendica.kontakt_telefon === "" || this.vikendica.geografska_sirina === "" || this.vikendica.geografska_duzina === "" ||
        this.zimaCena <= 0 || this.letoCena <= 0) {
      alert("Molimo popunite sva obavezna polja i unesite validne cene za zimu i leto.");
      return;
    }

    // Dodavanje fiksnih cena u cenovnik
    this.vikendica.cenovnik.push(
      { pocetak_mesec: 1, pocetak_dan: 1, kraj_mesec: 4, kraj_dan: 30, cena: this.zimaCena, tip: "fiksna" },
      { pocetak_mesec: 9, pocetak_dan: 1, kraj_mesec: 12, kraj_dan: 31, cena: this.zimaCena, tip: "fiksna" },
      { pocetak_mesec: 5, pocetak_dan: 1, kraj_mesec: 8, kraj_dan: 31, cena: this.letoCena, tip: "fiksna" }
    );

    this.vikendica.vlasnik = korisnicko_ime ? korisnicko_ime : "";
    const geoLongitudeRegex = /^-?(?:1[0-7]\d|0?\d{1,2}|180)(?:\.\d{1,4})?$/;
    const geoLatitudeRegex = /^-?(?:[0-8]?\d(?:\.\d{1,4})?|90(?:\.0{1,4})?)$/;

    if(!geoLatitudeRegex.test(this.vikendica.geografska_sirina) || !geoLongitudeRegex.test(this.vikendica.geografska_duzina)){
      alert("Unesite validne geografske koordinate.");
      return;
    }

    this.vikendicaService.uploadVikendica(this.vikendica).subscribe(
      bool => {
        if (bool) {
          alert("Vikendica je uspešno dodata.");
          this.ngOnInit();
        } else {
          alert("Došlo je do greške prilikom dodavanja vikendice.");
        }
      }
    )



    
  }

  logout(){
    localStorage.removeItem("korisnik_kor_ime");
    this.router.navigate(['']);
  }

}
