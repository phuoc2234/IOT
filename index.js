const express = require('express')
const app = express()
require('dotenv').config()
var cors = require('cors')
const mongoose = require('mongoose')


const MONGODB_URL = 'mongodb+srv://phuoc:phuoc@cluster0.vej6xd6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'

// Kết nối MongoDB (không dùng callback nữa) - với error handling tốt hơn
mongoose.connect(MONGODB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000, // Timeout sau 5 giây
  socketTimeoutMS: 45000, // Socket timeout
})
.then(() => {
  console.log('✅ Connected to MongoDB')
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err.message)
  console.log('⚠️  Server will continue running without database connection')
  console.log('💡 To fix: Add your IP to MongoDB Atlas whitelist')
})


var bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({ extended: false }))

// parse application/json
app.use(bodyParser.json())
app.use(cors())

const locationRouter = require('./api/routes/location.route')
app.use('/v1/api/location', locationRouter)

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
  console.log(`📡 API Base URL: http://localhost:${PORT}/v1/api/location`)
})

// Error handling cho server
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`)
    console.log(`💡 Try using a different port or kill the process using port ${PORT}`)
  } else {
    console.error('❌ Server error:', err)
  }
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received, shutting down gracefully')
  server.close(() => {
    console.log('✅ Server closed')
    process.exit(0)
  })
})