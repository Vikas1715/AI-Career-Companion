import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { LocalStorage } from "@/utils/localStorage";
import CodeBlock from "@/components/CodeBlock";
import {
  Bug,
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Code,
  Calculator,
  Brain,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DebuggerResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = searchParams.get("id");
    if (!id) {
      navigate("/debugger");
      return;
    }
    const found = LocalStorage.getDebugSessionById(id);
    if (found) setSession(found);
    setLoading(false);
  }, [searchParams, navigate]);

  const getModeIcon = (mode) => {
    switch (mode) {
      case "code":
        return Code;
      case "math":
        return Calculator;
      case "logic":
        return Brain;
      default:
        return Bug;
    }
  };

  const getModeColor = (mode) => {
    switch (mode) {
      case "code":
        return "from-indigo-500 to-purple-600";
      case "math":
        return "from-teal-500 to-emerald-600";
      case "logic":
        return "from-orange-500 to-red-500";
      default:
        return "from-slate-500 to-slate-600";
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  if (!session)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <Bug className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Session not found</h2>
          <Link to="/debugger">
            <Button className="mt-4">Go to Debugger</Button>
          </Link>
        </Card>
      </div>
    );

  const analysis = session.analysis || {};
  const ModeIcon = getModeIcon(session.mode);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/debugger"
            className="inline-flex items-center text-slate-600 hover:text-orange-600 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Debugger
          </Link>
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getModeColor(session.mode)} flex items-center justify-center text-white shadow-lg`}
            >
              <ModeIcon className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-1">
                {session.title}
              </h1>
              <Badge className="bg-orange-100 text-orange-700 capitalize">
                {session.mode} Analysis
              </Badge>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Problem Identified
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{analysis.problem_identified}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bug className="w-5 h-5 text-red-500" />
                  Root Cause
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{analysis.root_cause}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5 text-indigo-600" />
                  Step-by-Step Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysis.steps?.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`border-2 rounded-xl p-5 cursor-pointer ${activeStep === index ? "border-orange-500 bg-orange-50" : "border-slate-200 hover:border-orange-200"}`}
                      onClick={() => setActiveStep(index)}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${activeStep === index ? "bg-orange-600 text-white" : "bg-slate-200 text-slate-600"}`}
                        >
                          {step.step_number || index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 mb-2">
                            {step.title}
                          </h4>
                          <p className="text-slate-600 text-sm">
                            {step.explanation}
                          </p>
                          {step.code_snippet && (
                            <div className="mt-3">
                              <CodeBlock
                                code={step.code_snippet}
                                language={session.language || "javascript"}
                                showLineNumbers={false}
                                maxHeight="200px"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-500" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Solution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 whitespace-pre-line">
                  {analysis.solution}
                </p>
              </CardContent>
            </Card>

            {session.mode === "code" && analysis.optimized_code && (
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-indigo-600" />
                    Corrected Code
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CodeBlock
                    code={analysis.optimized_code}
                    language={session.language || "javascript"}
                    maxHeight="350px"
                  />
                </CardContent>
              </Card>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {session.mode === "code" && session.input_code && (
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-sm">Original Code</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CodeBlock
                    code={session.input_code}
                    language={session.language || "javascript"}
                    maxHeight="200px"
                  />
                </CardContent>
              </Card>
            )}

            {(session.mode === "math" || session.mode === "logic") &&
              session.problem_description && (
                <Card className="border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm">Original Problem</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600">
                      {session.problem_description}
                    </p>
                  </CardContent>
                </Card>
              )}

            {analysis.tips?.length > 0 && (
              <Card className="border-0 bg-gradient-to-br from-yellow-50 to-amber-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-900">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Pro Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.tips.map((tip, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-amber-800"
                      >
                        <span className="text-yellow-500">💡</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <Card className="border-0 shadow-xl">
              <CardContent className="p-4">
                <Link to="/debugger">
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Debug Another
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
