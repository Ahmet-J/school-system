import { Router } from "express";
import {getallsubject, newsubject,  updatesubject, delelesubjects, getonesubject,  removesubject , restoresubject, trash} from '../controllers/subject'

const router = Router()

router.get('/all', getallsubject  )
router.post('/create',   newsubject)
router.put('/update/:id',   updatesubject )
router.delete('/delete/:id' ,   delelesubjects )
router.get('/get/:id',getonesubject )
router.put('/remove/:id',   removesubject   )
router.put('/restore/:id', restoresubject)
router.get('/trash',  trash   )

export default router