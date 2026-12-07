"use client";
import AceEditor from "react-ace";

// Themes
import "ace-builds/src-noconflict/theme-one_dark";
import "ace-builds/src-noconflict/theme-github_dark";

// Language modes
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-typescript";
import "ace-builds/src-noconflict/mode-python";
import "ace-builds/src-noconflict/mode-java";
import "ace-builds/src-noconflict/mode-golang";
import "ace-builds/src-noconflict/mode-ruby";
import "ace-builds/src-noconflict/mode-php";
import "ace-builds/src-noconflict/mode-swift";
import "ace-builds/src-noconflict/mode-c_cpp";
import "ace-builds/src-noconflict/mode-csharp";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-css";
import "ace-builds/src-noconflict/mode-sql";

// Autocomplete extensions
import "ace-builds/src-noconflict/ext-language_tools";

const languageToMode: Record<string, string> = {
  javascript: "javascript",
  typescript: "typescript",
  python: "python",
  java: "java",
  go: "golang",
  ruby: "ruby",
  php: "php",
  swift: "swift",
  "c++": "c_cpp",
  "c#": "csharp",
  html: "html",
  css: "css",
  sql: "sql",
};

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
}

const CodeEditor = ({ value, onChange, language = "javascript" }: CodeEditorProps) => {
  const mode = languageToMode[language.toLowerCase()] ?? "javascript";

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700/60 shadow-2xl mt-2 ring-1 ring-violet-500/0 focus-within:ring-violet-500/40 transition-all duration-300">
      {/* Editor header bar */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#1a1f2e] border-b border-slate-700/60">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs text-slate-400 font-mono">
          {language.toLowerCase()}.{mode === "typescript" ? "ts" : mode === "python" ? "py" : mode === "csharp" ? "cs" : "js"}
        </span>
      </div>
      <AceEditor
        mode={mode}
        theme="one_dark"
        name="codeEditor"
        onChange={onChange}
        fontSize={14}
        lineHeight={22}
        showPrintMargin={false}
        showGutter={true}
        highlightActiveLine={true}
        value={value}
        setOptions={{
          enableBasicAutocompletion: true,
          enableLiveAutocompletion: true,
          enableSnippets: true,
          showLineNumbers: true,
          tabSize: 2,
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
        }}
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
        }}
        width="100%"
        height="420px"
      />
    </div>
  );
};

export default CodeEditor;
