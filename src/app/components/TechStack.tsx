"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Marquee from "react-fast-marquee";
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

// Compact Tech Item Component
const TechItem = ({ name, icon }: Tech) => {
  if (!icon) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 p-3 mx-2 rounded-xl bg-gradient-to-br from-card/60 to-card/30 border border-border/40 backdrop-blur-sm min-w-[80px]">
        <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground text-xs">
          ?
        </div>
        <span className="text-xs font-medium text-foreground/70 text-center whitespace-nowrap">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="group flex flex-col items-center justify-center gap-2 p-3 mx-2 rounded-xl bg-gradient-to-br from-card/60 to-card/30 border border-border/40 hover:border-primary/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:shadow-primary/10 min-w-[80px]">
      <div className="relative w-10 h-10 flex items-center justify-center">
        <Image
          src={icon}
          alt={name}
          width={40}
          height={40}
          className="object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <span className="text-xs font-medium text-foreground/70 group-hover:text-primary transition-colors text-center whitespace-nowrap">
        {name}
      </span>
    </div>
  );
};

// Category Row with Marquee
const MarqueeCategory = ({
  title,
  items,
  direction = "left",
  speed = 30,
}: {
  title: string;
  items: Tech[];
  direction?: "left" | "right";
  speed?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="space-y-3"
  >
    <h3 className="text-sm font-semibold text-muted-foreground/80 text-center uppercase tracking-wider">
      {title}
    </h3>
    <div className="relative">
      {/* Gradient Fade Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <Marquee
        direction={direction}
        speed={speed}
        pauseOnHover
        gradient={false}
        className="py-2"
      >
        {/* Duplicate items for smoother infinite loop */}
        {[...items, ...items].map((tech, index) => (
          <TechItem key={`${tech.name}-${index}`} {...tech} />
        ))}
      </Marquee>
    </div>
  </motion.div>
);

// Main Tech Stack Component
export default function TechStack() {
  return (
    <section id="tech-stack" className="section-container py-16">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="section-title">
          <span className="gradient-text">Tech Stack</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-4" />
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
          Technologies and tools I use to build modern web applications
        </p>
      </motion.div>

      {/* Tech Categories - Stacked with Marquee */}
      <div className="space-y-6">
        <MarqueeCategory
          title="Programming Languages"
          items={techStack.languages}
          direction="left"
          speed={25}
        />
        <MarqueeCategory
          title="Frameworks & Libraries"
          items={techStack.frameworks}
          direction="right"
          speed={30}
        />
        <MarqueeCategory
          title="Styling & UI"
          items={techStack.styling}
          direction="left"
          speed={20}
        />
        <MarqueeCategory
          title="State Management"
          items={techStack.state}
          direction="right"
          speed={22}
        />
        <MarqueeCategory
          title="Tools & Platforms"
          items={techStack.tools}
          direction="left"
          speed={28}
        />
      </div>
    </section>
  );
}
