
const { loadDB, saveDB } = require("../../utils/jsonDB.js");

let db = [];
let commentId = 0;

loadDB("comments").then((result) => {
  db = result;
  commentId = db.reduce((max, comment) => Math.max(max, comment.id), 0);
});

const commentModel = {
  findAll() {
    return db;
  },
  findOne(id) {
    id = Number(id);
    return db.find((comment) => comment.id === id);
  },
  async createComment(comment) {
    const newComment = {
      id: ++commentId,
      postId: Number(comment.postId),
      content: comment.content,
      createdAt: new Date().toISOString(),
    };
    db.push(newComment);
    await saveDB("comments", db);
    return newComment;
  },
  async updateComment(id, newContent) {
    id = Number(id);
    const updateComment = db.find((comment) => comment.id === id);
    if (!updateComment) return null;
    updateComment.content = newContent;
    await saveDB("comments", db);
    return updateComment;
  },
  async deleteComment(id) {
    id = Number(id);
    const commentIndex = db.findIndex((comment) => comment.id === id);
    if (commentIndex === -1) return false;
    db.splice(commentIndex, 1);
    await saveDB("comments", db);
    return true;
  },
};

module.exports = commentModel;
