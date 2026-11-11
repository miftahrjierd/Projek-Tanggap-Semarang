import { env } from './config/env.js'
import { createSchema } from './db/schema.js'
import { seedDatabase } from './db/seed.js'
import { createApp } from './app.js'

createSchema()
seedDatabase()

createApp().listen(env.port, () => {
  console.log(`Tanggap Semarang berjalan di http://localhost:${env.port}`)
})
