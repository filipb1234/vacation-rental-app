import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CenaPeriodSchema = new Schema({
  pocetak_mesec: { type: Number, required: true }, // 1 - 12
  pocetak_dan: { type: Number, required: true },   // 1 - 31
  kraj_mesec: { type: Number, required: true },
  kraj_dan: { type: Number, required: true },
  cena: { type: Number, required: true },
  tip: { type: String, required: true }
});

let Vikendica = new Schema({
  vlasnik: { type: String, required: true },
  naziv: { type: String, required: true },
  mesto: { type: String, required: true },
  usluge: { type: String },
  cenovnik: { type: [CenaPeriodSchema], default: [] },
  kontakt_telefon: { type: String },
  geografska_sirina: { type: String },
  geografska_duzina: { type: String },
  slike: { type: [String], default: [] }
});

export default mongoose.model('Vikendica', Vikendica, 'vikendice');
