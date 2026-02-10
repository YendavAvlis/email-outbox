import {prisma} from './lib/prisma'

async function main(){
    const email = await prisma.email.create({
        data: {
            subject: "Testing Email",
            recipient: "vadneysilva@hotmail.com",
            body: "This is the third emailll...."
        }
    })

    console.log(`Email sent: ${email.subject}`)

    const allEmails = await prisma.email.findMany({
        
    })

    console.log("All Emails:", JSON.stringify(allEmails, null, 2))
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })