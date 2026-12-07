import { useSnippets as useSnippetsContext } from "@/app/components/context/SnippetContext";
import { useSnippets } from "@/hooks/useSnippets";

const Tags = () => {
  const { selectedTag, setSelectedTag } = useSnippetsContext();
  const { snippets } = useSnippets();

  const tagCount = snippets.reduce<Record<string, number>>((acc, snippet) => {
    snippet.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .forEach((t) => {
        acc[t] = (acc[t] || 0) + 1;
      });
    return acc;
  }, {});

  const tags = Object.keys(tagCount).sort();
  return (
    <>
      {tags.length > 0 ? (
        <div className="flex flex-row gap-2 overflow-x-auto pb-2 mb-5" style={{ scrollbarWidth: "none" }}>
          <button
            onClick={() => setSelectedTag("")}
            className={`shrink-0 px-4 py-1.5 text-sm rounded-full cursor-pointer font-medium flex items-center gap-1.5 border transition-all duration-200 ${
              selectedTag === ""
                ? "bg-gradient-to-r from-violet-500 to-violet-600 text-white border-transparent shadow-md shadow-violet-500/25"
                : "bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-400"
            }`}
          >
            <span>All</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedTag === "" ? "bg-white/25" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"}`}>{tags.length}</span>
          </button>

          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`shrink-0 px-4 py-1.5 text-sm rounded-full cursor-pointer font-medium flex items-center gap-1.5 border transition-all duration-200 ${
                selectedTag === tag
                  ? "bg-gradient-to-r from-violet-500 to-violet-600 text-white border-transparent shadow-md shadow-violet-500/25"
                  : "bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-400"
              }`}
            >
              <span>{tag}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedTag === tag ? "bg-white/25" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"}`}>{tagCount[tag] ?? 0}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">No tags found</p>
      )}
    </>

  );
};

export default Tags;
