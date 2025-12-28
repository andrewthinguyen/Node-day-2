const postModel = require("../models/post.model");

const getAll = (req, res) => {
  const posts = postModel.findAll();
  res.send({
    data: posts,
  });
};

const getOne = (req, res) => {
  const post = postModel.findOne(+req.params.id);
  res.send({
    data: post,
  });
};

const postMethod = async (req, res) => {
  const result = await postModel.createPost({
    title: req.body.title,
    content: req.body.content,
  });
  res.status(201).send({
    data: result,
  });
};

const putMethod = async (req, res) => {
  const result = await postModel.changePost(
    req.params.id,
    req.body.title,
    req.body.content
  );
  res.send({ data: result });
};

const deleteMethod = async (req, res) => {
  const result = await postModel.deletePost(req.params.id);
  res.send({ data: result });
};

module.exports = { getAll, postMethod, getOne, putMethod, deleteMethod };
