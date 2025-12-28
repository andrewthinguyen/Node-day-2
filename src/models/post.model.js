const { loadDB, saveDB } = require("../../utils/jsonDB.js");

let db = {};
let postId = 1;

loadDB("posts").then((result) => {
  db = result;
  //Hàm để luôn tăng Id lên
  postId = db.reduce((max, post) => {
    return Math.max(max, post.id);
  }, 0);
});

const postModel = {
  findAll() {
    return db;
  },
  findOne(id) {
    return db.find((post) => post.id === id);
  },
  createPost(post) {
    const newPost = {
      id: ++postId,
      createAt: new Date().toISOString(),
      ...post,
    };
    db.push(newPost);
    saveDB("posts", db);
    return newPost;
  },
  async changePost(id, newTitle, newContent) {
    id = Number(id);
    const updatePost = db.find((post) => post.id === id);
    if (!updatePost) return null;
    updatePost.title = newTitle;
    updatePost.content = newContent;
    await saveDB("posts", db);
    return updatePost;
  },
  async deletePost(id) {
    id = Number(id);
    const postIndex = db.findIndex((post) => post.id === id);
    db.splice(postIndex, 1);
    await saveDB("posts", db);
    return "Đã Xóa Thành Công";
  },
};

module.exports = postModel;
