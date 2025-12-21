"use client";

import { Github, Linkedin, Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#tech-stack", label: "Tech Stack" },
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
              <Button
                key={link.href}
                variant="ghost"
                size="sm"
                asChild
                className="text-muted-foreground hover:text-foreground"
              >
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="glass"
              size="sm"
              asChild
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
              asChild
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
              asChild
              className="gap-2"
            >
              <Link href="/DogusYamanCV.pdf" download className="flex flex-row items-center gap-2">
                <Download className="h-4 w-4" />
                CV
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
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
                    className="block py-2 px-4 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                  <Button variant="glass" size="sm" asChild className="flex-1">
                    <Link
                      href="https://www.linkedin.com/in/dogusyaman/"
                      target="_blank"
                      className="flex flex-row items-center justify-center gap-2"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Link>
                  </Button>
                  <Button variant="glass" size="sm" asChild className="flex-1">
                    <Link href="https://github.com/yamandogus" target="_blank" className="flex flex-row items-center justify-center gap-2">
                      <Github className="h-4 w-4" />
                      GitHub
                    </Link>
                  </Button>
                  <Button variant="default" size="sm" asChild className="w-full">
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
