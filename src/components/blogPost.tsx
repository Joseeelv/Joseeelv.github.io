import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Copy, X } from "lucide-react";
import Divider from "./divider";
import { blogData } from "../data/blogData";
import { difficultyClass, platformClass } from "./blogMeta";

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? (root.scrollTop / max) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-16 left-0 z-40 h-0.5 bg-[#00ff41] shadow-[0_0_8px_#00ff41]"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  );
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  const [isCopied, setIsCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");

  if (!match) {
    return (
      <code className="border border-[#00ff41]/10 bg-[#00ff41]/5 px-1.5 py-0.5 font-mono text-sm text-[#00ff41]">
        {children}
      </code>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(children).replace(/\n$/, ""));
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // clipboard blocked (insecure context or permissions): nothing to do
    }
  };

  return (
    <div className="group my-6 overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a]">
      <div className="flex items-center justify-between border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="mr-2 flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#00ff41]/70" />
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
            {match[1]}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={isCopied ? "Copied to clipboard" : "Copy code"}
          className="flex cursor-pointer items-center gap-1.5 px-2 py-1 font-mono text-xs text-gray-500 transition-all duration-200 hover:bg-white/5 hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
        >
          {isCopied ? (
            <>
              <Check
                className="h-3.5 w-3.5 text-[#00ff41]"
                aria-hidden="true"
              />
              <span className="text-[#00ff41]">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="relative overflow-x-auto">
        <pre className="p-4 font-mono text-sm leading-relaxed text-gray-300">
          <code className={className}>{children}</code>
        </pre>
      </div>
    </div>
  );
}

export default function BlogPost({
  machine,
  markdown,
  heading,
  gallery,
}: {
  machine: string;
  markdown?: string;
  heading?: string;
  gallery?: string[];
}) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const meta = blogData.blogs.find(
    (blog) => blog.title.toLowerCase() === machine.toLowerCase(),
  );
  // Notion exports image captions as bare "!caption" lines; there is no image behind them.
  const content = markdown?.replace(/^!(?!\[)[^\n]*$/gm, "");
  const screenshots = gallery?.filter((src) => src !== meta?.image);

  useEffect(() => {
    if (!selectedImage) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#020617] pt-24 pb-20 text-gray-200">
      <ReadingProgress />

      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00ff41]/20 to-transparent" />
        <div className="absolute top-[10%] right-[5%] h-125 w-125 rounded-full bg-[#00ff41]/3 blur-[100px]" />
        <div className="absolute bottom-[10%] left-[5%] h-125 w-125 rounded-full bg-green-600/3 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          cd ../labs
        </Link>

        <header className="mb-14 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[#00ff41]/70">
            // {meta?.platform ?? "Security"}{" "}
            {heading?.endsWith("Gallery") ? "gallery" : "writeup"}
          </p>
          <h1 className="matrix-title mb-6 font-mono text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            {heading ?? `${machine} Walkthrough`}
          </h1>

          {meta && (
            <div className="flex flex-wrap justify-center gap-2 font-mono text-xs">
              {meta.platform && (
                <span
                  className={`border px-2 py-1 ${platformClass(meta.platform)}`}
                >
                  {meta.platform}
                </span>
              )}
              {meta.difficulty && (
                <span
                  className={`border px-2 py-1 ${difficultyClass(meta.difficulty)}`}
                >
                  {meta.difficulty}
                </span>
              )}
              {meta.os && (
                <span className="border border-[#00ff41]/30 bg-[#00ff41]/10 px-2 py-1 text-[#00ff41]">
                  {meta.os}
                </span>
              )}
            </div>
          )}

          {meta && meta.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {meta.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-[#1a1a1a] bg-[#0a0a0a] px-2 py-1 font-mono text-xs text-gray-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          <div className="mx-auto mt-8 w-32">
            <Divider />
          </div>

          {meta?.url && (
            <a
              href={meta.url.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 border border-[#00ff41]/30 bg-[#00ff41]/5 px-3 py-1.5 font-mono text-xs text-[#00ff41] transition-colors hover:bg-[#00ff41]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              View on {meta.platform ?? "platform"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </header>

        {markdown && (
          <article className="max-w-none">
            <ReactMarkdown
              rehypePlugins={[rehypeRaw]}
              components={{
                h1: ({ children }) => (
                  <h1 className="mt-12 mb-6 border-b border-[#1a1a1a] pb-2 font-mono text-3xl font-bold text-[#00ff41]">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mt-10 mb-4 flex items-center gap-2 font-mono text-2xl font-semibold text-green-200">
                    <span className="inline-block h-2 w-2 bg-[#00ff41]" />
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mt-8 mb-3 font-mono text-xl font-medium text-green-100/80">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="mb-5 font-sans leading-7 text-slate-300">
                    {children}
                  </p>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-medium text-[#00ff41] decoration-[#00ff41]/30 underline-offset-4 transition-all hover:text-[#00cc33] hover:underline"
                  >
                    {children}
                  </a>
                ),
                img: ({ src, alt }) => (
                  <span className="group relative my-8 block">
                    <span className="absolute -inset-1 rounded-lg bg-[#00ff41]/10 opacity-25 blur transition duration-500 group-hover:opacity-50" />
                    <button
                      type="button"
                      onClick={() => src && setSelectedImage(src)}
                      aria-label={`Open image: ${alt ?? "screenshot"}`}
                      className="relative block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
                    >
                      <img
                        src={src}
                        alt={alt ?? ""}
                        loading="lazy"
                        className="w-full border border-[#1a1a1a] bg-slate-900/50 transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </button>
                    {alt && (
                      <span className="mt-2 block text-center font-mono text-sm italic text-gray-500">
                        {alt}
                      </span>
                    )}
                  </span>
                ),
                code: CodeBlock,
                pre: ({ children }) => <>{children}</>,
                hr: () => <div className="my-12 border-t border-[#1a1a1a]" />,
                ul: ({ children }) => (
                  <ul className="mb-5 list-disc space-y-2 pl-6 marker:text-[#00ff41]">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-5 list-decimal space-y-2 pl-6 marker:text-[#00ff41]">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="leading-7 text-slate-300">{children}</li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-6 border-l-2 border-[#00ff41]/40 bg-[#00ff41]/5 px-4 py-2 text-slate-400 italic">
                    {children}
                  </blockquote>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">
                    {children}
                  </strong>
                ),
                table: ({ children }) => (
                  <div className="my-6 overflow-x-auto border border-[#1a1a1a]">
                    <table className="w-full border-collapse text-left text-sm">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border-b border-[#1a1a1a] bg-[#0a0a0a] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#00ff41]">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-[#1a1a1a] px-3 py-2 text-slate-300">
                    {children}
                  </td>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </article>
        )}

        {screenshots && screenshots.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 border-b border-[#1a1a1a] pb-2 font-mono text-2xl font-bold text-[#00ff41]">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {screenshots.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSelectedImage(src)}
                  aria-label={`Open screenshot ${index + 1}`}
                  className="group relative overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
                >
                  <img
                    src={src}
                    alt={`${machine} screenshot ${index + 1}`}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 border border-black/50 bg-black/70 px-1.5 py-0.5 font-mono text-xs text-gray-300">
                    {index + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <footer className="mt-16 flex items-center justify-between border-t border-[#1a1a1a] pt-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All labs
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
          >
            More writeups
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </footer>
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded screenshot"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          <div
            className="relative max-h-[90vh] max-w-7xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Expanded screenshot"
              className="max-h-[90vh] max-w-full object-contain shadow-2xl shadow-black"
            />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
              className="absolute top-4 right-4 cursor-pointer bg-black/50 p-2 text-gray-500 transition-colors hover:bg-black/70 hover:text-[#00ff41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff41]/60"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
