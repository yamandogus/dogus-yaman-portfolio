"use client";

import { Github, Linkedin, Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
  { 
    href: "#projects", 
    label: "Projects",
    description: "Geliştirdiğim projeleri ve çalışmalarımı görüntüle"
  },
  { 
    href: "#experience", 
    label: "Experience",
    description: "İş deneyimlerim ve kariyer geçmişimi incele"
  },
  { 
    href: "#tech-stack", 
    label: "Tech Stack",
    description: "Kullandığım teknolojiler ve araçları keşfet"
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="text-muted-foreground font-semibold text-sm sm:text-base">
              <span className="text-primary text-lg font-bold">&lt;</span>
              <span className="group-hover:text-foreground transition-colors">FRONT</span>
              <span className="text-secondary text-lg font-bold">/</span>
              <span className="group-hover:text-foreground transition-colors">END</span>
              <span className="text-primary text-lg font-bold">&gt;</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <div key={link.href} className="group relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Link href={link.href}>{link.label}</Link>
                </Button>
                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-50">
                  <div className="glass rounded-lg px-3 py-2 text-xs text-foreground whitespace-nowrap shadow-lg border border-border/50">
                    {link.description}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border/50"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="glass"
              size="sm"
              className="gap-2"
            >
              <Link
                href="https://www.linkedin.com/in/dogusyaman/"
                target="_blank"
                className="flex flex-row items-center gap-2"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Link>
            </Button>
            <Button
              variant="glass"
              size="sm"
              className="gap-2"
            >
              <Link href="https://github.com/yamandogus" target="_blank" className="flex flex-row items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            </Button>
            <Button
              variant="default"
              size="sm"
              className="gap-2"
            >
              <Link href="/DogusYamanCV.pdf" download className="flex flex-row items-center gap-2">
                <Download className="h-4 w-4" />
                CV
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden relative group">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            {!isOpen && (
              <div className="absolute right-0 top-full mt-2 hidden group-hover:block z-50">
                <div className="glass rounded-lg px-3 py-2 text-xs text-foreground whitespace-nowrap shadow-lg border border-border/50">
                  Menüyü açmak için tıklayın
                  <div className="absolute right-4 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border/50"></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2"
            >
              <div className="glass rounded-2xl p-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-2 px-4 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors group"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{link.label}</span>
                      <span className="text-xs text-muted-foreground/70 group-hover:text-muted-foreground transition-colors">
                        →
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      {link.description}
                    </p>
                  </Link>
                ))}
                <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                  <Button variant="glass" size="sm" className="flex-1">
                    <Link
                      href="https://www.linkedin.com/in/dogusyaman/"
                      target="_blank"
                      className="flex flex-row items-center justify-center gap-2"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Link>
                  </Button>
                  <Button variant="glass" size="sm" className="flex-1">
                    <Link href="https://github.com/yamandogus" target="_blank" className="flex flex-row items-center justify-center gap-2">
                      <Github className="h-4 w-4" />
                      GitHub
                    </Link>
                  </Button>
                  <Button variant="default" size="sm" className="w-full">
                    <Link href="/DogusYamanCV.pdf" download className="flex flex-row items-center justify-center gap-2">
                      <Download className="h-4 w-4" />
                      Download CV
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
