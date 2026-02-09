import React, { useState } from "react";
import {
  Copy,
  CheckCircle2,
  Download,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function CodeBlock({
  code,
  language = "javascript",
  showLineNumbers = true,
  maxHeight = "400px",
  filename = "",
}) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const formatCode = (codeStr) => {
    if (!codeStr) return "";
    if (language === "json") {
      try {
        return JSON.stringify(JSON.parse(codeStr), null, 2);
      } catch {
        return codeStr;
      }
    }
    return codeStr
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "  ")
      .replace(/\\r/g, "");
  };

  const formattedCode = formatCode(code);
  const lines = formattedCode.split("\n");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formattedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCode = () => {
    const blob = new Blob([formattedCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || `code.${getExtension(language)}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getExtension = (lang) => {
    const extensions = {
      javascript: "js",
      typescript: "ts",
      python: "py",
      java: "java",
      html: "html",
      css: "css",
      json: "json",
      jsx: "jsx",
    };
    return extensions[lang?.toLowerCase()] || "txt";
  };

  const getLanguageColor = () => {
    const colors = {
      javascript: "bg-yellow-500",
      typescript: "bg-blue-500",
      python: "bg-green-500",
      java: "bg-orange-500",
      html: "bg-red-500",
      css: "bg-purple-500",
      json: "bg-emerald-500",
      jsx: "bg-cyan-500",
    };
    return colors[language?.toLowerCase()] || "bg-slate-500";
  };

  const effectiveMaxHeight = isExpanded ? "80vh" : maxHeight;

  return (
    <motion.div
      className="relative group rounded-xl overflow-hidden border border-slate-700 bg-[#1e1e2e] shadow-2xl"
      layout
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#181825] border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          {filename && (
            <span className="text-xs text-slate-400 font-mono">{filename}</span>
          )}
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded ${getLanguageColor()} text-white`}
          >
            {language?.toUpperCase() || "CODE"}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-slate-400 hover:text-white hover:bg-slate-700 h-8 w-8 p-0"
          >
            {isExpanded ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={downloadCode}
            className="text-slate-400 hover:text-white hover:bg-slate-700 h-8 w-8 p-0"
          >
            <Download className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="text-slate-400 hover:text-white hover:bg-slate-700"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1 text-green-400" />
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1" />
                Copy
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code Content */}
      <div
        className="overflow-auto custom-scrollbar"
        style={{ maxHeight: effectiveMaxHeight }}
      >
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="hover:bg-[#262637] transition-colors">
                {showLineNumbers && (
                  <td className="select-none text-right pr-4 pl-4 py-0.5 text-slate-500 text-sm font-mono border-r border-slate-700/50 bg-[#181825] sticky left-0">
                    {index + 1}
                  </td>
                )}
                <td className="pl-4 pr-4 py-0.5">
                  <pre className="text-sm font-mono text-slate-200 whitespace-pre-wrap break-all">
                    <code>{line || " "}</code>
                  </pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-1.5 bg-[#181825] border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-500">
        <span>{lines.length} lines</span>
        <span>{formattedCode.length} characters</span>
      </div>
    </motion.div>
  );
}
