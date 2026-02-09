import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sparkles,
  Home,
  Lightbulb,
  Bug,
  Menu,
  X,
  History,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LocalStorage } from "@/utils/localStorage";

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recentProjects, setRecentProjects] = useState([]);
  const [recentSessions, setRecentSessions] = useState([]);

  useEffect(() => {
    setRecentProjects(LocalStorage.getProjects().slice(0, 5));
    setRecentSessions(LocalStorage.getDebugSessions().slice(0, 5));
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Projects", path: "/project-generator", icon: Lightbulb },
    { name: "Debugger", path: "/debugger", icon: Bug },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const clearAllData = () => {
    LocalStorage.clearAll();
    setRecentProjects([]);
    setRecentSessions([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl hidden sm:block">
                <span className="gradient-text">AI Career</span>
                <span className="text-slate-700"> Companion</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    className={`gap-2 ${
                      isActive(item.path)
                        ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/25"
                        : "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Button>
                </Link>
              ))}

              {/* History Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="gap-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50"
                  >
                    <History className="w-4 h-4" />
                    History
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  <DropdownMenuLabel className="flex items-center justify-between">
                    Recent Activity
                    {(recentProjects.length > 0 ||
                      recentSessions.length > 0) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs text-red-500 hover:text-red-600"
                        onClick={clearAllData}
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Clear All
                      </Button>
                    )}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  {recentProjects.length > 0 && (
                    <>
                      <DropdownMenuLabel className="text-xs text-slate-500">
                        Projects
                      </DropdownMenuLabel>
                      {recentProjects.map((project) => (
                        <DropdownMenuItem key={project.id} asChild>
                          <Link
                            to={`/project-results?id=${project.id}`}
                            className="cursor-pointer"
                          >
                            <Lightbulb className="w-4 h-4 mr-2 text-teal-500" />
                            <span className="truncate">
                              {project.title || "Untitled Project"}
                            </span>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </>
                  )}

                  {recentSessions.length > 0 && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="text-xs text-slate-500">
                        Debug Sessions
                      </DropdownMenuLabel>
                      {recentSessions.map((session) => (
                        <DropdownMenuItem key={session.id} asChild>
                          <Link
                            to={`/debugger-results?id=${session.id}`}
                            className="cursor-pointer"
                          >
                            <Bug className="w-4 h-4 mr-2 text-orange-500" />
                            <span className="truncate">
                              {session.title || "Untitled Session"}
                            </span>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </>
                  )}

                  {recentProjects.length === 0 &&
                    recentSessions.length === 0 && (
                      <div className="py-4 text-center text-sm text-slate-500">
                        No recent activity
                      </div>
                    )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/20 glass"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.path) ? "default" : "ghost"}
                      className={`w-full justify-start gap-2 ${
                        isActive(item.path)
                          ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white"
                          : "text-slate-600"
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.name}
                    </Button>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-16 min-h-screen">{children}</main>
    </div>
  );
}
