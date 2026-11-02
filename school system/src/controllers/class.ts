import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient()


// get all classes
export const getallclasses = async(req: Request , res: Response)=> {
    try {
        const allclasses = await prisma.class.findFirst()
        if(!allclasses){
           return res.status(400).json({message: "There is no classes."})
        }
        res.status(200).json({message: "All class displayed successfully.", data: allclasses})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}

// create class
export const newclasses = async(req: Request , res: Response)=> {
    try {
        const {name} = req.body
        if(!name){
            return res.status(400).json({message: "Please provide valid class credentials"})
        }

        const check = await prisma.class.findFirst({
           where  : {
            name
           }
        })
        if(check){
            return res.status(400).json({message: "This class is already registered"})
        }

        const newclass = await prisma.class.create({
            data: {
                name
            }
        })
        res.status(200).json({message: "New class is registered successfully", data:newclass})
    
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}


// update a class
export const updateclass = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid Id"})
        }

        const {name}= req.body
        if(!name){
            return res.status(400).json({message: "Please enter a valid class anme"})
        }

        const check = await prisma.class.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "THis class is not found"})
        }

        const update = await prisma.class.update({
            where : {
                id: +id
            },
            data: {
                name
            }
        })
        res.status(200).json({message: "This class is updated successfully", data: update})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}


// delete
export const deleleclasses = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid class Id"})
        }

        const check = await prisma.class.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This class is not existing"})
        }


        const deleteclass = await prisma.class.delete({
            where : {
                id: +id
            }
        })
        res.status(200).json({message: "This class is deleted successfully", data: deleteclass})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// getone
export const getone = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid Class Id"})
        }

        const check = await prisma.class.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
            return res.status(400).json({message: "This class is not found"})
        }

        res.status(200).json({message: "One class is displayed successfully", data: check})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}

// remove 
export const removeclass = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "pLease enter a valid class Id"})
        }

        const check = await prisma.class.findFirst({
            where : {
                id : +id
            }
        })

        if(check?.is_deleted === true){
            return res.status(400).json({message: "This class is already removed"})
        }

        if(!check){
            return res.status(400).json({message: "This class is not found"})
        }

        const remove = await prisma.class.update({
            where: {
                  id : +id
            },
            data: {
                is_deleted : true
            }
        })
        res.status(200).json({message: "This class is removed successfullly", data: remove})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}



// restore
export const restoreclass = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide a valid class Id"})
        }

        const check = await prisma.class.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This class is already restored"})
        }

        if(!check){
            return res.status(400).json({message: "This class Id is not found"})
        }


        const remove = await prisma.class.update({
            where : {
                id : +id
            },
            data: {
                is_deleted :true
            }
        })
        res.status(200).json({message: "This class is restored successfully", data: remove})
    } catch (error) {
        res.status(500).json({message: "Internal server error", data: error})
    }
}


// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.class.findMany({
            where: {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message: "There is no trash classes now"})
        }
        res.status(200).json({message: "all class trash are displayed successfullly", data: all})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}