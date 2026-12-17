"use client";

import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Sparkles } from "lucide-react";

export function ReelThumbnail({
  thumb,
  keyword,
  title,
}: {
  thumb: string;
  keyword: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [thumb]);

  if (!thumb || failed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#182037] via-[#111629] to-[#07080d] border border-white/10 flex flex-col items-center justify-center p-4 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,187,17,0.18),transparent_60%)]" />
        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-[#fdbb11]">
          <Sparkles className="w-3.5 h-3.5" />
          {keyword || "GUIDE"}
        </span>
        <p className="relative z-10 mt-2 text-xs text-white/60 line-clamp-2 max-w-[85%]">
          {title}
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0e121f] border border-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export function MarkdownGuide({ content }: { content: string }) {
  return (
    <div className="prose-custom space-y-4 text-white/85 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-6 mb-3 tracking-tight">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-semibold text-white mt-8 mb-3 pb-2 border-b border-white/10">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-semibold text-[#fdbb11] mt-6 mb-2">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-base text-white/80 leading-7">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2 text-white/80">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2 text-white/80">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fdbb11] underline underline-offset-4 hover:text-[#e5a70b] transition-colors"
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-[#fdbb11] bg-white/[0.03] pl-4 py-2 pr-4 rounded-r-lg italic text-white/75">
              {children}
            </blockquote>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return (
                <code className="block w-full overflow-x-auto rounded-xl bg-[#0c101b] border border-white/10 p-4 text-sm font-mono text-white/90">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded-md bg-white/10 px-1.5 py-0.5 text-sm font-mono text-[#fdbb11]">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-xl">{children}</pre>
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-white/5 px-4 py-2.5 font-semibold text-white border-b border-white/10">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2.5 text-white/75 border-b border-white/5">
              {children}
            </td>
          ),
          hr: () => <hr className="my-6 border-white/10" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
