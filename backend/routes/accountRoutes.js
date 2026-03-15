import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import {getBalance,getStatement,transferMoney,getProfile} from "../controllers/accountController.js"

const router=express.Router()

router.get("/balance",authMiddleware,getBalance)
router.get("/statement",authMiddleware,getStatement)
router.post("/transfer",authMiddleware,transferMoney)
router.get("/profile",authMiddleware,getProfile)
export default router