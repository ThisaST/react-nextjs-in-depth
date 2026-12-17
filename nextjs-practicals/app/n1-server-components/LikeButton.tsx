"use client";
// ☝️ This directive marks the boundary: this file AND everything it imports become part of the browser bundle.
// Use client components only for interactivity: state, effects, event handlers, browser APIs.

import { useState } from "react";

export function LikeButton({ productName }: { productName: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <button
      onClick={() => setLiked((l) => !l)}
      aria-pressed={liked}
      title={`Like ${productName}`}
      style={{ padding: "2px 10px" }}
    >
      {liked ? "💙 Liked" : "🤍 Like"}
      <span className="tag client">CLIENT</span>
    </button>
  );
}
