"use client";
import { Snippet } from "@/lib/types";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { IoCopyOutline } from "react-icons/io5";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { IoMdBookmark } from "react-icons/io";
import { FiEye } from "react-icons/fi";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import Link from "next/link";
import Modal from "./Modal";
import CodeModal from "./CodeModal";
import { getLanguageData } from "@/lib/data";

interface SnippetCardProps {
  snippet: Snippet;
  onDelete: (id: number) => void;
}

const SnippetCard = ({ snippet, onDelete }: SnippetCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const checkLiked = async () => {
      const { data, error } = await supabase
        .from("snippet")
        .select("liked")
        .eq("id", snippet.id);
      if (error) {
        toast.error("An error occurred while fetching the snippet");
      } else {
        setIsLiked(data[0].liked);
      }
    };
    checkLiked();
  }, [snippet.id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    toast.success("Code copied to clipboard!");
  };

  const handleDelete = async () => {
    const { data, error } = await supabase
      .from("snippet")
      .delete()
      .eq("id", snippet.id);
    if (error) {
      toast.error("An error occurred while deleting the snippet");
    } else {
      toast.success("Snippet deleted successfully");
      console.log(data);
      onDelete(Number(snippet.id));
    }
  };

  const handleLiked = async () => {
    const { data, error } = await supabase
      .from("snippet")
      .update({ liked: !isLiked })
      .eq("id", snippet.id);
    if (error) {
      toast.error("An error occurred while adding snippet to bookmarks");
    }
    if (isLiked) {
      toast.success("Removed from bookmarks");
    } else {
      toast.success("Added to bookmarks!");
    }
    console.log(data);
    setIsLiked(!isLiked);
  };

  const LangIcon = getLanguageData(snippet.language);
  const previewLines = snippet.code.split("\n").slice(0, 12).join("\n");

  return (
    <div className="snippet-card flex flex-col h-[480px] rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-700/40 shadow-md hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-[#13192b]">
      
      {/* Card Header */}
      <div className="flex justify-between items-start px-4 pt-4 pb-3 border-b border-slate-100 dark:border-slate-700/40">
        <div className="flex-1 min-w-0 mr-3">
          <p className="font-bold text-base text-slate-800 dark:text-slate-100 truncate leading-tight">
            {snippet.title}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {LangIcon?.icon({ size: 15, color: LangIcon.color })}
            <span className="text-xs font-medium">{LangIcon?.name ?? snippet.language}</span>
            {snippet.tags && (
              <>
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <span className="text-xs truncate text-slate-400 dark:text-slate-500">{snippet.tags}</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={handleLiked}
          aria-label="Toggle bookmark"
          className={`shrink-0 p-1.5 rounded-lg transition-all duration-200 ${
            isLiked
              ? "text-violet-500 bg-violet-50 dark:bg-violet-500/10"
              : "text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-500/10"
          }`}
        >
          <IoMdBookmark size={18} />
        </button>
      </div>

      {/* Code Preview */}
      <div
        className="relative flex-1 overflow-hidden cursor-pointer group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setShowCodeModal(true)}
      >
        {/* Hover overlay */}
        <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${hovered ? "opacity-100" : "opacity-0"} bg-black/60 backdrop-blur-[2px]`}>
          <div className="flex items-center gap-2 px-4 py-2 bg-violet-500 hover:bg-violet-600 rounded-xl text-white text-sm font-semibold shadow-lg shadow-violet-500/30 transition-colors">
            <FiEye size={16} />
            View full snippet
          </div>
        </div>

        <SyntaxHighlighter
          style={atomOneDark}
          showLineNumbers
          language={snippet.language.toLowerCase()}
          customStyle={{
            margin: 0,
            padding: "1rem",
            height: "100%",
            fontSize: "11.5px",
            lineHeight: "1.6",
            background: "#0d1117",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          }}
          lineNumberStyle={{
            minWidth: "2em",
            paddingRight: "1em",
            color: "#2d3748",
            userSelect: "none",
            fontSize: "10px",
          }}
        >
          {previewLines}
        </SyntaxHighlighter>

        {/* Fade gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0d1117] to-transparent pointer-events-none" />
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700/40 bg-slate-50/50 dark:bg-[#0f1623]/60">
        <button
          onClick={handleCopy}
          aria-label="Copy code"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 transition-colors px-2 py-1 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-500/10"
        >
          <IoCopyOutline size={15} />
          <span>Copy</span>
        </button>

        <div className="flex items-center gap-1">
          <Link
            aria-label="Edit snippet"
            href={`/edit/${snippet.id}`}
            className="p-2 text-slate-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-500/10 rounded-lg transition-all duration-200"
          >
            <FaEdit size={14} />
          </Link>
          <button
            onClick={() => setOpen(true)}
            aria-label="Delete snippet"
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all duration-200"
          >
            <FaTrashCan size={14} />
          </button>
        </div>
      </div>

      <CodeModal
        snippet={snippet}
        isOpen={showCodeModal}
        onClose={() => setShowCodeModal(false)}
      />
      {open && (
        <Modal
          open={open}
          setOpen={setOpen}
          onDelete={() => {
            handleDelete();
            setOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default SnippetCard;
