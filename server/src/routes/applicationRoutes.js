import { Router } from 'express'
import { listApplications, myApplications, getApplication, updateApplicationStatus } from '../controllers/applicationController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.use(protect)
router.get('/', listApplications)
router.get('/me', authorize('student'), myApplications)
router.get('/:id', validateObjectId('id'), getApplication)
router.patch('/:id/status', authorize('recruiter', 'admin'), validateObjectId('id'), updateApplicationStatus)
router.patch('/:id', authorize('recruiter', 'admin'), validateObjectId('id'), updateApplicationStatus)

export default router
