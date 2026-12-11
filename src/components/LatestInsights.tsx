
import { useEffect, useState } from "react";
import { fetchPosts } from "../Services/postService";
import type { Post } from "../types/post";
import PostCard from "./PostCard";

function LatestInsights() {

    // Store API posts
    const [posts, setPosts] = useState<Post[]>([]);

    // Track loading
    const [loading, setLoading] = useState(true);

    // Store errors
    const [error, setError] = useState("");

    // Store search input
    const [search, setSearch] = useState("");

    // Trigger API refresh
    const [refresh, setRefresh] = useState(0);

    // Fetch posts when component loads or refresh changes
    useEffect(() => {

        const controller = new AbortController();

        async function getPosts() {

            try {
                setLoading(true);
                setError("");

                const data = await fetchPosts(controller.signal);

                setPosts(data);

            } catch (err) {

                if (err instanceof Error &&
                    err.name === "AbortError") {
                    return;
                }

                setError("Unable to load posts. Please try again.");

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        getPosts();

        // Cleanup function
        return () => {
            controller.abort();
        };

    }, [refresh]);

    // Filter posts according to search
    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="latest-insights">

            <div className="insights-header">

                <div>
                    <h2>Latest Insights</h2>
                    <p>Explore our latest articles and updates.</p>
                </div>

                <button
                    onClick={() => setRefresh((prev) => prev + 1)}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>

            </div>

            {/* Search */}
            <div className="insights-search">

                <input
                    type="text"
                    placeholder="Search posts by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                    <button onClick={() => setSearch("")}>
                        Clear Search
                    </button>
                )}

            </div>

            {/* Loading State */}
            {loading && <p>Loading posts...</p>}

            {/* Error State */}
            {!loading && error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={() => setRefresh((prev) => prev + 1)}>
                        Try Again
                    </button>
                </div>
            )}

            {/* Success and Empty States */}
            {!loading && !error && (

                <>
                    {posts.length === 0 ? (

                        <p>No posts available.</p>

                    ) : filteredPosts.length === 0 ? (

                        <p>No matching posts found.</p>

                    ) : (

                        <div className="insights-grid">

                            {filteredPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                />
                            ))}

                        </div>

                    )}
                </>

            )}

        </section>
    );
}

export default LatestInsights;
