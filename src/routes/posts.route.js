const express = require("express");

const postController = require("../controllers/post.controller");

const router = express.Router();

//Get All Posts

router.get("/", postController.getAll);

//Get 1 post

router.get("/:id", postController.getOne);

// Phương thức Post nhận title, content ,ID tự động và createdAt lấy ở hiện tại.
router.post("/", postController.postMethod);

// Phương thức Put nhận title và content để cập nhật post trả 404 nếu không tìm thấy
router.put("/:id", postController.putMethod);

// Phương thức Put nhận title và content để cập nhật post trả 404 nếu không tìm thấy
router.delete("/:id", postController.deleteMethod);

module.exports = router;
