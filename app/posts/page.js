import getAllPosts from "@/lib/getAllPosts";
import Link from "next/link";
import React from "react";

export default async function Posts() {
  const posts = await getAllPosts();

  return (
    <div className="mt-6">
      <h1>All Posts ({posts.length})</h1>

      <ul>
        {posts.map((post) => (
          <li key={post.id} className="mb-4">
            <h2 className="text-lg font-bold">
              <Link href={`/posts/${post.id}`}>
                <span className="text-green-400">Post Title: </span>
                {post.title}
              </Link>
            </h2>
          </li>
        ))}
      </ul>
    </div>
  );
}
