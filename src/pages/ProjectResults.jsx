import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { LocalStorage } from "@/utils/localStorage";
import CodeBlock from "@/components/CodeBlock";
import {
  Lightbulb,
  Download,
  Copy,
  CheckCircle2,
  Target,
  Layers,
  Code,
  Folder,
  FileCode,
  Briefcase,
  ArrowLeft,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  File,
  FolderOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProjectResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(null);
  const [expandedFolders, setExpandedFolders] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (!id) {
      navigate("/project-generator");
      return;
    }
    const found = LocalStorage.getProjectById(id);
    if (found) {
      setProject(found);
      if (found.code_files?.length > 0) setSelectedFile(found.code_files[0]);
    }
    setLoading(false);
  }, [searchParams, navigate]);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadProject = () => {
    const content = `PROJECT: ${project.title}\n\nPROBLEM: ${project.problem_statement}\n\nOBJECTIVES:\n${project.objectives?.map((o, i) => `${i + 1}. ${o}`).join("\n")}\n\nFEATURES:\n${project.features?.map((f) => `- ${f.name}: ${f.description}`).join("\n")}\n\nRESUME BULLETS:\n${project.resume_bullets?.map((b) => `• ${b}`).join("\n")}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.title?.replace(/\s+/g, "-")}-project.txt`;
    a.click();
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  if (!project)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <Lightbulb className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Project not found</h2>
          <Link to="/project-generator">
            <Button className="mt-4">Generate New Project</Button>
          </Link>
        </Card>
      </div>
    );

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/project-generator"
            className="inline-flex items-center text-slate-600 hover:text-teal-600 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Generator
          </Link>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-teal-100 text-teal-700">
                  {project.difficulty}
                </Badge>
                <Badge variant="outline">{project.domain || "General"}</Badge>
                <Badge variant="outline">{project.target}</Badge>
              </div>
            </div>
            <Button
              onClick={downloadProject}
              className="bg-gradient-to-r from-teal-600 to-emerald-600"
            >
              <Download className="w-4 h-4 mr-2" />
              Download All
            </Button>
          </div>
        </motion.div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full justify-start bg-white border shadow-sm p-1 rounded-xl mb-6 flex-wrap">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="resume">Resume</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-teal-600" />
                  Problem Statement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{project.problem_statement}</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Real-World Use Case
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{project.real_world_use_case}</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {project.objectives?.map((objective, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-600 text-white text-sm flex items-center justify-center">
                        {index + 1}
                      </span>
                      <p className="text-slate-700">{objective}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-600" />
                  Tech Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.entries(project.tech_stack || {}).map(
                    ([category, items]) =>
                      items?.length > 0 && (
                        <div
                          key={category}
                          className="bg-slate-50 rounded-xl p-4"
                        >
                          <h4 className="font-semibold capitalize mb-2">
                            {category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {items.map((item, i) => (
                              <Badge
                                key={i}
                                variant="secondary"
                                className="bg-white"
                              >
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ),
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Features & Modules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.features?.map((feature, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-xl hover:border-teal-300"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 text-sm flex items-center justify-center">
                          {index + 1}
                        </span>
                        {feature.name}
                      </h4>
                      <p className="text-slate-600 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="code">
            <div className="grid lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-xl lg:col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileCode className="w-4 h-4" />
                    Files
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                  <div className="space-y-1">
                    {project.code_files?.map((file, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedFile(file)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedFile?.filename === file.filename ? "bg-teal-100 text-teal-900" : "hover:bg-slate-100"}`}
                      >
                        <div className="flex items-center gap-2">
                          <Code className="w-4 h-4" />
                          <span className="truncate">{file.filename}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-xl lg:col-span-3">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {selectedFile?.filename || "Select a file"}
                  </CardTitle>
                  <p className="text-xs text-slate-500 mt-1">
                    {selectedFile?.description}
                  </p>
                </CardHeader>
                <CardContent className="p-0">
                  {selectedFile ? (
                    <CodeBlock
                      code={selectedFile.code}
                      language={selectedFile.language}
                      filename={selectedFile.filename}
                      maxHeight="500px"
                    />
                  ) : (
                    <div className="p-8 text-center text-slate-500">
                      Select a file to view code
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resume">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-indigo-600" />
                    Resume-Ready Bullet Points
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(
                        project.resume_bullets?.join("\n• "),
                        "resume",
                      )
                    }
                  >
                    {copied === "resume" ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy All
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.resume_bullets?.map((bullet, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl group"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-sm flex items-center justify-center">
                        •
                      </span>
                      <p className="text-slate-700 flex-1">{bullet}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100"
                        onClick={() =>
                          copyToClipboard(bullet, `bullet-${index}`)
                        }
                      >
                        {copied === `bullet-${index}` ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <Link to="/project-generator">
            <Button className="h-12 px-6 bg-gradient-to-r from-teal-600 to-emerald-600">
              <RefreshCw className="w-5 h-5 mr-2" />
              Generate Another
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
