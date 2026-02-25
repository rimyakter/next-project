import { notFound } from "next/navigation";
import React from "react";

export default async function SingleBlogPage({ params }) {
  // unwrap params
  const resolvedParams = await params;
  const { id } = resolvedParams;
  if (id === "3") {
    return notFound();
  }

  return (
    <div>
      <h1 className="mt-10">Blog ID: {id}</h1>
    </div>
  );
}
