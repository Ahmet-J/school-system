import { Request , Response } from "express";
import { PrismaClient } from "@prisma/client";
import { generateToken } from "../helpers/jwt";
import { compareSync } from "bcrypt";
const prisma =  new PrismaClient()
import bcrypt from 'bcrypt'

// get all users

export const getallusers = async (req: Request , res: Response)=> {
    try {
        const allusers = await prisma.user.findMany()
        if(!allusers || getallusers.length === 0){
            return res.status(400).json({message: "Some credentials is missing please enter valid credentials."})
        }
        res.status(200).json({message: "All usere displayed successfully", data: allusers})
    } catch (error) {
        res.status(500).json({message: "internal server error", isSuccess: false, error})
    }
}



export const createuser = async (req: Request , res: Response)=> {
    try {
        const{name, email , password} = req.body
        if(!name || !email || !password){
            return res.status(400).json({message: "you provided invalid credentials"})
        }

        const check = await prisma.user.findFirst({
            where: {
                email
            }
        })

        if(check){
            return res.status(400).json({message: "this email is already  taken"})
        }
        
        const hashedPassword = bcrypt.hashSync(password , 10)
        const newuser = await prisma.user.create({
            data: {
                name, email, password: hashedPassword,  role : email === "axmed10@gmail.com" ? "admin" : "user"
            }
        })
        res.status(200).json({message: "one user is created suceesfully", newuser})
    } catch (error) {
        res.status(500).json({message: "internal server error", isSucees: false, error})
    }
}

// login
export const loginUser = async(req: Request , res: Response)=> {
    try {
        const {email , password}= req.body
        if(!email || !password){
            return res.status(400).json({message: "please provide vlaid credentials."})
        }

        const check = await prisma.user.findFirst({
            where: {
                email
            },
            select : {
                id: true,
                name : true,
                email: true,
               password: true,
                role:true

            }
        })
        if(!check){
            return res.status(400).json({message: "This email is not found"})
        }

        const ishashedPassword = compareSync(password , check.password)
        if(!ishashedPassword){
            return res.status(400).json({message: "invalid password"})
        }

        const result = generateToken({
            id: check.id,
            name: check.name,
            email: check.email,
            role: check.role,
            
        })

        res.status(200).json({message: "user logged successfully", token: result})

    } catch (error) {
        res.status(500).json({message: "internal server error"})
    }
}