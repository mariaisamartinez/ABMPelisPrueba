import { Router } from "express";
import {
  renderUsers,
  createUsers,
  editUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
const router = Router();

router.get("/user/", renderUsers);
router.post("/user/add", createUsers);
router.get("/user/update/:id", editUser);
router.post("/user/update/:id", updateUser);
router.get("/user/delete/:id", deleteUser);

export default router;
