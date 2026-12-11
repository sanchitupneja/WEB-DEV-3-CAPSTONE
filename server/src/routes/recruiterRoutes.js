import { Router } from 'express'
import { getMe, myJobs, myApplicants, dashboard } from '../controllers/recruiterController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

router.use(protect, authorize('recruiter', 'admin'))
router.get('/me', getMe)
router.get('/dashboard', dashboard)
router.get('/jobs', myJobs)
router.get('/applicants', myApplicants)

export default router
