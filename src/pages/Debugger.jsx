import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { invokeGemini } from "@/utils/gemini";
import { LocalStorage } from "@/utils/localStorage";
import { Bug, Code, Calculator, Brain, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Debugger() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("code");
  const [formData, setFormData] = useState({
    input_code: "",
    language: "javascript",
    problem_description: "",
    error_message: "",
  });

  const modes = [
    {
      value: "code",
      label: "Code Debugger",
      icon: Code,
      description: "Debug code with step-by-step analysis",
      color: "from-indigo-500 to-purple-600",
    },
    {
      value: "math",
      label: "Math Solver",
      icon: Calculator,
      description: "Solve math problems with explanation",
      color: "from-teal-500 to-emerald-600",
    },
    {
      value: "logic",
      label: "Logic Reasoning",
      icon: Brain,
      description: "Analyze logical problems step by step",
      color: "from-orange-500 to-red-500",
    },
  ];

  const languages = [
    "JavaScript",
    "Python",
    "Java",
    "C++",
    "TypeScript",
    "Go",
    "Rust",
    "Ruby",
    "PHP",
  ];

  const analyzeCode = async () => {
    if (mode === "code" && !formData.input_code.trim()) return;
    if (
      (mode === "math" || mode === "logic") &&
      !formData.problem_description.trim()
    )
      return;
    setLoading(true);

    try {
      let prompt = "";
      if (mode === "code") {
        prompt = `Debug this ${formData.language} code:\n\n\`\`\`\n${formData.input_code}\n\`\`\`\n\n${formData.error_message ? `Error: ${formData.error_message}` : ""}${formData.problem_description ? `\nProblem: ${formData.problem_description}` : ""}\n\nProvide step-by-step analysis with corrected code.`;
      } else if (mode === "math") {
        prompt = `Solve this math problem with detailed steps:\n\n${formData.problem_description}`;
      } else {
        prompt = `Analyze this logic problem step by step:\n\n${formData.problem_description}`;
      }

      const response = await invokeGemini({
        prompt: prompt + "\n\nFormat all code with proper indentation.",
        jsonSchema: {
          type: "object",
          properties: {
            problem_identified: { type: "string" },
            root_cause: { type: "string" },
            steps: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  step_number: { type: "number" },
                  title: { type: "string" },
                  explanation: { type: "string" },
                  code_snippet: { type: "string" },
                },
              },
            },
            solution: { type: "string" },
            optimized_code: { type: "string" },
            tips: { type: "array", items: { type: "string" } },
          },
        },
      });

      const session = LocalStorage.saveDebugSession({
        title:
          mode === "code"
            ? `${formData.language} Debug`
            : mode === "math"
              ? "Math Problem"
              : "Logic Problem",
        mode,
        input_code: formData.input_code,
        language: formData.language,
        problem_description: formData.problem_description,
        error_message: formData.error_message,
        analysis: response,
        status: "completed",
      });

      navigate(`/debugger-results?id=${session.id}`);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to analyze. Please check your API key.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white mb-6 shadow-xl">
            <Bug className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Thinking Debugger
          </h1>
          <p className="text-lg text-slate-600">
            Debug code, solve math, and reason through logic with AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          {modes.map((m, index) => (
            <motion.button
              key={m.value}
              onClick={() => setMode(m.value)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`p-6 rounded-2xl border-2 transition-all text-left shadow-lg ${mode === m.value ? "border-transparent ring-2 ring-offset-2 ring-orange-500 bg-gradient-to-br from-orange-50 to-red-50" : "border-slate-200 hover:border-orange-200 bg-white"}`}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center mb-4 shadow-lg`}
              >
                <m.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1 text-lg">
                {m.label}
              </h3>
              <p className="text-sm text-slate-500">{m.description}</p>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              {mode === "code" ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <Label className="text-base font-semibold">Your Code</Label>
                    <Select
                      value={formData.language}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, language: value }))
                      }
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang} value={lang.toLowerCase()}>
                            {lang}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-[#1e1e2e] mb-4">
                    <div className="flex items-center gap-3 px-4 py-2 bg-[#181825] border-b border-slate-700">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <span className="text-xs text-slate-400 font-mono">
                        code.
                        {formData.language === "javascript"
                          ? "js"
                          : formData.language}
                      </span>
                    </div>
                    <Textarea
                      placeholder="// Paste your code here..."
                      value={formData.input_code}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          input_code: e.target.value,
                        }))
                      }
                      className="min-h-[200px] font-mono text-sm bg-[#1e1e2e] text-slate-100 border-0 focus:ring-0 rounded-none resize-none"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium mb-2 block">
                        Error Message (Optional)
                      </Label>
                      <Input
                        placeholder="Paste error message"
                        value={formData.error_message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            error_message: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium mb-2 block">
                        Problem Description (Optional)
                      </Label>
                      <Input
                        placeholder="Describe the issue"
                        value={formData.problem_description}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            problem_description: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Label className="text-base font-semibold mb-4 block">
                    {mode === "math" ? "Math Problem" : "Logic Problem"}
                  </Label>
                  <Textarea
                    placeholder={
                      mode === "math"
                        ? "Enter your math problem...\n\nExample: Solve 2x² + 5x - 3 = 0"
                        : "Enter your logic problem...\n\nExample: If all A are B, and all B are C..."
                    }
                    value={formData.problem_description}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        problem_description: e.target.value,
                      }))
                    }
                    className="min-h-[200px]"
                  />
                </>
              )}

              <Button
                onClick={analyzeCode}
                disabled={
                  loading ||
                  (mode === "code"
                    ? !formData.input_code.trim()
                    : !formData.problem_description.trim())
                }
                className="w-full h-14 text-lg mt-6 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    {mode === "code"
                      ? "Debug Code"
                      : mode === "math"
                        ? "Solve Problem"
                        : "Analyze Logic"}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
