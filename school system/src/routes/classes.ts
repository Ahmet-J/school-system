import { Router } from "express";
import { getallclasses , newclasses, updateclass , deleleclasses, getone , removeclass, restoreclass,  trash} from '../controllers/class'

const router = Router()

router.get('/all',   getallclasses)
router.post('/create',   newclasses)
router.put('/update/:id',  updateclass )
router.delete('/delete/:id',  deleleclasses  )
router.get('/get/:id',getone )
router.put('/remove/:id',   removeclass )
router.put('/restore/:id', restoreclass )
router.get('/trash',    trash )

export default router