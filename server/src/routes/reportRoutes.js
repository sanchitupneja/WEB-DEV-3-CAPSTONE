import { Router } from 'express'
import { createReport, listReports, getReport, updateReport } from '../controllers/reportController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.post('/', protect, createReport)
router.get('/', protect, authorize('admin'), listReports)
router.get('/:id', protect, authorize('admin'), validateObjectId('id'), getReport)
router.patch('/:id', protect, authorize('admin'), validateObjectId('id'), updateReport)

export default router
