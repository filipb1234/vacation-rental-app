import express from 'express'
import User from '../models/user'
import fs from 'fs';
import path from 'path';
import CryptoJS from "crypto-js";

import rejectedUser from '../models/rejectedUser';
export class UserController{

    login = (req:express.Request, res:express.Response)=>{
        let username = req.body.username;
        User.findOne({ 'kor_ime': username}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    register = async (req:express.Request, res:express.Response)=>{
        try{
            const { kor_ime, lozinka, ime, prezime, pol, adresa, kontakt_telefon, imejl, kreditna_kartica, tip, slika} = req.body;
            

            const passwordRegex = /^(?=[a-zA-Z])(?=(?:.*[A-Z]){1})(?=(?:.*[a-z]){3})(?=(?:.*\d){1})(?=(?:.*[\W_]){1})[a-zA-Z\d\W_]{6,10}$/;
            const emailRegex = /^[^\s@]+@gmail\.(com|rs)$/;
            const dinersRegex = /^(300|301|302|303|36|38)\d{12}$/;
            const masterCardRegex = /^(51|52|53|54|55)\d{14}$/;
            const visaRegex = /^(4539|4556|4916|4532|4929|4485|4716)\d{12}$/;
            const key = "filipPIAkljuc"; // mora biti isti kao na frontendu
            const decrypted = CryptoJS.AES.decrypt(lozinka, key);
            const originalPassword = decrypted.toString(CryptoJS.enc.Utf8);

            if (!originalPassword) {
               res.json({ message: "Neuspešna dekripcija lozinke." });
               return;
            }

            // Validacija email-a
            if (!emailRegex.test(imejl)) {
               res.json({ message: "Email nije validan. Dozvoljeni su samo @gmail.com i @gmail.rs." });
               return;
            }

            if (!passwordRegex.test(originalPassword)) {
               res.json({ message: "Lozinka nije u validnom formatu." });
               return;
            }

            // Validacija kartice (Visa, MasterCard, Diners)
            if (!(dinersRegex.test(kreditna_kartica) || masterCardRegex.test(kreditna_kartica) || visaRegex.test(kreditna_kartica))) {
               res.json({ message: "Kreditna kartica nije validna (dozvoljene su samo Diners, MasterCard i Visa)." });
               return;
            }
           
            const existingUser = await User.findOne({ kor_ime });
            if (existingUser) {
                res.json({ message: 'Korisnik sa tim korisničkim imenom već postoji' });
                return;
            }

            //Provera rejectedUser mejl
            const rejectedByEmail = await rejectedUser.findOne({ imejl });
            if (rejectedByEmail) {
                res.json({ message: 'Takav mejl već postoji u odbijenim zahtevima' });
                return;
            }

            //Provera rejectedUser korisničko ime
            const rejectedByUsername = await rejectedUser.findOne({ kor_ime });
            if (rejectedByUsername) {
                res.json({ message: 'Takvo korisničko ime je već odbijeno' });
                return;
            }


            
            let imagePath = 'uploads/default.jpg';

            if (slika && slika.startsWith('data:image/')) {
            // ukloni prefix i dekodiraj base64
            const base64Data = slika.replace(/^data:image\/\w+;base64,/, '');
            const buffer = Buffer.from(base64Data, 'base64');

            // napravi jedinstveno ime fajla
            const fileName = `${Date.now()}.jpg`;
            imagePath = path.join('uploads', fileName);

            // snimi fajl u 'uploads' folder
            fs.writeFileSync(path.join(__dirname, '..','..', imagePath), buffer);
            }

            const newUser = new User({
                kor_ime,
                lozinka,
                ime,
                prezime,
                pol,
                adresa,
                kontakt_telefon,
                imejl,
                kreditna_kartica,
                slika: imagePath,
                tip,
                aktivan: false,
                blokiran:false
                
            });

            await newUser.save();
            res.json({message:'Korisnik uspešno registrovan', user:newUser});
        } catch(error){
            res.json({message:'Greška pri registraciji korisnika',error});
        }
    }

    adminLogin = (req:express.Request,res:express.Response)=>{
        let username = req.body.username;
        User.findOne({ 'kor_ime': username}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    getRequests = (req:express.Request,res:express.Response)=>{
        
        User.find({aktivan: false}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    adminBlockUser = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.body.kor_ime as string;
        User.updateOne({'kor_ime':kor_ime},{$set:{'blokiran':true}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            res.json(false)
        })
    }

    adminUnblockUser = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.body.kor_ime as string;
        User.updateOne({'kor_ime':kor_ime},{$set:{'blokiran':false}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            res.json(false)
        })
    }

    acceptUser = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.body.kor_ime;
        
        
        User.updateOne({'kor_ime':kor_ime},{$set:{'aktivan':true}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            res.json(false)
        })
    }

    getUser = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.params.username;
        User.findOne({'kor_ime':kor_ime}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    getUserPassword = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.params.username;
        User.findOne({'kor_ime':kor_ime}).then(user=>{
            if(user) {
                res.json(user.lozinka)
            } else {
                res.json('')
            }
        }).catch(err=>{
            console.log(err)
        })
    }

    updateIme = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let ime = req.body.ime

        User.updateOne({'kor_ime':username},{$set:{'ime':ime}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    
    }

    updateLozinka = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let lozinka = req.body.lozinka

        User.updateOne({'kor_ime':username},{$set:{'lozinka':lozinka}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    }

    updatePrezime = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let prezime = req.body.prezime

        User.updateOne({'kor_ime':username},{$set:{'prezime':prezime}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    
    }

    

    updateImejl = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let imejl = req.body.imejl

        User.updateOne({'kor_ime':username},{$set:{'imejl':imejl}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    
    }

    updateAdresa = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let adresa = req.body.adresa

        User.updateOne({'kor_ime':username},{$set:{'adresa':adresa}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    
    }

    updateKontaktTelefon = (req:express.Request,res:express.Response)=>{
        let username = req.body.username
        let kontakttelefon = req.body.kontakttelefon

        User.updateOne({'kor_ime':username},{$set:{'kontakt_telefon':kontakttelefon}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            console.log(err)
        })
    
    }

    rejectUser = (req:express.Request,res:express.Response)=>{
        let kor_ime = req.body.kor_ime;
        let imejl = req.body.imejl
        

        let user = {
            kor_ime:kor_ime,
            imejl:imejl,
        }
        
        new rejectedUser(user).save().then(ok=>{
            User.deleteOne({'kor_ime':kor_ime}).then(ok=>{
                res.json(true)
            }).catch(err=>{
                res.json(false)
            })
        }).catch(err=>{
            res.json(false)
        })
    }

    getAllTourists= (req:express.Request,res:express.Response)=>{
        
        User.find({'tip':"turista"}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    getAllVlasnici= (req:express.Request,res:express.Response)=>{
        
        User.find({'tip':"vlasnik"}).then(user=>{
            res.json(user)
        }).catch(err=>{
            console.log(err)
        })
    }

    adminChange = (req:express.Request,res:express.Response)=>{
        let polje = req.body.polje;
        let novavrednost = req.body.novavrednost;
        let korisnickoime = req.body.korisnickoime;

        User.updateOne({'kor_ime':korisnickoime},{$set:{[polje]:novavrednost}}).then(ok=>{
            res.json(true)
        }).catch(err=>{
            res.json(false)
        })
    }

    adminChangeSlika = (req: express.Request, res: express.Response) => {
  const polje = req.body.polje;
  const novaslika = req.body.novaslika;
  const korisnickoime = req.body.korisnickoime;

  try {
    let imagePath = 'uploads/default.jpg';

    if (novaslika && novaslika.startsWith('data:image/')) {
      // ukloni prefix i dekodiraj base64
      const base64Data = novaslika.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');

      // jedinstveno ime fajla
      const fileName = `${Date.now()}.jpg`;

      // apsolutni path za snimanje fajla
      const uploadDir = path.join(__dirname, '..', '..', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);

      // u bazu čuvamo relativnu putanju
      imagePath = `uploads/${fileName}`;
    }

    User.updateOne(
      { kor_ime: korisnickoime },
      { $set: { [polje]: imagePath } }
    )
      .then(() => res.json(true))
      .catch((err) => {
        console.error(err);
        res.json(false);
      });
  } catch (err) {
    console.error(err);
    res.json(false);
  }
};

updateSlika = (req: express.Request, res: express.Response) => {
  const slika = req.body.slika;
  const korisnickoime = req.body.korisnickoime;

  try {
    let imagePath = 'uploads/default.jpg';

    if (slika && slika.startsWith('data:image/')) {
      // ukloni prefix i dekodiraj base64
      const base64Data = slika.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');

      // jedinstveno ime fajla
      const fileName = `${Date.now()}.jpg`;

      // apsolutni path za snimanje fajla
      const uploadDir = path.join(__dirname, '..', '..', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);

      // u bazu čuvamo relativnu putanju
      imagePath = `uploads/${fileName}`;
    }

    User.updateOne(
      { kor_ime: korisnickoime },
      { $set: { slika: imagePath } }
    )
      .then(() => res.json(true))
      .catch((err) => {
        console.error(err);
        res.json(false);
      });
  } catch (err) {
    console.error(err);
    res.json(false);
  }
}

}