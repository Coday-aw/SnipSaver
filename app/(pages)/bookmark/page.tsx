"use client";
import { FiBookmark } from "react-icons/fi";
import SnippetCard from "../../components/SnippetCard";
import { useLikedSnippets } from "@/hooks/useSnippets";
import { useSnippets as useSnippetContext } from "@/app/components/context/SnippetContext";
import Loader from "@/app/components/Loader";
import EmptyState from "@/app/components/EmptyState";

function BookmarkPage() {
  const { snippets, loading, setSnippets } = useLikedSnippets();
  const { searchQuery } = useSnippetContext();

  const filteredSnippets = snippets.filter(
    (snippet) =>
      snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.language.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteSnippet = (id: number) => {
    setSnippets(snippets.filter((snippet) => Number(snippet.id) !== id));
  };

  if (loading) return <Loader />;

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-violet-50 dark:bg-violet-500/10 rounded-xl">
          <FiBookmark size={18} className="text-violet-500" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Bookmarks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {snippets.length} bookmarked snippet{snippets.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {filteredSnippets.length === 0 ? (
        <EmptyState
          title="No bookmarks yet"
          description={
            searchQuery
              ? "No matching bookmarked snippets found."
              : "Bookmark snippets to find them quickly here."
          }
          icon={<FiBookmark size={32} className="text-white" />}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredSnippets.map((snippet) => (
            <SnippetCard key={snippet.id} snippet={snippet} onDelete={handleDeleteSnippet} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookmarkPage;
