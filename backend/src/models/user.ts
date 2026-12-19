import mongoose from "mongoose";

const Schema = mongoose.Schema;

let User = new Schema({
    kor_ime: {
        type: String
    },
    lozinka: {
        type: String
    },
    ime: {
        type: String
    },
    prezime: {
        type: String
    },
    pol: {
        type: String
    },
    adresa: {
        type: String
    },
    kontakt_telefon: {
        type: String
    },
    imejl: {
      type: String
    },
    kreditna_kartica: {
      type: String
    },
    slika: {
      type: String
    },
    tip: {
      type: String
    },
    aktivan: {
        type: Boolean
    },
    blokiran: {
        type: Boolean
    }

})

export default mongoose.model('User',User,'korisnici');