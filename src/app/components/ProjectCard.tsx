"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  liveUrl,
  githubUrl,
  imageUrl,
}: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card variant="glass" className="group overflow-hidden h-full flex flex-col">
        {/* Image */}
        <CardHeader className="p-0">
          <div
            className="relative w-full h-48 overflow-hidden cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/20 backdrop-blur-sm">
              <span className="text-white font-medium">Click to enlarge</span>
            </div>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="flex-1 p-5 space-y-4">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="muted" className="text-xs">
                {tech}
              </Badge>
            ))}
            {technologies.length > 5 && (
              <Badge variant="outline" className="text-xs">
                +{technologies.length - 5}
              </Badge>
            )}
          </div>
        </CardContent>

        {/* Footer */}
        <CardFooter className="p-5 pt-0 gap-3">
          {liveUrl && (
            <Button variant="default" size="sm" asChild className="flex-1">
              <Link href={liveUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                <ExternalLink className="h-4 w-4" />
                <span className="text-xs">Live Demo</span>
              </Link>
            </Button>
          )}
          {githubUrl && (
            <Button variant="outline" size="sm" asChild className="flex-1">
              <Link href={githubUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                <Github className="h-4 w-4" />
                <span className="text-xs">Code</span>
              </Link>
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={imageUrl}
                alt={title}
                width={1200}
                height={675}
                className="w-full h-auto object-contain"
              />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
