import { Router } from 'express'
import {
  overview,
  listUsers,
  updateUserStatus,
  listCompaniesAdmin,
  updateCompanyStatus,
  listJobsAdmin,
  updateJobStatus,
} from '../controllers/adminController.js'
import { listReports, updateReport } from '../controllers/reportController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.use(protect, authorize('admin'))

router.get('/analytics', overview)
router.get('/users', listUsers)
router.patch('/users/:id', validateObjectId('id'), updateUserStatus)

router.get('/companies', listCompaniesAdmin)
router.patch('/companies/:id', validateObjectId('id'), updateCompanyStatus)

router.get('/jobs', listJobsAdmin)
router.patch('/jobs/:id', validateObjectId('id'), updateJobStatus)

router.get('/reports', listReports)
router.patch('/reports/:id', validateObjectId('id'), updateReport)

export default router
