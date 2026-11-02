import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()
import { Request, Response } from "express";


// get all teachers
export const getallteachers = async (req: Request , res: Response)=> {
    try {
        const allteachers = await prisma.teacher.findMany()
        if(!allteachers || allteachers.length === 0){
            return res.status(400).json({message: "you provide invalid",})
        }
        res.status(200).json({message: "all teachers displayed successfully", data: allteachers})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// create teacher
export const createteacher = async(req: Request , res: Response)=> {
    try {
        const{ name, qualification, gender, phone, address, subjectId, email } = req.body
        if(!name || !qualification || !gender || !phone || !address || !subjectId || !email){
               return res.status(400).json({message: "please provide valid teacher credentials"})
        }
        const check = await prisma.teacher.findFirst({
           where : {
            email
           }
        })
        if(check){
            return res.status(400).json({message: "This email is already taken."})
        }

        const newteacher = await prisma.teacher.create({
            data: {
                name, email,qualification,gender,phone,address,subjectId
            }
        })
        res.status(200).json({message: "One teacher is created successfully", data: newteacher})
    } catch (error) {
        res.status(500).json({message: "internal server error", error, isSuccess: false})
    }
}

// update teacher
export const updateteacher = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please Enter a valid teacher ID."})
        }

        const {name , email ,qualification, gender,address, phone, subjectId}= req.body
         if(!name || !qualification || !gender || !phone || !address || !subjectId || !email){
               return res.status(400).json({message: "please provide valid teacher credentials"})
        }

        const check = await prisma.teacher.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id is not found."})
        }

        const update = await prisma.teacher.update({
            where : {
                id : +id
            },
            data : {
                name, email, qualification , address , phone,gender, subjectId
            }
        })
        res.status(200).json({message: "You updated successfully", data: update})

    } catch (error) {
        res.status(500).json({message: "internal server errorrrr", error, isSuccess: false})
    }
}


// delete teacher
export const deleteteacher = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid teacher ID"})
        }

        const {name , email, qualification, gender, address , phone, subjectId}= req.body
        if(!name || !email || !qualification || !gender || !address || !phone || !subjectId){
            return res.status(400).json({message : "PLease you missed some credentials"})
        }

        const check = await prisma.teacher.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id is not existing"})
        }

        const deleting = await prisma.teacher.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({message:"This teacher is deleting succesffuly", data: deleting})
    } catch (error) {
        res.status(500).json({message: "internal server error", error, isSuccess: false})
    }
}

// get one
export const getone = async(req:Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid ID teacher"})
        }

        const check = await prisma.teacher.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id techer is not found"})
        }

        res.status(200).json({messge: "One teacher is displayed successfuly", data: check})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// remove 
export const removeteacher = async(req:Request , res: Response)=> {
    try {
        const {id} = req.params
        
        const check = await prisma.teacher.findFirst({
            where: {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message: "This teacher is deleted before."})
        }
        if(!check){
            return res.status(400).json({message: "This teacher Id is not found"})
        }

        const remove = await prisma.teacher.update({
            where : {
                id : +id!
            },
            data:{
                is_deleted : true

            }
        })
        res.status(200).json({message: "This teacher is removed successfully", data: remove})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// restore
export const restoreteacher = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({mesage:"please enter a valid teacher ID"})
        }

        const check= await prisma.teacher.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This teacher is already restored"})
        }

        if(!check){
            return res.status(400).json({message: "This teacher Id is not found"})
        }

        const restore = await prisma.teacher.update({
            where : {
                id : +id
            },
            data: {
               is_deleted :false
            }
        })
        res.status(200).json({message: "This teacher is restored successfully", dat: restore})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.teacher.findMany({
            where : {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message: "There is no trash teachere here"})
        }
        res.status(200).json({message: "all trash teachers displayed successfully", data: all})
    } catch (error) {
        
    }
}