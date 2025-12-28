
const commentModel = require("../models/comment.model");

const getAll = (req, res) => {
  const comments = commentModel.findAll();
  res.send({
    data: comments,
  });
};

const getOne = (req, res) => {
  const comment = commentModel.findOne(req.params.id);
  if (!comment) {
    return res.status(404).send({ message: "Comment not found" });
  }
  res.send({
    data: comment,
  });
};

const postMethod = async (req, res) => {
  const result = await commentModel.createComment({
    postId: req.body.postId,
    content: req.body.content,
  });
  res.status(201).send({
    data: result,
  });
};

const putMethod = async (req, res) => {
  const result = await commentModel.updateComment(req.params.id, req.body.content);
  if (!result) {
    return res.status(404).send({ message: "Comment not found" });
  }
  res.send({ data: result });
};

const deleteMethod = async (req, res) => {
  const result = await commentModel.deleteComment(req.params.id);
  if (!result) {
    return res.status(404).send({ message: "Comment not found" });
  }
  res.status(204).send();
};

module.exports = { getAll, postMethod, getOne, putMethod, deleteMethod };
