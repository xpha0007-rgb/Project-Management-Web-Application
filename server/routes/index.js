import express from 'express';
import userRoutes from "./userRoutes.js"
import taskRoutes from "./taskRoutes.js"

const router = express.router();


router.use("/user", userRoutes);    //api
router.use("/task", taskRoutes);
export default router