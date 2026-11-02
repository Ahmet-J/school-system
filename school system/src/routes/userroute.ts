import { Router } from "express";
import {createuser, getallusers, loginUser} from '../controllers/usercontroller'
const router = Router()

router.get('/all' , getallusers)
router.post('/new' ,createuser )
router.post('/login' , loginUser )


export default router