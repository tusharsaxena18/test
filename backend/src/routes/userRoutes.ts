import Router from "express";
import { getAllUsers, getOneUser, createUser, updateUser, deleteUser } from "../controllers/userSQL";
const userRouter = Router();

userRouter.get("/findall", getAllUsers);
userRouter.get("/findone/:id", getOneUser);
userRouter.post("/create", createUser);
userRouter.put("/update/:id", updateUser);
userRouter.delete("/delete/:id", deleteUser);

export default userRouter;