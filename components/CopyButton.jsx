"use client";
import { useState } from "react";

export default function CopyButton({ text }) {
  const [done, setDone] = useState(false);

  function flash() {
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  }
  function fallback() {
    const a = document.createElement("textarea");
    a.value = text;
    a.style.position = "fixed";
    a.style.opacity = "0";
    document.body.appendChild(a);
    a.select();
    try { document.execCommand("copy"); flash(); } catch (e) {}
    document.body.removeChild(a);
  }
  function copy() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flash, fallback);
    } else fallback();
  }

  return (
    <button className="copy" type="button" onClick={copy}>
      {done ? "Copied" : "Copy"}
    </button>
  );
}
