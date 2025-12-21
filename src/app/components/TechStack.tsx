"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

// Technology data structure
interface Tech {
  name: string;
  icon: string;
}

const techStack = {
  languages: [
    { name: "HTML", icon: "/icons/html-5-svgrepo-com.svg" },
    { name: "CSS", icon: "/icons/css-3-svgrepo-com.svg" },
    { name: "JavaScript", icon: "/icons/js-svgrepo-com.svg" },
    { name: "TypeScript", icon: "/icons/typescript-svgrepo-com.svg" },
    { name: "SASS", icon: "/icons/sass-svgrepo-com.svg" },
  ],
  frameworks: [
    { name: "React", icon: "/icons/react.svg" },
    { name: "Next.js", icon: "/icons/nextjs-fill-svgrepo-com.svg" },
    { name: "React Native", icon: "/icons/react-native.svg" },
    { name: "Expo", icon: "/icons/expo-svgrepo-com.svg" },
    { name: "Vue.js", icon: "/icons/vue-js-logo_svgstack_com_31551766296670.svg" },
  ],
  styling: [
    { name: "Tailwind CSS", icon: "/icons/tailwindcss-logo_svgstack_com_31451766296648.svg" },
    { name: "Material UI", icon: "/icons/icons8-material-ui.svg" },
    { name: "Shadcn UI", icon: "/icons/shadcn-logo_svgstack_com_31341766296637.svg" },
  ],
  state: [
    { name: "Zustand", icon: "/icons/zustand.svg" },
    { name: "Redux Toolkit", icon: "/icons/redux.svg" },
    { name: "React Hook Form", icon: "/icons/react-hook-form-logo-only.svg" },
  ],
  tools: [
    { name: "Git", icon: "/icons/git-icon-logo-svgrepo-com.svg" },
    { name: "GitHub", icon: "/icons/github-svgrepo-com.svg" },
    { name: "Vite", icon: "/icons/vite-svgrepo-com.svg" },
    { name: "Postman", icon: "/icons/postman-icon-svgrepo-com.svg" },
    { name: "VS Code", icon: "/icons/vscode-svgrepo-com.svg" },
    { name: "Cursor", icon: "/icons/icons8-cursor-ai.svg" },
    { name: "Gemini", icon: "/icons/Google_Antigravity-logo.svg" },
  ],
};

// Tech Item Component with unique design
const TechItem = ({ name, icon }: Tech) => {
  // Eğer icon boşsa, placeholder göster
  if (!icon) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="group relative p-6"
      >
        <div className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-gradient-to-br from-card/40 to-card/20 border-2 border-border/30 hover:border-primary/40 backdrop-blur-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/10">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <div className="w-14 h-14 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground text-xs">
              ?
            </div>
          </div>
          <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary transition-colors text-center">
            {name}
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative p-6"
    >
      <div className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-gradient-to-br from-card/40 to-card/20 border-2 border-border/30 hover:border-primary/40 backdrop-blur-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/10">
        <div className="relative w-14 h-14 flex items-center justify-center">
          <Image
            src={icon}
            alt={name}
            width={56}
            height={56}
            className="object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary transition-colors text-center">
          {name}
        </span>
      </div>
    </motion.div>
  );
};

// Tech Category Component with grid layout
const TechCategory = ({
  title,
  items,
}: {
  title: string;
  items: Tech[];
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-8"
  >
    <h3 className="text-lg font-bold text-muted-foreground/90 mb-6 text-center">
      {title}
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((tech) => (
        <TechItem key={tech.name} {...tech} />
      ))}
    </div>
  </motion.div>
);

// Main Tech Stack Component
export default function TechStack() {
  return (
    <section id="tech-stack" className="section-container py-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="section-title">
          <span className="gradient-text">Tech Stack</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Technologies and tools I use to build modern web applications
        </p>
      </motion.div>

      {/* Tech Categories */}
      <div className="grid md:grid-cols-2 gap-8">
        <TechCategory
          title="Programming Languages"
          items={techStack.languages}
        />
        <TechCategory
          title="Frameworks & Libraries"
          items={techStack.frameworks}
        />
        <TechCategory
          title="Styling & UI"
          items={techStack.styling}
        />
        <TechCategory
          title="State Management"
          items={techStack.state}
        />
        <TechCategory
          title="Tools & Platforms"
          items={techStack.tools}
        />
      </div>
    </section>
  );
}
