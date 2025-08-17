import { Router } from "express";
import { BaseUrl } from "../../common/common.constants";
import { UserController } from "./user.controller";

export const userBaseUrl = `${BaseUrl}/users`;

const userRouter = Router();
const userController = new UserController();

userRouter.get("/", (req, res) => {
  res.send("User route");
});

export const userRoutes = userRouter;
