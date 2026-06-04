"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Description } from "@/components/layout/Description";
import { MapView } from "@/components/map/MapView";

export default function Home() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <main className="flex min-h-screen w-full flex-col bg-white">
      {!isFullscreen && <Header />}
      {!isFullscreen && <Description />}
      <div
        className={`w-full flex-1 flex flex-col ${isFullscreen ? "p-0 m-0" : "mx-auto my-6 max-w-7xl px-6"}`}
      >
        <MapView
          isFullscreen={isFullscreen}
          setIsFullscreen={setIsFullscreen}
        />
      </div>
    </main>
  );
}
