"use client";

import { useEffect } from "react";

export default function Preloader() {
  useEffect(() => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      if (document.readyState === "complete") {
        preloader.remove();
      } else {
        const handler = () => preloader.remove();
        window.addEventListener("load", handler);
        return () => window.removeEventListener("load", handler);
      }
    }
  }, []);

  return null;
}
