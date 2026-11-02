import { Router } from "express";
import { getallpayments, newpayment , updatepayment, delelepayment, getone, removepayment, restorepayment, trash} from '../controllers/payment'

const router = Router()

router.get('/all',  getallpayments )
router.post('/create', newpayment )
router.put('/update/:id',  updatepayment )
router.delete('/delete/:id',  delelepayment)
router.get('/get/:id', getone)
router.put('/remove/:id', removepayment )
router.put('/restore/:id', restorepayment)
router.get('/trash',    trash )

export default router