import express from 'express'
import userroute from './routes/userroute'
import teacher from './routes/teachers'
import student from './routes/studnets'
import classes from './routes/classes'
import subject from './routes/subject'
import attendance from './routes/attendance'
import payment from './routes/payment'
const app = express()
import cors from 'cors'

const PORT = 3000;
app.use(express.json())
const corsOptions ={
    origin:'http://localhost:5174', 
    credentials:true,            //access-control-allow-credentials:true
    optionSuccessStatus:200
}

app.use(cors(corsOptions ))

app.use('/user', userroute)
app.use('/teacher', teacher)
app.use('/student', student)
app.use('/class', classes)
app.use('/subject', subject)
app.use('/attendance', attendance)
app.use('/payment', payment)

const server = app.listen(PORT , () => {
    console.log(`server is running on port ${PORT}`)
})