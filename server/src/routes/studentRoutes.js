import { Router } from 'express'
import { getMe, updateMe, listSavedJobs, saveJob, unsaveJob } from '../controllers/studentController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.use(protect, authorize('student'))
router.get('/me', getMe)
router.put('/me', updateMe)
router.patch('/me', updateMe)
router.get('/saved-jobs', listSavedJobs)
router.post('/saved-jobs/:jobId', validateObjectId('jobId'), saveJob)
router.delete('/saved-jobs/:jobId', validateObjectId('jobId'), unsaveJob)

export default router
