
const express = require("express");

const commentController = require("../controllers/comment.controller");

const router = express.Router();

router.get("/", commentController.getAll);

router.get("/:id", commentController.getOne);

router.post("/", commentController.postMethod);

router.put("/:id", commentController.putMethod);

router.delete("/:id", commentController.deleteMethod);

module.exports = router;
