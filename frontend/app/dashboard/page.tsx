"use client";

import { useEffect, useState, FormEvent, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  BookOpen,
  Plus,
  Play,
  Loader2,
  LogOut,
  Bot,
  Send,
  Sparkles,
  GraduationCap,
  MessageCircle,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Course = {
  id: number;
  title: string;
  description: string;
  thumbnail?: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function CourseCard({
  course,
  isInstructor,
  onEnroll,
  onView,
  index,
}: {
  course: Course;
  isInstructor: boolean;
  onEnroll: (id: number) => void;
  onView: (id: number) => void;
  index: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.05 }}
    >
      <Card className="group border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 hover:border-blue-500/40 transition-all duration-300 overflow-hidden">
        <div className="h-44 bg-linear-to-br from-blue-600/20 to-purple-600/20 relative overflow-hidden">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <BookOpen className="w-14 h-14 text-zinc-700" />
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent" />
        </div>
        <CardHeader>
          <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm">
            {course.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isInstructor ? (
            <Button
              variant="outline"
              className="w-full border-zinc-700 hover:border-blue-500 hover:text-blue-400"
              onClick={() => onView(course.id)}
            >
              <Play className="w-4 h-4 mr-2" />
              View Course
            </Button>
          ) : (
            <Button
              className="w-full"
              onClick={() => onEnroll(course.id)}
            >
              <GraduationCap className="w-4 h-4 mr-2" />
              Enroll Now
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user, token, logout, isLoading } = useAuth();
  const router = useRouter();

  const [courses, setCourses] = useState<Course[]>([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", description: "" });
  const [creating, setCreating] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const isInstructor = user?.role === "instructor";

  useEffect(() => {
    if (!token) {
      if (isLoading) return;
      router.push("/login");
      return;
    }
    fetchCourses();
  }, [token, router, isLoading]);

  const fetchCourses = async () => {
    try {
      setFetchLoading(true);
      const url = isInstructor
        ? `${process.env.NEXT_PUBLIC_API_URL}/courses/my`
        // : `${process.env.NEXT_PUBLIC_API_URL}/courses`;
        : `${process.env.NEXT_PUBLIC_API_URL}/courses/`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (e) {
      console.error("Failed to fetch courses:", e);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleCreateCourse = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCourse.title.trim()) return;

    try {
      setCreating(true);
      // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses`, {
       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCourse),
      });

      if (res.ok) {
        toast.success("Course created successfully!");
        setNewCourse({ title: "", description: "" });
        fetchCourses();
      } else {
        toast.error("Failed to create course");
      }
    } catch (err) {
      toast.error("Failed to create course");
    } finally {
      setCreating(false);
    }
  };

  const enrollCourse = async (courseId: number) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/courses/${courseId}/enroll`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.ok) {
        toast.success("Enrolled successfully!");
        fetchCourses();
      } else {
        toast.error("Enrollment failed");
      }
    } catch (err) {
      toast.error("Enrollment failed");
    }
  };

  const handleAIChat = async () => {
    if (!query.trim()) return;

    const userMsg = query;
    setQuery("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setChatLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ query: userMsg }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.response }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", text: "AI is not responding right now. Please try again." }]);
    } finally {
      setChatLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!token) return null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-blue-900/50 bg-blue-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-400/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-300" />
            </div>
            <span className="text-lg font-bold text-blue-100 hidden sm:inline">EduForge</span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="capitalize text-xs border-blue-700 text-blue-200">
              {user?.role || "user"}
            </Badge>
            <span className="text-sm text-blue-200 hidden sm:block">{user?.name}</span>
            <Button size="sm" onClick={logout} className="bg-red-600 hover:bg-red-500 text-white">
              <LogOut className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-blue-400">
            Welcome back, {user?.name || "Learner"}
          </h1>
          <p className="text-zinc-500">
            {isInstructor ? "Manage your courses" : "Continue your learning journey"}
          </p>
        </motion.div>

        {/* Create Course - Instructor only */}
        {isInstructor && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <div className="rounded-2xl border border-dashed border-blue-500/30 bg-blue-500/3 p-5 sm:p-6 max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Plus className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Create New Course</h3>
                  <p className="text-xs text-zinc-500">Add a new course to your catalog</p>
                </div>
              </div>
              <form onSubmit={handleCreateCourse} className="space-y-3">
                <Input
                  placeholder="Course Title"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  required
                  className="bg-zinc-900/60 border-zinc-700/50 h-10 text-sm"
                />
                <textarea
                  placeholder="Short description"
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                  rows={2}
                  className="w-full rounded-lg bg-zinc-900/60 border border-zinc-700/50 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={creating} size="sm">
                    {creating ? (
                      <><Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" /> Creating...</>
                    ) : (
                      "Create Course"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {/* Courses Section */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-2 mb-6"
          >
            <BookOpen className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-semibold">
              {isInstructor ? "My Courses" : "Available Courses"}
            </h2>
            <span className="text-sm text-zinc-500 ml-auto">
              {courses.length} {courses.length === 1 ? "course" : "courses"}
            </span>
          </motion.div>

          {fetchLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : courses.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-zinc-600"
            >
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="w-8 h-8" />
              </div>
              <p className="text-lg font-medium text-zinc-400 mb-1">
                {isInstructor
                  ? "You haven't created any courses yet"
                  : "No courses available at the moment"}
              </p>
              <p className="text-sm text-zinc-600">
                {isInstructor
                  ? "Use the form above to create your first course"
                  : "Check back later for new content"}
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.map((course, i) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isInstructor={isInstructor}
                  onEnroll={enrollCourse}
                  onView={(id) => router.push(`/courses/${id}`)}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>

        {/* Floating AI Chat Bubble */}
        <div ref={chatRef}>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 z-50"
            >
              <div className="rounded-2xl border border-zinc-700 bg-zinc-900 shadow-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">AI Assistant</h3>
                      <p className="text-[10px] text-zinc-500">Ask anything</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setChatOpen(false)}
                    className="h-8 w-8 p-0 text-zinc-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="p-4 space-y-3 max-h-80 overflow-y-auto [&::-webkit-scrollbar-thumb]:bg-zinc-700 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent">
                  {messages.length === 0 && !chatLoading && (
                    <div className="text-center py-6 text-zinc-600">
                      <Bot className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-xs">Ask me anything about your courses</p>
                    </div>
                  )}

                  {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                      {msg.role === "assistant" && (
                        <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="w-3.5 h-3.5 text-blue-400" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl p-3.5 text-xs leading-relaxed whitespace-pre-wrap ${
                          msg.role === "user"
                            ? "bg-blue-600 rounded-tr-sm"
                            : "bg-zinc-800/60 rounded-tl-sm border border-zinc-700/30"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                        <Bot className="w-3.5 h-3.5 text-blue-400" />
                      </div>
                      <div className="flex-1 bg-zinc-800/40 rounded-2xl rounded-tl-sm p-3.5 border border-zinc-700/20">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                          </div>
                          <span className="text-[10px] text-zinc-500">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-4 py-3 border-t border-zinc-800">
                  <div className="flex gap-2">
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Type a message..."
                      onKeyDown={(e) => e.key === "Enter" && !chatLoading && handleAIChat()}
                      disabled={chatLoading}
                      className="bg-zinc-800/60 border-zinc-700/50 h-9 text-xs rounded-xl"
                    />
                    <Button
                      onClick={handleAIChat}
                      disabled={chatLoading || !query.trim()}
                      size="sm"
                      className="h-9 w-9 p-0 shrink-0 rounded-xl"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="fixed bottom-6 right-4 sm:right-6 z-50 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
          >
            {chatOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MessageCircle className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
