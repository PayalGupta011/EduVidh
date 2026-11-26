/**
 * SOFTONEXA - Database Engine (MongoDB & Mongoose)
 * Handles resilient connection lifecycle, event listeners,
 * and graceful shutdown.
 */

import mongoose from 'mongoose'

let isConnected = false

export const connectDB = async () => {
  if (isConnected) {
    console.log('⚡ [Database] Using existing MongoDB connection.')
    return
  }

  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB_NAME || 'softonexa_db'

  if (!uri || uri.includes('<password>') || uri.includes('YOUR_PASSWORD_HERE')) {
    console.warn(
      '⚠️  [Database Warning] MONGODB_URI is not configured with valid credentials in .env.\n' +
      '👉  Please set your MongoDB Atlas connection string in backend/.env or root .env\n' +
      '👉  Backend will run with in-memory/mock fallback mode until database credentials are provided.'
    )
    return false
  }

  try {
    const conn = await mongoose.connect(uri, {
      dbName,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    })

    isConnected = conn.connections[0].readyState === 1

    console.log(`✅ [Database] MongoDB Connected: ${conn.connection.host} / ${dbName}`)

    mongoose.connection.on('error', (err) => {
      console.error('❌ [Database Error]:', err.message)
      isConnected = false
    })

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  [Database] MongoDB connection disconnected. Attempting reconnect...')
      isConnected = false
    })

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 [Database] MongoDB reconnected successfully.')
      isConnected = true
    })

    return true
  } catch (error) {
    console.error('❌ [Database Connection Failed]:', error.message)
    isConnected = false
    // Do not crash the process; allow server to run and report health
    return false
  }
}

export const getDbStatus = () => {
  return {
    connected: isConnected,
    readyState: mongoose.connection.readyState, // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    dbName: mongoose.connection.name || null
  }
}

export const disconnectDB = async () => {
  if (isConnected) {
    await mongoose.disconnect()
    isConnected = false
    console.log('🔌 [Database] MongoDB disconnected cleanly.')
  }
}

