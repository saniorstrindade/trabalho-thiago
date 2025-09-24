import express from "express";
import { PostController } from "../controller/PostController";

export const postRouter = express.Router();
const postController = new PostController();

// EXERCÍCIO 3: POST /posts
postRouter.post("/", postController.createPost);

// EXERCÍCIO 5: PATCH /posts/:id
postRouter.patch("/:id", postController.updatePostPartial);

// EXERCÍCIO 6: DELETE /posts/:id
postRouter.delete("/:id", postController.deletePost);