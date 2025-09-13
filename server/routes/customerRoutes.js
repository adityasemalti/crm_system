import express from 'express';
import {
  createCustomer,
  listCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer
} from '../controllers/custonerControls.js';

import {
  createLead,
  listLeads,
  getLead,
  updateLead,
  deleteLead,
  getAllLeads
} from '../controllers/leadControls.js';

import { protect } from '../middlewares/auth.js';
import { customerCreateSchema } from '../validation/customerValidation.js';
import validate from '../utils/validateRequests.js';

const router = express.Router();

// Customer routes
router.use(protect);
router.get('/allLeads', getAllLeads)

router.post('/', validate(customerCreateSchema), createCustomer);
router.get('/',protect, listCustomers);
router.get('/:id',protect, getCustomer);
router.put('/:id', validate(customerCreateSchema), updateCustomer);
router.delete('/:id', deleteCustomer);

// Leads nested under customer

router.post('/:customerId/leads', createLead);
router.get('/:customerId/leads', listLeads);
router.get('/:customerId/leads/:leadId', getLead);
router.put('/leads/:leadId', updateLead);
router.delete('/leads/:leadId', deleteLead);

export default router;
