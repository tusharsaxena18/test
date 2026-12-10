import Router from "express";
import userRouter from "./userRoutes";

const mainRouters = Router();

mainRouters.use("/users", userRouter);

export default mainRouters;