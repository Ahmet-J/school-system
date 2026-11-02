import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient()


// get all classes
export const getallsubject = async(req: Request , res: Response)=> {
    try {
        const allsubject = await prisma.subject.findFirst()
        if(!allsubject){
           return res.status(400).json({message: "There is no subject."})
        }
        res.status(200).json({message: "All Subject displayed successfully.", data: allsubject})
    } catch (error) {
        return res.status(500).json({message: "internal server error", error})
    }
}

// create class
export const newsubject = async(req: Request , res: Response)=> {
    try {
        const {name} = req.body
        if(!name){
            return res.status(400).json({message: "Please provide valid subject credentials"})
        }

        const check = await prisma.subject.findFirst({
           where  : {
            name
           }
        })
        if(check){
            return res.status(400).json({message: "This subject is already registered"})
        }

        const newsubject = await prisma.subject.create({
            data: {
                name
            }
        })
        res.status(200).json({message: "New subject is registered successfully", data:newsubject})
    
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}


// update a class
export const updatesubject = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid subject Id"})
        }

        const {name}= req.body
        if(!name){
            return res.status(400).json({message: "Please enter a valid subject name"})
        }

        const check = await prisma.subject.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "THis subject is not found"})
        }

        const update = await prisma.subject.update({
            where : {
                id: +id
            },
            data: {
                name
            }
        })
        res.status(200).json({message: "This subject is updated successfully", data: update})
    } catch (error) {
        return res.status(500).json({message:"internal server error", error})
    }
}


// delete
export const delelesubjects = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid subject Id"})
        }

        const check = await prisma.subject.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This subject is not existing"})
        }


        const deletesubject = await prisma.subject.delete({
            where : {
                id: +id
            }
        })
        res.status(200).json({message: "This class is deleted successfully", data: deletesubject})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// getone
export const getonesubject = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid subject Id"})
        }

        const check = await prisma.subject.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
            return res.status(400).json({message: "This subject is not found"})
        }

        res.status(200).json({message: "One subject is displayed successfully", data: check})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}

// remove 
export const removesubject = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "pLease enter a valid subject Id"})
        }

        const check = await prisma.subject.findFirst({
            where : {
                id : +id
            }
        })

        if(check?.is_deleted === true){
            return res.status(400).json({message: "This subject is already removed"})
        }

        if(!check){
            return res.status(400).json({message: "This subject is not found"})
        }

        const remove = await prisma.subject.update({
            where: {
                  id : +id
            },
            data: {
                is_deleted : true
            }
        })
        res.status(200).json({message: "This subject is removed successfullly", data: remove})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}



// restore
export const restoresubject = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide a valid subject Id"})
        }

        const check = await prisma.subject.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This subject is already restored"})
        }

        if(!check){
            return res.status(400).json({message: "This subject Id is not found"})
        }


        const removes = await prisma.subject.update({
            where : {
                id : +id
            },
            data: {
                is_deleted :true
            }
        })
        res.status(200).json({message: "This subject is restored successfully", data: removes})
    } catch (error) {
        res.status(500).json({message: "Internal server error", data: error})
    }
}


// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.subject.findMany({
            where: {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message: "There is no trash subjects now"})
        }
        res.status(200).json({message: "all subjects trash are displayed successfullly", data: all})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}