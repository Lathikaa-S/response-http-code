// Mock Data
const posts = [
  {
    id: "1",
    title: "First Blog Post",
    content: "This is the first blog post."
  },
  {
    id: "2",
    title: "Second Blog Post",
    content: "This is the second blog post."
  }
];

// =============================
// GET ALL POSTS
// =============================
exports.getAllPosts = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        posts: posts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: "Internal Server Error"
      }
    });
  }
};

// =============================
// GET POST BY ID
// =============================
exports.getPostById = (req, res) => {
  try {
    const postId = req.params.id;

    const post = posts.find(p => p.id === postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: {
          message: "Post not found"
        }
      });
    }

    res.status(200).json({
      success: true,
      data: {
        post: post
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: "Internal Server Error"
      }
    });
  }
};
