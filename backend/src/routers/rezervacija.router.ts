import express from 'express'
import multer from 'multer';
import path from 'path';
import { UserController } from '../controllers/user.controller';
import user from '../models/user';
import { VikendicaController } from '../controllers/vikendica.controller';
import VikendicaRouter from './vikendica.router';
import { RezervacijaController } from '../controllers/rezervacija.controller';



const RezervacijaRouter = express.Router();

RezervacijaRouter.route('/createRezervacija').post(
    (req,res)=> new RezervacijaController().createReservation(req,res)
)

RezervacijaRouter.route('/getMyRezervacije/:username').get(
    (req, res) => new RezervacijaController().getMyRezervacije(req, res)
);

RezervacijaRouter.route('/approveRezervacija').post(
    (req, res) => new RezervacijaController().approveRezervacija(req, res)
);

RezervacijaRouter.route('/rejectRezervacija').post(
    (req, res) => new RezervacijaController().rejectRezervacija(req, res)
);  

RezervacijaRouter.route('/getTouristRezervacijeWaiting/:username').get(
    (req, res) => new RezervacijaController().getTouristRezervacijeWaiting(req, res)
);

RezervacijaRouter.route('/getTouristRezervacijeRejected/:username').get(
    (req, res) => new RezervacijaController().getTouristRezervacijeRejected(req, res)
);

RezervacijaRouter.route('/getTouristRezervacije/:username').get(
    (req, res) => new RezervacijaController().getTouristRezervacije(req, res)
);

RezervacijaRouter.route('/getAllRezervacije').get(
    (req, res) => new RezervacijaController().getAllRezervacije(req, res)
);

export default RezervacijaRouter;