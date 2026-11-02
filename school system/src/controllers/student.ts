import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()
import { Request, Response } from "express";



// get all students
export const getallstudnets = async(req: Request , res: Response)=> {
    try {
        const allstudent = await prisma.student.findMany()
        if(!allstudent || allstudent.length === 0){
            return res.status(400).json({message: "there is no studnets here."})
        }
        res.status(200).json({message: "All studnets displayed successfully", data: allstudent})
    } catch (error) {
        res.status(500).json({message: "internal server error"})
    }
}


// create student
export const newstudent = async(req:Request , res: Response)=> {
    try {
        const {fullname, parentname, gender ,address ,dateOfBirth ,phone , parentphone, classId } = req.body
        if(!fullname || !parentname || !gender || !address || !dateOfBirth || !phone || !parentphone || !classId ){
            return res.status(400).json({message: "Please Provide valid studnet credentials."})
        }
        if(!classId){
            return res.status(400).json({message: "please provide classId"})
        }

        const check = await prisma.student.findFirst({
            where: {
                fullname
            }
        })
        if(check){
            return res.status(400).json({message: "This studnet is already registered."})
        }

        const newstudent = await prisma.student.create({
            data: {
                fullname, parentname, gender ,address ,dateOfBirth ,phone , parentphone, classId
            }
        })
        res.status(200).json({message: "New student is registered successfully", data: newstudent})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// update student
export const updatestudent = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "please provide valid ID"})
        }

        const {fullname, parentname, gender ,address ,dateOfBirth ,phone , parentphone, classId} = req.body
        if(!fullname || !parentname || !gender || !address || !dateOfBirth || !phone || !parentphone || !classId){
            return res.status(400).json({message: "please provide valid student credentials."})
        }

        const check = await prisma.student.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id is not found."})
        }

        const update = await prisma.student.update({
            where : {
                id : +id
            },
            data: {
                fullname, parentname, gender ,address ,dateOfBirth ,phone , parentphone, classId
            }
        })
        res.status(200).json({message: "This student is updated successsfully.", data: update})
    } catch (error) {
        
    }
}


//  delete 
export const deletesetudnet = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "please enter valid ID"})
        }

        const check = await prisma.student.findFirst({
            where: {
                id: +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id is not found."})
        }

        const deletingstudent = await prisma.student.delete({
            where: {
                id: +id
            }
        })
        res.status(200).json({message: "This studnet is deleted successfuly", data: deletingstudent})
    } catch (error) {
        
    }
}


// get one 
export const getone = async(req: Request, res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid Id"})
        }

        const check = await prisma.student.findFirst({
            where : {
                id: +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This Id is not found"})
        }
        res.status(200).json({message: "one student is found", data: check})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// remove
export const removestudnet = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid Id"})
        }

        const check = await prisma.student.findFirst({
            where: {
                id : +id
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message: "This student is removed already"})
        }
        if(!check){
            return res.status(400).json({message: "This ID is not found"})
        }

        const removingstudent = await prisma.student.update({
            where: {
                id: +id
            },
            data: {
                is_deleted : true
            }
        })
        res.status(200).json({message: "This student is removed successfully", data: removingstudent})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// restore
export const restorestudent = async(req: Request , res: Response)=> {
    try {
        const {id}= req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid Id"})
        }
        const check = await prisma.student.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This student is restored already"})
        }
        if(!check){
            res.status(400).json({message: "this id Id is not found"})
        }

        const restoringstudent = await prisma.student.update({
            where: {
                id : +id
            },
            data: {
                is_deleted : false
            }
        })
        res.status(200).json({message: "This studnet is restored successfullly", data: restoringstudent})
           
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


//  trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.student.findMany({
            where : {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
        return res.status(400).json({message: "there is no studnet in trash"})
        }

        res.status(200).json({message: "All trash student is displayed successfully", data: all})
    } catch (error) {
        
    }
}