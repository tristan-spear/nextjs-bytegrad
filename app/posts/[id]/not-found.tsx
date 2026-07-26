import React from "react";

export default function NotFound() {
  return (
    <div className="text-center text-zinc-950">
      <h1 className="text-4xl font-semibold sm:text-5xl">Post not found</h1>
      <p className="mt-4 text-lg leading-8 text-zinc-700">
        The post you are looking for does not exist.
      </p>
    </div>
  );
}