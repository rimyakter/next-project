import React from "react";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "Blog-1",
      content: "This is the content of the first blog post.",
    },
    {
      id: 2,
      title: "Blog-2",
      content: "This is the content of the second blog post.",
    },
  ];
  return (
    <main className="mt-10">
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
