import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { invokeGemini } from "@/utils/gemini";
import { LocalStorage } from "@/utils/localStorage";
import {
  Lightbulb,
  FileText,
  Sparkles,
  Loader2,
  BookOpen,
  Briefcase,
  GraduationCap,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProjectGenerator() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    input_type: "topic",
    input_text: "",
    domain: "",
    difficulty: "intermediate",
    target: "resume",
  });

  const domains = [
    "Web Development",
    "Mobile Development",
    "Machine Learning",
    "Data Science",
    "Cloud Computing",
    "DevOps",
    "Blockchain",
    "IoT",
    "Game Development",
    "Cybersecurity",
  ];
  const difficulties = [
    {
      value: "beginner",
      label: "Beginner",
      description: "Basic concepts, simple implementation",
    },
    {
      value: "intermediate",
      label: "Intermediate",
      description: "Moderate complexity, real-world features",
    },
    {
      value: "advanced",
      label: "Advanced",
      description: "Complex architecture, production-ready",
    },
  ];
  const targets = [
    {
      value: "college",
      label: "College Project",
      icon: GraduationCap,
      description: "Academic requirements",
    },
    {
      value: "resume",
      label: "Resume Builder",
      icon: Briefcase,
      description: "Impress recruiters",
    },
    {
      value: "hackathon",
      label: "Hackathon",
      icon: Rocket,
      description: "Quick MVP focus",
    },
    {
      value: "learning",
      label: "Learning",
      icon: BookOpen,
      description: "Concept mastery",
    },
  ];

  const generateProject = async () => {
    if (!formData.input_text.trim()) return;
    setLoading(true);

    try {
      const response = await invokeGemini({
        prompt: `You are an expert software architect. Generate a complete software project based on:

INPUT TYPE: ${formData.input_type}
INPUT CONTENT: ${formData.input_text}
DOMAIN: ${formData.domain || "Auto-detect"}
DIFFICULTY: ${formData.difficulty}
TARGET: ${formData.target}

Generate a comprehensive project with properly formatted code (correct indentation, line breaks).`,
        jsonSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            problem_statement: { type: "string" },
            real_world_use_case: { type: "string" },
            objectives: { type: "array", items: { type: "string" } },
            features: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  description: { type: "string" },
                },
              },
            },
            tech_stack: {
              type: "object",
              properties: {
                frontend: { type: "array" },
                backend: { type: "array" },
                database: { type: "array" },
                tools: { type: "array" },
              },
            },
            architecture: { type: "string" },
            data_flow: { type: "string" },
            folder_structure: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  path: { type: "string" },
                  type: { type: "string" },
                  description: { type: "string" },
                },
              },
            },
            code_files: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  filename: { type: "string" },
                  language: { type: "string" },
                  code: { type: "string" },
                  description: { type: "string" },
                },
              },
            },
            demo_plan: { type: "string" },
            resume_bullets: { type: "array", items: { type: "string" } },
          },
        },
      });

      const project = LocalStorage.saveProject({
        ...formData,
        ...response,
        status: "completed",
      });
      navigate(`/project-results?id=${project.id}`);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate project. Please check your API key.");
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white mb-6 shadow-xl">
            <Lightbulb className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Project Generator
          </h1>
          <p className="text-lg text-slate-600">
            Transform your study material into impressive, resume-ready projects
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                  Input Your Material
                </h2>

                <div className="flex gap-2 mb-6">
                  {["topic", "notes", "syllabus"].map((type) => (
                    <Button
                      key={type}
                      variant={
                        formData.input_type === type ? "default" : "outline"
                      }
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, input_type: type }))
                      }
                      className={
                        formData.input_type === type
                          ? "bg-teal-600 hover:bg-teal-700"
                          : ""
                      }
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Button>
                  ))}
                </div>

                <div className="mb-6">
                  <Label className="text-base font-semibold mb-2 block">
                    {formData.input_type === "topic"
                      ? "Enter Topic or Subject"
                      : "Paste Your Notes/Content"}
                  </Label>
                  <Textarea
                    placeholder={
                      formData.input_type === "topic"
                        ? "e.g., Machine Learning, React.js..."
                        : "Paste your study notes here..."
                    }
                    value={formData.input_text}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        input_text: e.target.value,
                      }))
                    }
                    className="min-h-[150px]"
                  />
                </div>

                <div className="mb-6">
                  <Label className="text-base font-semibold mb-2 block">
                    Domain (Optional)
                  </Label>
                  <Select
                    value={formData.domain}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, domain: value }))
                    }
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Auto-detect or select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      {domains.map((domain) => (
                        <SelectItem key={domain} value={domain}>
                          {domain}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="mb-6">
                  <Label className="text-base font-semibold mb-3 block">
                    Difficulty Level
                  </Label>
                  <div className="grid grid-cols-3 gap-3">
                    {difficulties.map((level) => (
                      <button
                        key={level.value}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            difficulty: level.value,
                          }))
                        }
                        className={`p-4 rounded-xl border-2 transition-all text-left ${formData.difficulty === level.value ? "border-teal-500 bg-teal-50" : "border-slate-200 hover:border-teal-200"}`}
                      >
                        <div className="font-semibold text-slate-900">
                          {level.label}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {level.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <Label className="text-base font-semibold mb-3 block">
                    Project Target
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {targets.map((target) => (
                      <button
                        key={target.value}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            target: target.value,
                          }))
                        }
                        className={`p-4 rounded-xl border-2 transition-all text-left flex items-start gap-3 ${formData.target === target.value ? "border-teal-500 bg-teal-50" : "border-slate-200 hover:border-teal-200"}`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${formData.target === target.value ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}
                        >
                          <target.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">
                            {target.label}
                          </div>
                          <div className="text-xs text-slate-500">
                            {target.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={generateProject}
                  disabled={!formData.input_text.trim() || loading}
                  className="w-full h-14 text-lg bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Project
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <Card className="border-0 bg-gradient-to-br from-teal-50 to-emerald-50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-teal-900 mb-4">
                  What You'll Get
                </h3>
                <div className="space-y-3">
                  {[
                    "Complete project structure",
                    "Working starter code",
                    "Tech stack recommendations",
                    "System architecture",
                    "Resume-ready bullet points",
                    "Demo presentation plan",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-teal-800"
                    >
                      <div className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">
                        ✓
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
