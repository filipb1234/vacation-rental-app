import express from 'express'
import fs from 'fs';
import path from 'path';
import Vikendica from '../models/vikendica';
import Rezervacija from '../models/rezervacija';

export class RezervacijaController{

   createReservation = async (req: express.Request, res: express.Response) => {
    try {
        const { vikendicaNaziv, vikendicaVlasnik, korisnik, datumPocetka, datumKraja, odrasli, deca, brojKartice, opis, ukupnaCena, tip, komentar_odbijeno } = req.body;

        // Provera da li postoji rezervacija u istom periodu
        const konflikt = await Rezervacija.findOne({
            vikendicaNaziv,
            vikendicaVlasnik,
            datumPocetka: { $lt: new Date(datumKraja) },
            datumKraja: { $gt: new Date(datumPocetka) },
            tip: { $ne: "odbijena" }
        });

        if (konflikt) {
             res.json('Postoji rezervacija u tom periodu!');
             return;
        }

        const novaRezervacija = new Rezervacija({
            vikendicaNaziv,
            vikendicaVlasnik,
            korisnik,
            datumPocetka,
            datumKraja,
            odrasli,
            deca,
            brojKartice,
            opis,
            ukupnaCena,
            tip,
            komentar_odbijeno
        });

        await novaRezervacija.save();
        res.json('Rezervacija kreirana, na čekanju da se odobri');
    } catch (err: any) {
        res.json(`Greška prilikom kreiranja rezervacije: ${err.message}`);
    }
}

getMyRezervacije = (req: express.Request, res: express.Response) => {

        const korisnicko_ime = req.params.username
        Rezervacija.find({ 'vikendicaVlasnik': korisnicko_ime }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
        });
    }

getAllRezervacije = (req: express.Request, res: express.Response) => {
    Rezervacija.find({}).then(rezervacije => {
        res.json(rezervacije);
    }).catch(err => {
        console.log(err);
    });
}

getTouristRezervacijeWaiting = (req: express.Request, res: express.Response) => {

        const korisnicko_ime = req.params.username
        Rezervacija.find({ 'korisnik': korisnicko_ime, 'tip': 'naCekanju' }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
        });
    }

getTouristRezervacijeRejected = (req: express.Request, res: express.Response) => {

        const korisnicko_ime = req.params.username
        Rezervacija.find({ 'korisnik': korisnicko_ime, 'tip': 'odbijena' }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
        });
    }

getTouristRezervacije = (req: express.Request, res: express.Response) => {

        const korisnicko_ime = req.params.username
        Rezervacija.find({ 'korisnik': korisnicko_ime, 'tip': 'prihvacena' }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
        });
    }

approveRezervacija = (req: express.Request, res: express.Response) => {

        const { vikendicaNaziv, vikendicaVlasnik, korisnik, datumPocetka, datumKraja } = req.body;
        Rezervacija.updateOne({'vikendicaNaziv': vikendicaNaziv, 'vikendicaVlasnik': vikendicaVlasnik, 'korisnik': korisnik, 'datumPocetka': datumPocetka, 'datumKraja': datumKraja }, { $set: { 'tip': 'prihvacena' } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
        });
    }

rejectRezervacija = (req: express.Request, res: express.Response) => {

        const { vikendicaNaziv, vikendicaVlasnik, korisnik, datumPocetka, datumKraja, komentar_odbijeno } = req.body;
        Rezervacija.updateOne({'vikendicaNaziv': vikendicaNaziv, 'vikendicaVlasnik': vikendicaVlasnik, 'korisnik': korisnik, 'datumPocetka': datumPocetka, 'datumKraja': datumKraja }, { $set: { 'tip': 'odbijena', 'komentar_odbijeno': komentar_odbijeno } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
        });
    }

}


