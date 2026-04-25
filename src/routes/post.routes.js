import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/", postController.getAll.bind(postController));
router.get("/new", postController.showNewForm.bind(postController));
router.post("/", postController.create.bind(postController));
router.get("/:id/edit", postController.showEditForm.bind(postController));
router.post("/:id/edit", postController.update.bind(postController));
router.post("/:id/delete", postController.delete.bind(postController));

export default router;
