import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();
import bcrypt from "bcrypt";
import e from "express";

async function main() {
    try {
        const superemail = "axmed10@gmail.com"
        const existing_user = await prisma.user.findUnique({
            where: {
                email: superemail
            }
        })
        console.log("error is here....")
        if(!existing_user){
            console.log("Super Sdmin user seeded")
            const hashedPassword = bcrypt.hashSync("123", 10)

            const SUPER_user = await prisma.user.create({
                data: {
                    name: 'admin',
                    email: superemail,
                    password: hashedPassword,
                    role: Role.admin
                }
            })
        }
    } catch (error) {
        console.log(error)
    }
}


main()
   .catch((e) => {
    console.error('❌ seeding error: ', e)
    process.exit(1)
   })
   .finally(async () => {
    await prisma.$disconnect();
   })



