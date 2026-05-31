import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { connectDB } from './config/db.js'
import { errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import enrollmentRoutes from './routes/enrollmentRoutes.js'
import blogRoutes from './routes/blogRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import { handleStripeWebhook } from './controllers/stripeWebhookController.js'

const app = express()
const PORT = process.env.PORT || 5000
const isVercel = Boolean(process.env.VERCEL)
const allowedOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.CLIENT_URLS || '').split(','),
  'https://full-stack-lms-p8f7.vercel.app',
  'https://full-stack-lms-p8f7-abwnso58f-abdelrahman-s-projects4.vercel.app',
  'http://localhost:5173',
]
  .map((origin) => origin?.trim())
  .filter(Boolean)

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }

      callback(new Error(`Origin ${origin} is not allowed by CORS`))
    },
    credentials: true,
  })
)

app.post(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  handleStripeWebhook
)

app.use(express.json())

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 })
app.use('/api/auth/login', authLimiter)
app.use('/api/auth/register', authLimiter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    next(err)
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/enrollments', enrollmentRoutes)
app.use('/api/blogs', blogRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/orders', orderRoutes)

app.use(errorHandler)

export default app

const start = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`)
  })
}

if (!isVercel) {
  start().catch((err) => {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  })
}
