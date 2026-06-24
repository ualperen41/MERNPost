const PostSchema = require("../models/post.js");

const getPosts = async (req, res) => {
  try {
    const getPosts = await PostSchema.find();
    res.status(200).json(getPosts);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const createPost = async (req, res) => {
  try {
     console.log("BODY:", req.body);
    const NewPost = await PostSchema.create(req.body);
    res.status(200).json(NewPost);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const updatePost = await PostSchema.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updatePost);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await PostSchema.findByIdAndDelete(id);
    res.status(200).json({ msg: "Silme işlemi başarılı" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

module.exports= {
    getPosts,
    createPost,
    updatePost,
    deletePost,
}
