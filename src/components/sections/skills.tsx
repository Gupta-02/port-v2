"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiExpo,
  SiDjango,
  SiExpress,
  SiNodedotjs,
  SiBun,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiReactquery,
  SiPostman,
  SiTailwindcss,
  SiShadcnui,
  SiFramer,
  SiGsap,
  SiJavascript,
  SiTypescript,
  SiOpenjdk,
  SiPython,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiFigma,
  SiDocker,
  SiLinux,
} from "react-icons/si";
import { Database, Boxes } from "lucide-react";

const SKILLS = [
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Java", Icon: SiOpenjdk, color: "#ED8B00" },
  { name: "SQL", Icon: Database, color: "#003B57" },
  { name: "LangChain", Icon: Boxes, color: "#1A9C72" },
  { name: "LangGraph", Icon: Boxes, color: "#1A9C72" },
  { name: "RAG", Icon: Boxes, color: "#F59E0B" },
  { name: "LLMs", Icon: Boxes, color: "#F59E0B" },
  { name: "Pinecone", Icon: Database, color: "#20C997" },
  { name: "Gemini API", Icon: Boxes, color: "#4285F4" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", Icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Firebase", Icon: Boxes, color: "#FFCA28" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "Github", Icon: SiGithub, color: "#ffffff" },
];

import { useLanguage } from "@/hooks/useLanguage";

const skillsTranslations: Record<string, string> = {
  english: "Skills & Technologies",
  hindi: "कौशल और प्रौद्योगिकियां",
  telugu: "నైపుణ్యాలు & సాంకేతికతలు",
};

export default function SkillsSection() {
  const lang = useLanguage();
  const titleText = skillsTranslations[lang] || "Skills & Technologies";

  return (
    <div className="mx-auto mt-6 md:mt-12 w-full max-w-4xl font-space-mono">
      <h5 className="mb-4 font-doto text-2xl font-medium text-left md:text-3xl">
        {titleText}
      </h5>

      <div className="flex flex-wrap justify-start md:justify-center gap-x-1.5 gap-y-1.5 md:gap-x-2.5 md:gap-y-3">
        {SKILLS.map((skill, index) => {
          const { name, Icon, color } = skill;
          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.012, duration: 0.25 }}
              whileHover={{ scale: 1.04, y: -2 }}
              className="flex items-center gap-1 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-1.5 py-0.5 text-[9px] text-neutral-800 dark:text-neutral-200 shadow-sm transition-all hover:border-neutral-400 dark:hover:border-neutral-700 hover:bg-white dark:hover:bg-neutral-800 md:gap-2 md:rounded-lg md:px-3 md:py-1.5 md:text-xs"
            >
              <Icon className="h-2.5 w-2.5 md:h-3.5 md:w-3.5 shrink-0" style={{ color }} />
              <span className="font-medium">{name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
