import express from 'express'
import multer from 'multer';
import path from 'path';
import { UserController } from '../controllers/user.controller';
import user from '../models/user';
import { VikendicaController } from '../controllers/vikendica.controller';



const VikendicaRouter = express.Router();

VikendicaRouter.route('/uploadVikendica').post(
    (req,res)=> new VikendicaController().uploadVikendica(req,res)
)

VikendicaRouter.route('/myVikendice').get(
    (req, res) => new VikendicaController().getMyVikendice(req, res)
);

VikendicaRouter.route('/deleteVikendica').post(
    (req, res) => new VikendicaController().deleteVikendica(req, res)
);

VikendicaRouter.route('/azurirajPolje').post(
    (req, res) => new VikendicaController().azurirajPolje(req, res)
);

VikendicaRouter.route('/obrisiCenu').post(
    (req, res) => new VikendicaController().obrisiCenu(req, res)
);

VikendicaRouter.route('/dodajDodatnuCenu').post(
    (req, res) => new VikendicaController().dodajDodatnuCenu(req, res)
);

VikendicaRouter.route('/obrisiSliku').post(
    (req, res) => new VikendicaController().deleteSlika(req, res)
);

VikendicaRouter.route('/dodajDodatneSlike').post(
    (req, res) => new VikendicaController().dodajNoveSlike(req, res)
);

VikendicaRouter.route('/all').get(
    (req, res) => new VikendicaController().getAllVikendice(req, res)
);

VikendicaRouter.route('/getVikendica').get(
    (req, res) => new VikendicaController().getVikendica(req, res)
);

export default VikendicaRouter;