"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  ArrowLeft,
  Download,
  Copy,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Link from "next/link";

import Mermaid from "./Mermaid";

export function ArchitectureReport() {
  const [copied, setCopied] = useState(false);
  const [report, setReport] = useState("");

  useEffect(() => {
    const updateReport = () => {
      const data =
        sessionStorage.getItem("architectureReport") || "";

      setReport(data);

      console.log(data);
    };

    updateReport();

    window.addEventListener(
      "report-update",
      updateReport
    );

    return () => {
      window.removeEventListener(
        "report-update",
        updateReport
      );
    };
  }, []);

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(report);

    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");

    element.href =
      "data:text/markdown;charset=utf-8," +
      encodeURIComponent(report);

    element.download = "architecture-report.md";

    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link href="/design">
        <button className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Design
        </button>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Architecture Report
        </h1>

        <p className="mt-2 text-muted-foreground">
          AI Generated Software Architecture
        </p>

        <div className="mt-6 flex gap-3">
          <Button
            variant="outline"
            onClick={handleDownload}
          >
            <Download className="mr-2 h-4 w-4" />
            Download Markdown
          </Button>

          <Button
            variant="outline"
            onClick={handleCopyAll}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copy All
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-8">
        <div className="prose prose-slate dark:prose-invert max-w-none">

          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({
                inline,
                className,
                children,
                ...props
              }) {
                const code = String(children).trim();

                if (
                  !inline &&
                  className?.includes("language-mermaid")
                ) {
                  return <Mermaid chart={code} />;
                }

                return (
                  <code
                    className={className}
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
            }}
          >
            {report || "Generating architecture..."}
          </ReactMarkdown>

        </div>
      </div>
    </div>
  );
}