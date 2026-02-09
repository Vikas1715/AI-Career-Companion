import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ProjectGenerator from "./pages/ProjectGenerator";
import ProjectResults from "./pages/ProjectResults";
import Debugger from "./pages/Debugger";
import DebuggerResults from "./pages/DebuggerResults";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project-generator" element={<ProjectGenerator />} />
        <Route path="/project-results" element={<ProjectResults />} />
        <Route path="/debugger" element={<Debugger />} />
        <Route path="/debugger-results" element={<DebuggerResults />} />
      </Routes>
    </Layout>
  );
}