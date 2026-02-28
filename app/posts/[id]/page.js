import Comments from "@/app/components/Comments";
import getPost from "@/lib/getPost";
import getPostComments from "@/lib/getPostComments";
import React, { Suspense } from "react";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const post = await getPost(id);

  return {
    title: post.title,
    description: post.body,
  };
}

export default async function SinglePost({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const postPromise = getPost(id);
  const commentsPromise = getPostComments(id);

  const post = await postPromise;

  // const [post, comments] = await Promise.all([postPromise, commentsPromise]);

  return (
    <div className="mt-6">
      <div>
        <h1 className="text-blue-500">{post.title}</h1>
        <p>{post.body}</p>
      </div>

      <Suspense fallback={<div>Loading comments...</div>}>
        <Comments commentsPromise={commentsPromise} />
      </Suspense>
    </div>
  );
}
