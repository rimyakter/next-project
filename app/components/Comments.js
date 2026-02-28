import React from "react";

export default async function Comments({ commentsPromise }) {
  const comments = await commentsPromise;
  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold">Comments ({comments.length})</h2>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id} className="mb-4">
            <p className="text-sm font-semibold">{comment.name}</p>
            <p className="text-sm">{comment.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
