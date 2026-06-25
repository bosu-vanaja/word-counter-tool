"use client";

import { useState } from "react";

export default function Page() {
  const [text, setText] = useState("");

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const sentences =
    text.trim() === ""
      ? 0
      : text.split(/[.!?]+/).filter(Boolean).length;

  return (
    <div className="container">

      <h1>Word Counter Tool</h1>

      {/* REQUIRED FOR SUBMISSION */}
      <p><b>Name:</b> Bosu Vanaja</p>
      <p><b>Email:</b> bosuvanaja@gmail.com</p>

      <textarea
        placeholder="Type or paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="card">
        <p>Words: {words}</p>
        <p>Characters: {chars}</p>
        <p>Sentences: {sentences}</p>
      </div>

      {/* REQUIRED BUTTON */}
      <a
        href="https://digitalheroesco.com"
        target="_blank"
        className="btn"
      >
        Built for Digital Heroes
      </a>

    </div>
  );
}