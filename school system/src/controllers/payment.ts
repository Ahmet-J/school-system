import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient()


// get all classes
export const getallpayments = async(req: Request , res: Response)=> {
    try {
        const allpayments = await prisma.class.findFirst()
        if(!allpayments){
           return res.status(400).json({message: "There is no payments."})
        }
        res.status(200).json({message: "All payments are displayed successfully.", data: allpayments})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}

// create class
export const newpayment = async(req: Request , res: Response)=> {
    try {
        const {name, studentId , amount, date , status} = req.body
        if(!name || !studentId || !amount || !date || !status){
            return res.status(400).json({message: "Please provide valid payment credentials"})
        }

        const check = await prisma.payment.findFirst({
           where  : {
            name
           }
        })
        if(check){
            return res.status(400).json({message: "This attendance is already captured before"})
        }

        const newpayment = await prisma.payment.create({
            data: {
                name, studentId , amount, date, status
            }
        })
        res.status(200).json({message: "New payment is captured successfully", data:newpayment})
    
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}


// update a class
export const updatepayment = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid payment Id"})
        }

        const {name, studentId , amount, date, status}= req.body
        if(!name || !studentId || !amount || !date || !status){
            return res.status(400).json({message: "Please enter a valid payment name"})
        }

        const check = await prisma.payment.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "THis payment Id is not found"})
        }

        const update = await prisma.payment.update({
            where : {
                id: +id
            },
            data: {
                name , studentId , amount, date, status
            }
        })
        res.status(200).json({message: "This payment is updated successfully", data: update})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}


// delete
export const delelepayment = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid payment Id"})
        }

        const check = await prisma.payment.findFirst({
            where: {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message: "This payment Id is not existing"})
        }


        const deletepayment = await prisma.payment.delete({
            where : {
                id: +id
            }
        })
        res.status(200).json({message: "This payment is deleted successfully", data: deletepayment})
    } catch (error) {
        res.status(500).json({message: "internal server error", error})
    }
}


// getone
export const getone = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        if(!id){
            return res.status(400).json({message: "Please enter a valid payment Id"})
        }

        const check = await prisma.payment.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
            return res.status(400).json({message: "This payment ID is not found"})
        }

        res.status(200).json({message: "One payment  is displayed successfully", data: check})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}

// remove 
export const removepayment = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "pLease enter a valid payment Id"})
        }

        const check = await prisma.payment.findFirst({
            where : {
                id : +id
            }
        })

        if(check?.is_deleted === true){
            return res.status(400).json({message: "This payment  is already captured before"})
        }

        if(!check){
            return res.status(400).json({message: "This payment is not found"})
        }

        const remove = await prisma.payment.update({
            where: {
                  id : +id
            },
            data: {
                is_deleted : true
            }
        })
        res.status(200).json({message: "This payment is removed successfullly", data: remove})
    } catch (error) {
          res.status(500).json({message: "internal server error", error})
    }
}



// restore
export const restorepayment = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide a valid payment Id"})
        }

        const check = await prisma.payment.findFirst({
            where: {
                id: +id
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message: "This payment is already capyured before"})
        }

        if(!check){
            return res.status(400).json({message: "This payment Id is not found"})
        }


        const remove = await prisma.payment.update({
            where : {
                id : +id
            },
            data: {
                is_deleted :true
            }
        })
        res.status(200).json({message: "This payment is restored successfully", data: remove})
    } catch (error) {
        res.status(500).json({message: "Internal server error", data: error})
    }
}


// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.payment.findMany({
            where: {
                is_deleted : true
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message: "There is no trash payment now"})
        }
        res.status(200).json({message: "all payment trash are displayed successfullly", data: all})
    } catch (error) {
        res.status(500).json({message: "Internal server error", error})
    }
}