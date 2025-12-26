"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Info } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Technology {
  name: string;
  icon?: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: (string | Technology)[];
  myRole?: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl: string;
}

// Technology icon mapping - only using icons that exist in public/icons
const getTechIcon = (techName: string): string | undefined => {
  const iconMap: Record<string, string> = {
    "Next.js": "/icons/nextjs-fill-svgrepo-com.svg",
    "Next.js 13": "/icons/nextjs-fill-svgrepo-com.svg",
    "Next.js 14": "/icons/nextjs-fill-svgrepo-com.svg",
    "Next.js 15": "/icons/nextjs-fill-svgrepo-com.svg",
    "TypeScript": "/icons/typescript-svgrepo-com.svg",
    "React": "/icons/react.svg",
    "React 19": "/icons/react.svg",
    "React Native": "/icons/react-native.svg",
    "Tailwind CSS": "/icons/tailwindcss-logo_svgstack_com_31451766296648.svg",
    "JavaScript": "/icons/js-svgrepo-com.svg",
    "HTML": "/icons/html-5-svgrepo-com.svg",
    "CSS": "/icons/css-3-svgrepo-com.svg",
    "SCSS": "/icons/sass-svgrepo-com.svg",
    "SASS": "/icons/sass-svgrepo-com.svg",
    "Material UI": "/icons/icons8-material-ui.svg",
    "Shadcn UI": "/icons/shadcn-logo_svgstack_com_31341766296637.svg",
    "Zustand": "/icons/zustand.svg",
    "Redux Toolkit": "/icons/redux.svg",
    "React Hook Form": "/icons/react-hook-form-logo-only.svg",
    "OpenAI API": "/icons/Google_Antigravity-logo.svg",
    "Google Gemini AI": "/icons/Google_Antigravity-logo.svg",
    "Expo": "/icons/expo-svgrepo-com.svg",
    "React Navigation": "/icons/react-native.svg",
    "NativeWind": "/icons/tailwindcss-logo_svgstack_com_31451766296648.svg",
    "Expo Linear Gradient": "/icons/expo-svgrepo-com.svg",
    "NextUI": "/icons/nextjs-fill-svgrepo-com.svg",
    "Next Auth": "/icons/nextjs-fill-svgrepo-com.svg",
    "Vite": "/icons/vite-svgrepo-com.svg",
  };
  return iconMap[techName];
};

export default function ProjectCard({
  title,
  description,
  technologies,
  myRole,
  liveUrl,
  githubUrl,
  imageUrl,
}: ProjectCardProps) {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  return (
    <>
      <Card variant="glass" className="group overflow-hidden h-full flex flex-col">
        {/* Image */}
        <CardHeader className="p-0">
          <div
            className="relative w-full h-48 overflow-hidden cursor-pointer"
            onClick={() => setIsImageModalOpen(true)}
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
        <CardContent className="flex-1 p-4 space-y-3">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {description}
          </p>

          {/* My Role Section - Preview */}
          {myRole && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold text-foreground">Ben Ne Yaptım:</h4>
              <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                {myRole}
              </p>
            </div>
          )}

          {/* Technologies with Icons - Preview */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-foreground">Kullanılan Teknolojiler:</h4>
            <div className="flex flex-wrap gap-1.5">
              {technologies.slice(0, 6).map((tech) => {
                const techName = typeof tech === "string" ? tech : tech.name;
                const techIcon = typeof tech === "object" && tech.icon ? tech.icon : getTechIcon(techName);
                return (
                  <div key={techName} className="flex items-center gap-1">
                    {techIcon ? (
                      <Image
                        src={techIcon}
                        alt={techName}
                        width={14}
                        height={14}
                        className="object-contain flex-shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : null}
                    <Badge variant="muted" className="text-[10px] px-1.5 py-0.5">
                      {techName}
                    </Badge>
                  </div>
                );
              })}
              {technologies.length > 6 && (
                <Badge variant="outline" className="text-[10px] px-1.5 py-0.5">
                  +{technologies.length - 6} daha
                </Badge>
              )}
            </div>
          </div>
        </CardContent>

        {/* Footer */}
        <CardFooter className="p-4 pt-0 gap-2 flex-col">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => setIsDetailModalOpen(true)}
          >
            <Info className="h-4 w-4 mr-2" />
            Detayları Gör
          </Button>
          <div className="flex gap-2 w-full">
            {liveUrl && (
              <Button variant="default" size="sm" className="flex-1">
                <Link href={liveUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  <span className="text-xs">Live Demo</span>
                </Link>
              </Button>
            )}
            {githubUrl && (
              <Button variant="outline" size="sm" className="flex-1">
                <Link href={githubUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                  <Github className="h-4 w-4" />
                  <span className="text-xs">Code</span>
                </Link>
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      {/* Image Modal */}
      <AnimatePresence>
        {isImageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsImageModalOpen(false)}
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
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto"
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative max-w-3xl w-full max-h-[90vh] rounded-xl overflow-hidden glass border border-border my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-y-auto max-h-[90vh]">
                {/* Header */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <button
                    onClick={() => setIsDetailModalOpen(false)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors z-10"
                    aria-label="Close modal"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-2">Proje Açıklaması</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>

                  {/* My Role */}
                  {myRole && (
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2">Ben Ne Yaptım</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {myRole}
                      </p>
                    </div>
                  )}

                  {/* Technologies */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">Kullanılan Teknolojiler</h3>
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech) => {
                        const techName = typeof tech === "string" ? tech : tech.name;
                        const techIcon = typeof tech === "object" && tech.icon ? tech.icon : getTechIcon(techName);
                        return (
                          <div key={techName} className="flex items-center gap-1.5">
                            {techIcon ? (
                              <Image
                                src={techIcon}
                                alt={techName}
                                width={16}
                                height={16}
                                className="object-contain flex-shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display = 'none';
                                }}
                              />
                            ) : null}
                            <Badge variant="muted" className="text-xs px-2 py-1">
                              {techName}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    {liveUrl && (
                      <Button variant="default" size="sm" className="flex-1">
                        <Link href={liveUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </Link>
                      </Button>
                    )}
                    {githubUrl && (
                      <Button variant="outline" size="sm" className="flex-1">
                        <Link href={githubUrl} target="_blank" className="flex flex-row items-center justify-center gap-2">
                          <Github className="h-4 w-4" />
                          <span>GitHub</span>
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
