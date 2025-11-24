import express from 'express'
import auth from '../middlewares/auth.js'
import { createFeedback,getDrivers, getFeedbacks } from '../controllers/feedback.controller.js'
const router = express.Router()
router.post('/create',auth,createFeedback)
router.get("/getdrivers",auth,getDrivers)
router.get("/getfb",getFeedbacks)
export default router