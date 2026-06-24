const express = require("express")
const {getPosts, createPost,updatePost,deletePost} = require("../controllers/post.js");


const router = express.Router()

router.get("/getPosts", getPosts)           // GET - veri çekmek için
router.post("/createPost", createPost)      // POST - yeni veri oluşturmak için
router.patch("/updatePost/:id", updatePost) // PATCH - kısmi güncelleme için
router.delete("/deletePost/:id", deletePost) // DELETE - silme için



module.exports = router