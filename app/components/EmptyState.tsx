import { CiMedicalClipboard } from "react-icons/ci";
import { FiPlus } from "react-icons/fi";
import Link from "next/link";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  buttonText?: string;
}

function EmptyState({
  title = "No snippets yet",
  description = "Create your first snippet to start building your code library.",
  buttonText = "Create Snippet",
  icon,
}: EmptyStateProps) {
  const Icon = icon ?? <CiMedicalClipboard size={30} className="text-white" />;

  return (
    <div className="flex flex-col justify-center items-center mt-24 gap-6">
      <div className="flex flex-col items-center gap-4 text-center max-w-sm">
        {/* Animated icon */}
        <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-xl shadow-violet-500/30 animate-[iconFloat_3s_ease-in-out_infinite]">
          <span
            className="absolute inset-[-4px] rounded-[20px] opacity-20 blur-lg -z-10"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #06b6d4)" }}
          />
          {Icon}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{description}</p>
        </div>

        <Link
          href="/create"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 rounded-xl shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200"
        >
          <FiPlus size={16} />
          {buttonText}
        </Link>
      </div>
    </div>
  );
}

export default EmptyState;
