"use client";
import SnippetForm from "../../components/SnippetForm";
import { FiPlus } from "react-icons/fi";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

function Page() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <FiPlus size={20} className="text-violet-500" />
            New Snippet
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Save a new code snippet to your library
          </p>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-violet-500 dark:text-slate-400 dark:hover:text-violet-400 transition-colors"
        >
          <FiArrowLeft size={15} />
          Back
        </Link>
      </div>

      <SnippetForm />
    </div>
  );
}

export default Page;
