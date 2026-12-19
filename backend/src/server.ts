import express from 'express'
import cors from 'cors'
import path from 'path';
import mongoose from 'mongoose';
import userRouter from './routers/user.router';
import VikendicaRouter from './routers/vikendica.router';
import RezervacijaRouter from './routers/rezervacija.router';

const app = express()
app.use(cors())
app.use(express.json({ limit: '5mb' }))
app.use(express.urlencoded({ extended: true, limit: '5mb'  }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

mongoose.connect('mongodb://127.0.0.1:27017/piavikendice')
const conn = mongoose.connection
conn.once('open', ()=>{
    console.log("DB ok")
})

const router = express.Router()
router.use('/user', userRouter)
app.use('/', router)
router.use('/vikendica', VikendicaRouter)
router.use('/rezervacija', RezervacijaRouter)

app.listen(4000, ()=>console.log('Express running on port 4000'))
