import mongoose from "mongoose";

const Schema = mongoose.Schema;

const RezervacijaSchema = new Schema({
  vikendicaNaziv: { type: String, required: true },
  vikendicaVlasnik: { type: String, required: true },
  korisnik: { type: String, required: true },
  datumPocetka: { type: Date, required: true },
  datumKraja: { type: Date, required: true },
  odrasli: { type: Number, default: 1 },
  deca: { type: Number, default: 0 },
  opis: { type: String, default: "" },
  brojKartice: { type: String, default: "" },
  ukupnaCena: { type: Number, default: 0 },
  tip: { type: String, enum: ["naCekanju", "prihvacena", "odbijena"], default: "naCekanju" },
  komentar_odbijeno: { type: String, default: "" }
}, {timestamps: true});

export default mongoose.model('Rezervacija', RezervacijaSchema, 'rezervacije');
