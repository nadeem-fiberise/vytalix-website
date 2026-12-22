"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Interactive 3D ventilator. The still picture shows until the model is drawn, and stays if it cannot load. */
export default function Ventilator3D({ className = "" }: { className?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source === frame.current?.contentWindow && event.data === "agvac-3d-ready") setReady(true);
    };
    window.addEventListener("message", onMessage);
    // Load once the page itself has finished, so the model never competes with it.
    let timer = 0;
    const load = () => {
      timer = window.setTimeout(() => frame.current?.setAttribute("src", "/models/agvac-pro-3d.html"), 300);
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", load);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <Image
        src="/products/avac-pro-front.png"
        alt="AGVAC PRO ventilator, front view"
        fill
        sizes="(min-width: 768px) 400px, 100vw"
        className={`object-contain pb-[90px] pt-5 transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}
      />
      <iframe
        ref={frame}
        title="Interactive 3D model of the AGVAC PRO ventilator"
        scrolling="no"
        className={`absolute inset-0 size-full border-0 bg-transparent transition-opacity duration-500 ${ready ? "" : "pointer-events-none opacity-0"}`}
      />
    </div>
  );
}
