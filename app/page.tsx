"use client";

import { Button } from "@nextui-org/button";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

import ListCourse from "@/components/home/list-course";
import { Navbar } from "@/components/shared/navbar";
import Faq from "@/components/home/faq";
import Category from "@/components/home/category";
import Title from "@/components/home/title";
import FreeClass from "@/components/home/free-class";
import Community from "@/components/home/community";
import Footer from "@/components/home/footer";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative flex flex-col w-full">
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/30 via-background to-background pointer-events-none" />
          <div className="absolute top-8 left-8 text-9xl font-mono font-bold text-indigo-500/5 select-none leading-none">
            {}
          </div>
          <div className="absolute bottom-8 right-12 text-9xl font-mono font-bold text-cyan-500/5 select-none leading-none">
            {}
          </div>
          <div className="relative z-10 flex flex-col items-center text-center px-6 pt-12 pb-10 md:pt-20 md:pb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>50+ Courses — From Free to Advanced</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight max-w-4xl">
              Learn to Build.
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Ship to Production.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-xl">
              Master web development, mobile apps, data science, and design
              through hands-on project-based courses taught by industry
              professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Button
                color="primary"
                size="lg"
                endContent={<ArrowRight className="w-4 h-4" />}
                onPress={() => router.push("/course")}
              >
                Explore Courses
              </Button>
              <Button
                variant="bordered"
                size="lg"
                onPress={() => router.push("/course?is_free=true")}
              >
                View Free Classes
              </Button>
            </div>
          </div>
        </section>

        {/* ── Sections ── */}
        <div className="space-y-20 md:space-y-28 pb-16">
          <section>
            <div className="flex flex-col md:flex-row px-6 md:px-16 items-end justify-between gap-4 mb-8">
              <Title
                subTitle="Learn New Skills According to Your Interests"
                title="Our Recommended"
                className="max-w-[450px]"
              />
              <Button
                color="primary"
                variant="flat"
                onPress={() => router.push("/course")}
              >
                See All Classes
              </Button>
            </div>
            <ListCourse />
          </section>

          <Category />
          <FreeClass />
          <Community />
          <Faq />
          <Footer />
        </div>
      </main>
    </div>
  );
}
