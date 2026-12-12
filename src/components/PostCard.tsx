
import { Link } from "react-router-dom";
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

            <Link
                to={`/insights/${post.id}`}
                className="read-more"
            >
                Read More →
            </Link>

        </div>
    );
}

export default PostCard;



