"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import toast, { Toaster } from "react-hot-toast";
import { Snippet } from "@/lib/types";
import { AllLanguages, getLanguageData } from "@/lib/data";
import CodeEditor from "../../../components/CodeEditor";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft, FiSave } from "react-icons/fi";

function EditPage() {
  const params = useParams();
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [tags, setTags] = useState("");
  const [code, setCode] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchSnippet = async () => {
      const { data, error } = await supabase
        .from("snippet")
        .select("*")
        .eq("id", params.id)
        .single();
      if (error) {
        console.log(error);
        toast.error("An error occurred while fetching the snippet");
      } else {
        setTitle(data.title);
        setLanguage(data.language);
        setTags(data.tags);
        setCode(data.code);
      }
    };
    fetchSnippet();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const { data, error } = await supabase
      .from("snippet")
      .update({ title, language, tags, code })
      .eq("id", params.id);

    if (error) {
      toast.error("An error occurred while updating the snippet");
    } else {
      toast.success("Snippet updated successfully!");
      console.log(data);
      router.push("/dashboard");
    }
    setSaving(false);
  };

  const selectedLangIcon = getLanguageData(language);

  return (
    <div className="max-w-4xl mx-auto">
      <Toaster />

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Edit Snippet</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Make changes and save your snippet</p>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-violet-500 dark:text-slate-400 dark:hover:text-violet-400 transition-colors"
        >
          <FiArrowLeft size={16} />
          Back to dashboard
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 bg-white/70 dark:bg-[#0f1623]/80 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/30 shadow-xl shadow-slate-100/50 dark:shadow-black/30 p-6 rounded-2xl"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            name="title"
            id="title"
            placeholder="My awesome snippet..."
            className="w-full px-3 py-2.5 text-sm bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 dark:text-slate-100 placeholder:text-slate-400 transition-all"
          />
        </div>

        {/* Language + Tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Language
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                {selectedLangIcon?.icon({ size: 18, color: selectedLangIcon.color })}
              </div>
              <select
                onChange={(e) => setLanguage(e.target.value)}
                id="language"
                name="language"
                value={language}
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 dark:text-slate-100 transition-all appearance-none cursor-pointer"
              >
                {AllLanguages.map((lang) => (
                  <option key={lang.name} value={lang.name}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Tags
            </label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              type="text"
              name="tags"
              id="tags"
              placeholder="React, Hook, State..."
              className="w-full px-3 py-2.5 text-sm bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 dark:text-slate-100 placeholder:text-slate-400 transition-all"
            />
          </div>
        </div>

        {/* Code Editor */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Code
          </label>
          <CodeEditor
            value={code}
            language={language}
            onChange={(newValue) => setCode(newValue)}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <Link
            href="/dashboard"
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl transition-all duration-200"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 rounded-xl shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FiSave size={15} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPage;
