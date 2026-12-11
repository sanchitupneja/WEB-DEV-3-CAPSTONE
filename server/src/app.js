import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import { env, isProd } from './config/env.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

import authRoutes from './routes/authRoutes.js'
import jobRoutes from './routes/jobRoutes.js'
import applicationRoutes from './routes/applicationRoutes.js'
import studentRoutes from './routes/studentRoutes.js'
import recruiterRoutes from './routes/recruiterRoutes.js'
import companyRoutes from './routes/companyRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import reportRoutes from './routes/reportRoutes.js'

export const app = express()

app.set('trust proxy', 1)

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      const allowed = env.clientUrl.split(',').map((s) => s.trim()).filter(Boolean)
      if (!origin || allowed.includes(origin) || !isProd) return callback(null, true)
      return callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
if (!isProd) app.use(morgan('dev'))

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many requests. Please try again later.' },
  }),
)

app.get('/', (_req, res) => {
  res.json({
    name: 'CareerBridge API',
    status: 'ok',
    docs: '/api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'CareerBridge API is running.', timestamp: new Date().toISOString() })
})

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/recruiters', recruiterRoutes)
app.use('/api/companies', companyRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/reports', reportRoutes)

app.use(notFound)
app.use(errorHandler)
