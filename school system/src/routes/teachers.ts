import { Router } from "express";
import {getallteachers, createteacher, updateteacher, deleteteacher, getone, removeteacher, restoreteacher, trash} from '../controllers/teacher'
const router = Router()

router.get('/all' , getallteachers)
router.post('/create', createteacher)
router.put('/update/:id', updateteacher)
router.delete('/delete', deleteteacher)
router.get('/one/:id', getone)
router.put('/remove/:id', removeteacher)
router.put('/restore/:id', restoreteacher)
router.get('/trash', trash)



export default router