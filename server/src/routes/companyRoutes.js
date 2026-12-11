import { Router } from 'express'
import { listCompanies, getCompany, updateCompany } from '../controllers/companyController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validateObjectId } from '../middleware/validate.js'

const router = Router()

router.get('/', listCompanies)
router.get('/:idOrSlug', getCompany)
router.put('/:id', protect, authorize('recruiter', 'admin'), validateObjectId('id'), updateCompany)
router.patch('/:id', protect, authorize('recruiter', 'admin'), validateObjectId('id'), updateCompany)

export default router
