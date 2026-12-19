import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { PocetnaOpsteInformacijeComponent } from './pocetna-opste-informacije/pocetna-opste-informacije.component';
import { PocetnaSortnfindComponent } from './pocetna-sortnfind/pocetna-sortnfind.component';
import { AdminComponent } from './admin/admin.component';
import { AdminAktivniComponent } from './admin-aktivni/admin-aktivni.component';
import { VlasnikopsteComponent } from './vlasnikopste/vlasnikopste.component';
import { TuristaopsteComponent } from './turistaopste/turistaopste.component';
import { VlasnikrezervacijeComponent } from './vlasnikrezervacije/vlasnikrezervacije.component';
import { VlasnikvikendiceComponent } from './vlasnikvikendice/vlasnikvikendice.component';
import { TuristavikendiceComponent } from './turistavikendice/turistavikendice.component';
import { TuristarezervacijeComponent } from './turistarezervacije/turistarezervacije.component';
import { PromenaLozinkeComponent } from './promena-lozinke/promena-lozinke.component';
import { VikendicadetaljiIRezervacijaComponent } from './vikendicadetalji-irezervacija/vikendicadetalji-irezervacija.component';

export const routes: Routes = [
    {path: "", component: LoginComponent},
    {path: "adminLogin", component: AdminLoginComponent},
    {path: "pocetnaOpsteInformacije", component: PocetnaOpsteInformacijeComponent},
    {path: "pocetnaPretragaISortiranje", component: PocetnaSortnfindComponent},
    {path: "admin", component: AdminComponent},
    {path: "adminaktivni", component: AdminAktivniComponent},
    {path:"vlasnik", component:VlasnikopsteComponent},
    {path:"turista", component:TuristaopsteComponent},
    {path:"vlasnikRezervacije", component:VlasnikrezervacijeComponent},
    {path:"vlasnikVikendice", component:VlasnikvikendiceComponent},
    {path: "turistaVikendice", component: TuristavikendiceComponent},
    {path: "turistaRezervacije", component: TuristarezervacijeComponent},
    {path: "promenaLozinke", component: PromenaLozinkeComponent},
    {path: "vikendicaDetaljiIRezervacija", component: VikendicadetaljiIRezervacijaComponent}
];
