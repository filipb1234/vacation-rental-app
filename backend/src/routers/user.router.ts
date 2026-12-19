import express from 'express'
import multer from 'multer';
import path from 'path';
import { UserController } from '../controllers/user.controller';
import user from '../models/user';



const userRouter = express.Router();



userRouter.route('/register').post(
    (req,res)=> new UserController().register(req,res)
);

userRouter.route('/adminlogin').post(
    (req,res)=> new UserController().adminLogin(req,res)
);

userRouter.route('/getRequests').get(
  (req,res) => new UserController().getRequests(req,res)
)

userRouter.route('/acceptUser').post(
  (req,res) => new UserController().acceptUser(req,res)
)

userRouter.route('/deleteUser').post(
  (req,res) => new UserController().rejectUser(req,res)
)

userRouter.route('/getTourists').get(
  (req,res) => new UserController().getAllTourists(req,res)
)

userRouter.route('/getVlasnici').get(
  (req,res) => new UserController().getAllVlasnici(req,res)
)

userRouter.route('/adminChange').post(
  (req,res) => new UserController().adminChange(req,res)
)

userRouter.route('/adminChangeSlika').post(
  (req,res) => new UserController().adminChangeSlika(req,res)
)

userRouter.route('/login').post(
  (req,res) => new UserController().login(req,res)
)

userRouter.route('/getUser/:username').get(
  (req,res) => new UserController().getUser(req,res)
)

userRouter.route('/updateIme').post(
    (req,res) => new UserController().updateIme(req,res)
)



userRouter.route('/updateLozinka').post(
    (req,res) => new UserController().updateLozinka(req,res)
)

userRouter.route('/getUserPassword/:username').get(
  (req,res) => new UserController().getUserPassword(req,res)
)

userRouter.route('/updatePrezime').post(
    (req,res) => new UserController().updatePrezime(req,res)
)

userRouter.route('/updateImejl').post(
    (req,res) => new UserController().updateImejl(req,res)
)

userRouter.route('/updateAdresa').post(
    (req,res) => new UserController().updateAdresa(req,res)
)

userRouter.route('/updateKontaktTelefon').post(
    (req,res) => new UserController().updateKontaktTelefon(req,res)
)

userRouter.route('/updateSlika').post(
    (req,res) => new UserController().updateSlika(req,res)
)

userRouter.route('/blockUser').post(
    (req,res) => new UserController().adminBlockUser(req,res)
)

userRouter.route('/unblockUser').post(
    (req,res) => new UserController().adminUnblockUser(req,res)
)

export default userRouter;