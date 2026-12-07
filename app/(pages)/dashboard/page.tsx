"use client";
import Tags from "@/app/components/Tags";
import SnippetCard from "../../components/SnippetCard";
import { useSnippets } from "@/hooks/useSnippets";
import { useSnippets as useSnippetsContext } from "@/app/components/context/SnippetContext";
import Loader from "@/app/components/Loader";
import EmptyState from "@/app/components/EmptyState";
import { FiSearch } from "react-icons/fi";

function DashBoard() {
  const { snippets, loading, setSnippets } = useSnippets();
  const { searchQuery, selectedTag } = useSnippetsContext();

  const filteredSnippets = snippets.filter(
    (snippet) =>
      (snippet.title.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
        snippet.language.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase())) &&
      (selectedTag === "" ||
        snippet.tags
          .split(",")
          .map((tag) => tag.trim())
          .includes(selectedTag))
  );

  const handleDeleteSnippet = (id: number) => {
    setSnippets(snippets.filter((snippet) => Number(snippet.id) !== id));
  };

  const isSearchingOrFiltering = searchQuery.trim() !== "" || selectedTag !== "";

  if (loading) return <Loader />;

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            All Snippets
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {snippets.length} snippet{snippets.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      {/* Tag filters */}
      <Tags />

      {filteredSnippets.length === 0 ? (
        isSearchingOrFiltering ? (
          <div className="flex flex-col justify-center items-center mt-32 gap-3 text-slate-500 dark:text-slate-400">
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
              <FiSearch size={28} className="text-slate-400" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-1">No Results Found</h3>
              <p className="text-sm">No snippets match your search criteria.</p>
              {searchQuery && (
                <p className="text-xs mt-1 text-slate-400">
                  Searched for: &ldquo;<span className="font-semibold text-violet-500">{searchQuery}</span>&rdquo;
                </p>
              )}
              {selectedTag && (
                <p className="text-xs mt-0.5 text-slate-400">
                  Tag: &ldquo;<span className="font-semibold text-violet-500">{selectedTag}</span>&rdquo;
                </p>
              )}
            </div>
          </div>
        ) : (
          <EmptyState />
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredSnippets.map((snippet) => (
            <SnippetCard
              key={snippet.id}
              onDelete={handleDeleteSnippet}
              snippet={snippet}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DashBoard;
