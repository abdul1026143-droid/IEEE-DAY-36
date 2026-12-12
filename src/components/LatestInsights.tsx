
import { useEffect, useState } from "react";
import { fetchPosts } from "../Services/postService";
import type { Post } from "../types/post";
import PostCard from "./PostCard";

function LatestInsights() {

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {

        const controller = new AbortController();

        async function getPosts() {

            try {
                setLoading(true);
                setError("");

                const data = await fetchPosts(controller.signal);

                setPosts(data);

            } catch (err) {

                if (
                    err instanceof Error &&
                    err.name === "AbortError"
                ) {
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

        return () => {
            controller.abort();
        };

    }, [refresh]);

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="bg-slate-950 px-6 py-20 text-white">

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                    <div>
                        <span className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                            Our Blog
                        </span>

                        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                            Latest Insights
                        </h2>

                        <p className="mt-3 text-slate-400">
                            Explore our latest articles and updates.
                        </p>
                    </div>

                    <button
                        onClick={() => setRefresh((prev) => prev + 1)}
                        disabled={loading}
                        className="w-fit rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition duration-300 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Loading..." : "Refresh Posts"}
                    </button>

                </div>

                {/* Search */}

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">

                    <input
                        type="text"
                        placeholder="Search posts by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />

                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="rounded-lg border border-slate-700 px-5 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                            Clear Search
                        </button>
                    )}

                </div>

                {/* Loading State */}

                {loading && (
                    <div className="py-16 text-center">
                        <p className="animate-pulse text-lg text-cyan-400">
                            Loading posts...
                        </p>
                    </div>
                )}

                {/* Error State */}

                {!loading && error && (
                    <div className="mt-10 rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
                        <p className="text-red-400">{error}</p>

                        <button
                            onClick={() => setRefresh((prev) => prev + 1)}
                            className="mt-4 rounded-lg bg-red-500 px-5 py-2 font-semibold text-white transition hover:bg-red-600"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Posts */}

                {!loading && !error && (

                    <>
                        {posts.length === 0 ? (

                            <p className="py-16 text-center text-slate-400">
                                No posts available.
                            </p>

                        ) : filteredPosts.length === 0 ? (

                            <p className="py-16 text-center text-slate-400">
                                No matching posts found.
                            </p>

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

            </div>

        </section>
    );
}

export default LatestInsights;

