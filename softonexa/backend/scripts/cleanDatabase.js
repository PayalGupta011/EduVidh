import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()

const uri = process.env.MONGODB_URI

async function clean() {
  console.log('Connecting to:', uri ? uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@') : 'NONE')
  await mongoose.connect(uri)
  console.log('Connected to MongoDB!')

  const collections = await mongoose.connection.db.listCollections().toArray()
  console.log('Collections:', collections.map(c => c.name))

  // Inquiries collection
  if (collections.some(c => c.name === 'inquiries')) {
    const inquiryCount = await mongoose.connection.db.collection('inquiries').countDocuments()
    console.log(`Current inquiries count: ${inquiryCount}`)
    const delRes = await mongoose.connection.db.collection('inquiries').deleteMany({})
    console.log(`Deleted ${delRes.deletedCount} inquiries. Inquiries is now clean (0 dummy items).`)
  }

  // Team collection
  if (collections.some(c => c.name === 'teams')) {
    const teamMembers = await mongoose.connection.db.collection('teams').find({}).toArray()
    console.log('Team members in DB:', teamMembers.map(m => m.name))
    const validNames = ['Aman Virurkar', 'Saniya Khan', 'Payal Gupta', 'Mousam Bhamure']
    const delTeam = await mongoose.connection.db.collection('teams').deleteMany({
      name: { $nin: validNames }
    })
    console.log(`Deleted ${delTeam.deletedCount} non-authentic team members from DB.`)
    const remainingTeam = await mongoose.connection.db.collection('teams').find({}).toArray()
    console.log('Remaining authentic team in DB:', remainingTeam.map(m => `${m.name} (${m.role})`))
  }

  await mongoose.disconnect()
  console.log('Finished DB cleanup!')
}

clean().catch(console.error)

