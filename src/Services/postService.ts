
import type { Post } from "../types/post";

export async function fetchPosts(
    signal?: AbortSignal
): Promise<Post[]> {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=8",
        { signal }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    const data: Post[] = await response.json();

    return data;
}





export async function fetchPostById(
    postId: number,
    signal?: AbortSignal
): Promise<Post> {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        { signal }
    );

    if (!response.ok) {
        throw new Error("Post not found");
    }

    const data: Post = await response.json();

    return data;
}
