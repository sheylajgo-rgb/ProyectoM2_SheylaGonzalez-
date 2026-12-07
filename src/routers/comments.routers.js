import { Router } from 'express';
import { createComment,
         getCommentsByPost
        } from '../controllers/comments.controllers.js';

const router= Router();
router.post("/:postId/comments", createComment);
router.get("/:postId/comments", getCommentsByPost);

export default router;
