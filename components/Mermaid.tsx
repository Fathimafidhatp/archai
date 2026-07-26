"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "default",
  securityLevel: "loose",
});

export default function Mermaid({
  chart,
}: {
  chart: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const renderChart = async () => {
      try {
        const code = chart.trim();

        // Wait until we have a complete graph
        if (!code.startsWith("graph")) return;

        // Validate first
        await mermaid.parse(code);

        const id =
          "mermaid-" + Math.random().toString(36).slice(2);

        const { svg } = await mermaid.render(id, code);

        ref.current!.innerHTML = svg;
      } catch {
        // Diagram is still streaming.
        // Ignore and wait for the next update.
      }
    };

    renderChart();
  }, [chart]);

  return (
    <div
      ref={ref}
      className="my-6 overflow-x-auto"
    />
  );
}