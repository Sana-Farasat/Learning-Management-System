"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { Loader2, BookOpen, ArrowLeft, GraduationCap, User, Calendar } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function CourseDetail() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCourse(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const enroll = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/courses/${id}/enroll`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      toast.success("Enrolled successfully! Check your email.");
      router.push("/dashboard");
    } else {
      toast.error("Enrollment failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500">
        <div className="text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p className="text-lg">Course not found</p>
          <Button variant="outline" className="mt-6" onClick={() => router.push("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const isOwner = user?.role === "instructor";

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Button
          variant="ghost"
          onClick={() => router.push("/dashboard")}
          className="mb-8 text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl overflow-hidden mb-8"
            >
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-72 sm:h-96 object-cover"
                />
              ) : (
                <div className="w-full h-72 sm:h-96 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <BookOpen className="w-20 h-20 text-zinc-700" />
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed mb-6">
                {course.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 mb-8">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <span>{course.instructor_name || "Instructor"}</span>
                </div>
                {course.created_at && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(course.created_at).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="sticky top-24"
            >
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
                <div className="text-center pb-4 border-b border-zinc-800">
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 mx-auto mb-3 flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold">Ready to Start?</h3>
                  <p className="text-sm text-zinc-500 mt-1">Get immediate access</p>
                </div>

                <ul className="space-y-3 text-sm">
                  {["Full course access", "AI tutor support", "Certificate on completion", "Lifetime access"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-zinc-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {!isOwner && (
                  <Button
                    onClick={enroll}
                    className="w-full h-12 text-base"
                  >
                    <GraduationCap className="w-4 h-4 mr-2" />
                    Enroll Now
                  </Button>
                )}

                {isOwner && (
                  <Badge variant="outline" className="w-full justify-center py-2 border-blue-500/30 text-blue-400">
                    You own this course
                  </Badge>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
