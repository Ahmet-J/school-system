import { Router } from "express";
import { getallstudnets, newstudent , updatestudent,  deletesetudnet, getone,  removestudnet, restorestudent,  trash } from '../controllers/student'

const router = Router()

router.get('/all',  getallstudnets )
router.post('/create',  newstudent )
router.put('/update/:id', updatestudent )
router.delete('/delete/:id',   deletesetudnet )
router.get('/get/:id', getone)
router.put('/remove/:id',  removestudnet  )
router.put('/restore/:id',  restorestudent )
router.get('/trash',    trash )

export default router