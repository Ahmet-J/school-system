import { Router } from "express";
import { getallattendance, newattendance, updateattendance,deleleattendance, getone , removeattendance, restoreattendance, trash} from '../controllers/attendance'

const router = Router()

router.get('/all',  getallattendance )
router.post('/create',  newattendance )
router.put('/update/:id', updateattendance)
router.delete('/delete/:id', deleleattendance  )
router.get('/get/:id', getone )
router.put('/remove/:id',   removeattendance)
router.put('/restore/:id', restoreattendance )
router.get('/trash',  trash  )

export default router