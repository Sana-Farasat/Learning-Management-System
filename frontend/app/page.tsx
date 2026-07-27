"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, useInView, useAnimation } from "framer-motion";
import {
  BookOpen,
  Brain,
  Zap,
  GraduationCap,
  Globe,
  Shield,
  ArrowRight,
  ChevronRight,
  Star,
  Users,
  Layers,
  Play,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="text-center p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800"
    >
      <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-1">{value}</div>
      <div className="text-sm text-zinc-400">{label}</div>
    </motion.div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: any;
  title: string;
  desc: string;
  index: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="group p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 hover:border-blue-500/30 transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
        <Icon className="w-6 h-6 text-blue-400" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function Landing() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-500" />
            <span className="text-xl font-bold">EduForge</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 pb-32">
        <div className="absolute inset-0 bg-linear-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-150 h-150 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={heroInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Badge className="mb-6 px-4 py-1.5 text-sm bg-blue-500/10 text-blue-400 border-blue-500/20">
              Next-Gen Learning Platform
            </Badge>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6">
              Learn Smarter
              <br />
              <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Forge Your Future
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              An AI-powered learning management system with curated courses, 
              personalized tutoring, and a vibrant learning community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="text-base px-8 h-12 w-full sm:w-auto">
                  Start Learning Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-base px-8 h-12 w-full sm:w-auto">
                  Explore Courses
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <Section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <AnimatedStat value="500+" label="Courses Available" />
          <AnimatedStat value="10K+" label="Active Learners" />
          <AnimatedStat value="50+" label="Expert Instructors" />
          <AnimatedStat value="95%" label="Satisfaction Rate" />
        </div>
      </Section>

      {/* Features */}
      <Section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge className="mb-4 px-3 py-1 bg-purple-500/10 text-purple-400 border-purple-500/20">
            Features
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything You Need
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            From AI tutoring to progress tracking — we've got you covered.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard icon={Brain} title="AI Tutor" desc="Get instant answers and explanations from our intelligent learning assistant." index={0} />
          <FeatureCard icon={Layers} title="Curated Courses" desc="High-quality courses covering modern technologies and frameworks." index={1} />
          <FeatureCard icon={Zap} title="Instant Enrollment" desc="Start learning immediately with zero friction or waiting periods." index={2} />
          <FeatureCard icon={GraduationCap} title="Certificates" desc="Earn verifiable certificates upon course completion." index={3} />
          <FeatureCard icon={Globe} title="Community" desc="Connect with fellow learners and instructors worldwide." index={4} />
          <FeatureCard icon={Shield} title="Progress Tracking" desc="Track your learning journey with detailed analytics." index={5} />
        </div>
      </Section>

      {/* How It Works */}
      <Section className="border-t border-zinc-800/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <Badge className="mb-4 px-3 py-1 bg-green-500/10 text-green-400 border-green-500/20">
              How It Works
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Start in Minutes
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Three simple steps to begin your learning journey.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Create Account", desc: "Sign up as a student or instructor in seconds." },
              { step: "02", title: "Explore Courses", desc: "Browse our curated collection of courses." },
              { step: "03", title: "Start Learning", desc: "Dive in with AI-powered guidance every step." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="relative p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800 hover:border-blue-500/30 transition-all"
              >
                <div className="text-5xl font-bold text-blue-500/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-zinc-800/50 py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 px-3 py-1 bg-blue-500/10 text-blue-400 border-blue-500/20">
              Get Started
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-zinc-400 mb-10 text-lg">
              Join thousands of learners and instructors shaping the future of education.
            </p>
            <Link href="/register">
              <Button size="lg" className="text-base px-10 h-12">
                Create Free Account
                <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <span className="text-lg font-bold">EduForge</span>
              </div>
              <p className="text-sm text-zinc-500">AI-powered learning for the modern world.</p>
            </div>
            {[
              { title: "Platform", links: ["Courses", "Dashboard", "AI Tutor"] },
              { title: "Company", links: ["About", "Blog", "Careers"] },
              { title: "Support", links: ["Help Center", "Contact", "Privacy"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800/50 pt-8 text-center text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} EduForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
