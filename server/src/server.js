import { app } from './app.js'
import { env } from './config/env.js'
import { connectDb } from './config/db.js'

async function start() {
  try {
    await connectDb()
    app.listen(env.port, () => {
      console.log(`CareerBridge API listening on http://localhost:${env.port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

start()
