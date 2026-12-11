
import type { Post } from "../types/post";

interface PostCardProps {
    post: Post;
}

function PostCard({ post }: PostCardProps) {
    return (
        <div className="post-card">
            <span>INSIGHT #{post.id}</span>

            <h3>{post.title}</h3>

            <p>{post.body}</p>
        </div>
    );
}

export default PostCard;
