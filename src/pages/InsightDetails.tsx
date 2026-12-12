
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPostById } from "../Services/postService";
import type { Post } from "../types/post";

function InsightDetails() {

    // Get post ID from URL
    const { postId } = useParams();

    // Store selected post
    const [post, setPost] = useState<Post | null>(null);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Error state
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function getPost() {

            try {
                setLoading(true);
                setError("");
                setPost(null);

                const id = Number(postId);

                if (!Number.isInteger(id) || id < 1 || id > 100) {
                    throw new Error("Invalid post ID");
                }

                const data = await fetchPostById(
                    id,
                    controller.signal
                );

                setPost(data);

            } catch (err) {

                if (
                    err instanceof Error &&
                    err.name === "AbortError"
                ) {
                    return;
                }

                setError("Post not found. Please check the post ID.");

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        getPost();

        return () => {
            controller.abort();
        };

    }, [postId]);

    return (
        <section className="insight-details">

            <Link to="/insights" className="back-link">
                ← Back to Insights
            </Link>

            {loading && <p>Loading post details...</p>}

            {!loading && error && (
                <div className="error-message">
                    <h2>Oops!</h2>
                    <p>{error}</p>
                </div>
            )}

            {!loading && !error && post && (
                <article className="detail-card">

                    <span>INSIGHT #{post.id}</span>

                    <h1>{post.title}</h1>

                    <p>{post.body}</p>

                </article>
            )}

        </section>
    );
}

export default InsightDetails;
