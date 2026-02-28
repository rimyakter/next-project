import Link from "next/link";
import React from "react";

export const metadata = {
  title: "About Us",
  description: "This is the about page",
};

export default function AboutLayout({ children }) {
  return (
    <div className="mt-5">
      <nav>
        <ul className="flex gap-4 text-indigo-400 font-bold">
          <li>
            <Link href="/about/mission">Mission</Link>
          </li>
          <li>
            <Link href="/about/vision">Vision</Link>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
}
