import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient()


// get all classes
export const getallattendance = async(req: Request , res: Response)=> {
    try {
        const allattendence = await prisma.class.findFirst()
        if(! allattendence){
           return res.status(400).json({message: "There is no classes."})
        }
        res.status(200).json({message: "All class displayed successfully.", data:  allattendence})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}

// create class
export const newattendance = async(req: Request , res: Response)=> {
    try {
        const {  teacherId, studentId, date,status} = req.body
        if( !teacherId ||  !studentId ||  !date ||! status){
            return res.status(400).json({message: "Please provide valid attendance credentials"})
        }

        const check = await prisma.attendance.findFirst({
           where  : {
            date
           }
        })
        if(check){
            return res.status(400).json({message: "This attendance is already captured before"})
        }

        const newattendance = await prisma.attendance.create({
            data: {
                  teacherId, studentId, date,status
            }
        })
        res.status(200).json({message: "New attendance is recorded successfully", data:newattendance})
    
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}


// update a class
export const updateattendance = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid attendance Id"})
        }

        const { teacherId, studentId, date,status } = req.body
        if(!teacherId || !studentId || !date || !status){
            return res.status(400).json({message: "Please enter a valid attendance credentials "})
        }

        const check = await prisma.attendance.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "THis attendance is not found"})
        }

        const update = await prisma.attendance.update({
            where : {
                id: +id
            },
            data: {
                teacherId, studentId, date,status
            }
        })
        res.status(200).json({message: "This attendancex is updated successfully", data: update})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}


// delete
export const deleleattendance = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid attendence Id"})
        }

        const check = await prisma.attendance.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This attendance Id is not existing"})
        }


        const deleteattendance = await prisma.attendance.delete({
            where : {
                id: +id
            }
        })
        res.status(200).json({message: "This class is deleted successfully", data: deleteattendance})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// getone
export const getone = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid attendance Id"})
        }

        const check = await prisma.attendance.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
            return res.status(400).json({message: "This attendance Id is not found"})
        }

        res.status(200).json({message: "One attendance is displayed successfully", data: check})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}

// remove 
export const removeattendance = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "pLease enter a valid attendance Id"})
        }

        const check = await prisma.attendance.findFirst({
            where : {
                id : +id
            }
        })

        if(check?.is_deleted === true){
            return res.status(400).json({message: "This attendance is already removed"})
        }

        if(!check){
            return res.status(400).json({message: "This attendance is not found"})
        }

        const remove = await prisma.attendance.update({
            where: {
                  id : +id
            },
            data: {
                is_deleted : true
            }
        })
        res.status(200).json({message: "This attendance is removed successfullly", data: remove})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}



// restore
export const restoreattendance = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide a valid attendance Id"})
        }

        const check = await prisma.attendance.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This attendance is already restored"})
        }

        if(!check){
            return res.status(400).json({message: "This attendance Id is not found"})
        }


        const remove = await prisma.attendance.update({
            where : {
                id : +id
            },
            data: {
                is_deleted :true
            }
        })
        res.status(200).json({message: "This attendance is restored successfully", data: remove})
    } catch (error) {
        res.status(500).json({message: "Internal server error", data: error})
    }
}


// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.attendance.findMany({
            where: {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message: "There is no trash attendance right now"})
        }
        res.status(200).json({message: "all attendance trash are displayed successfullly", data: all})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}