import postService from "../services/postService.js";

class PostController {
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts", { posts });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async showNewForm(req, res) {
        const users = await postService.getUsers();
        res.render("posts-new", { users });
    }

    async create(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            const hashtagsArray = hashtags
                ? hashtags.split(",").map(h => h.trim().replace("#", ""))
                : [];
            await postService.createPost(userId, {
                title,
                content,
                hashtags: hashtagsArray,
                imageUrl
            });
            res.redirect("/posts");
        } catch (error) {
            res.render("posts-new", { error: error.message });
        }
    }

    async showEditForm(req, res) {
        try {
            const post = await postService.getPostById(req.params.id);
            const users = await postService.getUsers();
            if (!post) return res.status(404).send("Post no encontrado");
            res.render("posts-edit", { post, users });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { title, content, hashtags, imageUrl } = req.body;
            const hashtagsArray = hashtags
                ? hashtags.split(",").map(h => h.trim().replace("#", ""))
                : [];
            await postService.updatePost(req.params.id, {
                title,
                content,
                hashtags: hashtagsArray,
                imageUrl,
                updatedAt: new Date()
            });
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new PostController();
