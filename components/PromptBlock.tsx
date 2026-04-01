"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PromptBlockProps {
  content: string;
  language?: string;
  className?: string;
}

export function PromptBlock({ content, language = "text", className }: PromptBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className={cn("relative group rounded-lg border bg-muted/50 p-4 font-mono text-sm", className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground uppercase">{language}</span>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-xs"
          onClick={copyToClipboard}
        >
          {copied ? (
            <>
              <Check className="mr-2 h-3 w-3" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-3 w-3" />
              Copiar
            </>
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap break-all">
        <code>{content}</code>
      </pre>
    </div>
  );
}
