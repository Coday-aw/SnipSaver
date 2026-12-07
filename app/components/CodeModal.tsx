import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { IoClose } from "react-icons/io5";
import { IoCopyOutline } from "react-icons/io5";
import { FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";
import { Snippet } from "@/lib/types";
import { getLanguageData } from "@/lib/data";

interface CodeModalProps {
  snippet: Snippet;
  isOpen: boolean;
  onClose: () => void;
}

const CodeModal = ({ snippet, isOpen, onClose }: CodeModalProps) => {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen || !mounted) return null;

  const LangIcon = getLanguageData(snippet.language);
  const lineCount = snippet.code.split("\n").length;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Modal */}
      <div className="relative bg-[#0d1117] border border-slate-700/60 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl shadow-black/60 overflow-hidden animate-modal-in">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700/60 bg-[#161b22] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500/90" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
              <div className="w-3 h-3 rounded-full bg-green-500/90" />
            </div>

            <div className="w-px h-5 bg-slate-600 mx-1 shrink-0" />

            {LangIcon && (
              <span className="shrink-0">
                {LangIcon.icon({ size: 18, color: LangIcon.color })}
              </span>
            )}
            <h2 className="font-semibold text-slate-100 truncate">{snippet.title}</h2>
            <span className="shrink-0 text-xs text-slate-500 font-mono bg-slate-800 px-2 py-0.5 rounded-full">
              {LangIcon?.name ?? snippet.language}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 font-mono hidden sm:block">
              {lineCount} lines
            </span>
            <button
              onClick={handleCopy}
              title="Copy code"
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-slate-700/50 hover:bg-violet-500/20 hover:text-violet-400 text-slate-300 border border-slate-600/50 hover:border-violet-500/50 transition-all duration-200 cursor-pointer"
            >
              {copied ? (
                <>
                  <FiCheck size={14} className="text-green-400" />
                  <span className="hidden sm:inline text-green-400">Copied!</span>
                </>
              ) : (
                <>
                  <IoCopyOutline size={14} />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              title="Close"
              className="p-1.5 hover:bg-slate-700/60 text-slate-400 hover:text-slate-100 rounded-lg transition-all duration-200 cursor-pointer"
            >
              <IoClose size={18} />
            </button>
          </div>
        </div>

        {/* Code area */}
        <div className="flex-1 overflow-auto">
          <SyntaxHighlighter
            style={atomOneDark}
            showLineNumbers
            wrapLongLines={false}
            language={snippet.language.toLowerCase()}
            customStyle={{
              margin: 0,
              padding: "1.5rem",
              background: "#0d1117",
              fontSize: "13.5px",
              lineHeight: "1.7",
              fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
            }}
            lineNumberStyle={{
              minWidth: "3em",
              paddingRight: "1.5em",
              color: "#4a5568",
              userSelect: "none",
            }}
          >
            {snippet.code}
          </SyntaxHighlighter>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#161b22] border-t border-slate-700/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            {snippet.tags && (
              <>
                {snippet.tags.split(",").map((tag) => (
                  <span
                    key={tag.trim()}
                    className="px-2 py-0.5 bg-violet-500/10 text-violet-400 rounded-full border border-violet-500/20"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </>
            )}
          </div>
          <span className="text-xs text-slate-600 font-mono">ESC to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CodeModal;
