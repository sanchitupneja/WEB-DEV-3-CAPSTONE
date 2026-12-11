import { Router } from 'express'
import { listJobs, getJob, createJob, updateJob, deleteJob, getJobApplicants } from '../controllers/jobController.js'
import { applyToJob } from '../controllers/applicationController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.get('/', listJobs)
router.get('/:id', validateObjectId('id'), getJob)
router.post('/', protect, authorize('recruiter', 'admin'), createJob)
router.put('/:id', protect, authorize('recruiter', 'admin'), validateObjectId('id'), updateJob)
router.patch('/:id', protect, authorize('recruiter', 'admin'), validateObjectId('id'), updateJob)
router.delete('/:id', protect, authorize('recruiter', 'admin'), validateObjectId('id'), deleteJob)

router.post('/:id/apply', protect, authorize('student'), validateObjectId('id'), applyToJob)
router.get('/:id/applicants', protect, authorize('recruiter', 'admin'), validateObjectId('id'), getJobApplicants)

export default router
