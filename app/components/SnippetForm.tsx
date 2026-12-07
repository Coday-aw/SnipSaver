"use client";
import { AllLanguages, getLanguageData } from "@/lib/data";
import React, { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import toast from "react-hot-toast";
import { Snippet } from "@/lib/types";
import CodeEditor from "./CodeEditor";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { FiPlus } from "react-icons/fi";

type SnippetFormData = Omit<Snippet, "id">;

const SnippetForm = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(AllLanguages[0].name);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const { userId } = useAuth();

  const [formData, setFormData] = useState<SnippetFormData>({
    title: "",
    creator: userId,
    language: AllLanguages[0].name,
    tags: "",
    code: "",
    liked: false,
  } as SnippetFormData);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.title || !formData.language || !formData.tags || !formData.code) {
      toast.error("Please fill all the fields");
      return;
    }

    setSaving(true);
    const { data, error } = await supabase.from("snippet").insert([
      {
        title: formData.title,
        language: formData.language,
        tags: formData.tags,
        code: formData.code,
        liked: formData.liked,
        creator: userId,
      },
    ]);

    if (error) {
      toast.error("An error occurred while saving the snippet");
    } else {
      toast.success("Snippet saved successfully!");
      console.log(data);
      router.push("/dashboard");
    }

    setFormData({
      title: "",
      language: AllLanguages[0].name,
      tags: "",
      code: "",
      liked: false,
    } as SnippetFormData);
    setSaving(false);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLanguage(e.target.value);
    setFormData({ ...formData, language: e.target.value });
  };

  const selectedLangObj = getLanguageData(selectedLanguage);

  return (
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
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          value={formData.title}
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
              {selectedLangObj?.icon({ size: 18, color: selectedLangObj.color })}
            </div>
            <select
              id="language"
              name="language"
              value={selectedLanguage}
              onChange={handleLanguageChange}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 dark:text-slate-100 transition-all appearance-none cursor-pointer"
            >
              {AllLanguages.map((language) => (
                <option key={language.name} value={language.name}>
                  {language.name}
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
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            value={formData.tags}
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
          value={formData.code}
          language={selectedLanguage}
          onChange={(value) => setFormData({ ...formData, code: value })}
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 rounded-xl shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FiPlus size={16} />
          {saving ? "Creating..." : "Create Snippet"}
        </button>
      </div>
    </form>
  );
};

export default SnippetForm;
