import express from 'express'
import fs from 'fs';
import path from 'path';
import Vikendica from '../models/vikendica';

export class VikendicaController{

    getMyVikendice = (req: express.Request, res: express.Response) => {

        const korisnicko_ime = req.query.vlasnik as string;
        Vikendica.find({ vlasnik: korisnicko_ime }).then(vikendice => {
            res.json(vikendice);
        }).catch(err => {
            console.log(err);
        });
    }

    getAllVikendice = (req: express.Request, res: express.Response) => {
        Vikendica.find().then(vikendice => {
            res.json(vikendice);
        }).catch(err => {
            console.log(err);
        });
    }

    getVikendica = (req: express.Request, res: express.Response) => {
        const vlasnik = req.query.vlasnik as string;
        const naziv = req.query.naziv as string;
        Vikendica.findOne({ 'vlasnik': vlasnik, 'naziv': naziv }).then(vikendica => {
            res.json(vikendica);
        }).catch(err => {
            console.log(err);
        });
    }

    azurirajPolje = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv, polje, nova_vrednost } = req.body;
        Vikendica.updateOne({ 'vlasnik': vlasnik, 'naziv': naziv }, { [polje]: nova_vrednost }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }

    obrisiCenu = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv, cena } = req.body;
        Vikendica.updateOne({ 'vlasnik': vlasnik, 'naziv': naziv }, { $pull: { 'cenovnik': cena } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }
    dodajDodatnuCenu = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv, cena } = req.body;
        Vikendica.updateOne({ 'vlasnik': vlasnik, 'naziv': naziv }, { $push: { 'cenovnik': cena } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }

    deleteVikendica = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv } = req.body;
        Vikendica.deleteOne({ 'vlasnik': vlasnik, 'naziv': naziv }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }

    deleteSlika = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv, slika } = req.body;
        Vikendica.updateOne({ 'vlasnik': vlasnik, 'naziv': naziv }, { $pull: { 'slike': slika } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }

    dodajNoveSlike = (req: express.Request, res: express.Response) => {
        const { vlasnik, naziv, slike } = req.body;

        let imagePaths: string[] = [];

            if (slike && slike.length > 0) {
                slike.forEach((slika:string) => {
                    if (slika && slika.startsWith('data:image/')) {
                        const base64Data = slika.replace(/^data:image\/\w+;base64,/, '');
                        const buffer = Buffer.from(base64Data, 'base64');

                        const fileName = `${Date.now()}.jpg`;
                        const imagePath = path.join('uploads', fileName);

                        fs.writeFileSync(path.join(__dirname, '..', '..', imagePath), buffer);

                        imagePaths.push(imagePath);
                    }
                });
            } else {
                // Ako nema slika, ubaci default
                imagePaths.push('uploads/default.jpg');
            }
        Vikendica.updateOne({ 'vlasnik': vlasnik, 'naziv': naziv }, { $push: { 'slike': { $each: imagePaths } } }).then(result => {
            res.json(true);
        }).catch(err => {
            console.log(err);
            res.json(false);
        });
    }

    uploadVikendica = async (req: express.Request, res: express.Response) => {
        try {
            const { vlasnik,naziv, mesto, usluge, kontakt_telefon, geografska_sirina, geografska_duzina, cenovnik, slike } = req.body;

            let imagePaths: string[] = [];

            if (slike && slike.length > 0) {
                slike.forEach((slika:string) => {
                    if (slika && slika.startsWith('data:image/')) {
                        const base64Data = slika.replace(/^data:image\/\w+;base64,/, '');
                        const buffer = Buffer.from(base64Data, 'base64');

                        const fileName = `${Date.now()}.jpg`;
                        const imagePath = path.join('uploads', fileName);

                        fs.writeFileSync(path.join(__dirname, '..', '..', imagePath), buffer);

                        imagePaths.push(imagePath);
                    }
                });
            } else {
                // Ako nema slika, ubaci default
                imagePaths.push('uploads/default.jpg');
            }

            const newVikendica = new Vikendica({
                vlasnik,
                naziv,
                mesto,
                usluge,
                kontakt_telefon,
                geografska_sirina,
                geografska_duzina,
                cenovnik,
                slike: imagePaths // sada je niz putanja
            });

            await newVikendica.save();
            res.json(true);

        } catch (error) {
            res.json(false);
        }

    }
}