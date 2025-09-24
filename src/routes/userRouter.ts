import express from "express";
import { UserController } from "../controller/UserController";

export const userRouter = express.Router();
const userController = new UserController();

// EXERCÍCIO 2: Deve vir ANTES da rota /:id
userRouter.get("/age-range", userController.getUsersByAgeRange);

// EXERCÍCIO 7: Deve vir ANTES da rota /:id  
userRouter.delete("/cleanup-inactive", userController.cleanupInactiveUsers);

// EXERCÍCIO 1: Rota com parâmetro deve vir por último
userRouter.get("/:id", userController.getUserById);

// EXERCÍCIO 4: PUT para atualização completa
userRouter.put("/:id", userController.updateUser);