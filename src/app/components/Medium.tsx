"use client";

import Link from "next/link";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface MediumPost {
  id: number;
  title: string;
  link: string;
  image: string;
  description?: string;
}

const mediumPosts: MediumPost[] = [
  {
    id: 1,
    title: "Optimistic Updates",
    link: "https://medium.com/@yamandogus251/optimistic-updates-a7b765485851",
    image: "/optimistic.png",
  },
  {
    id: 2,
    title: "OJS Nutrition App Geliştirme Serüvenim",
    link: "https://medium.com/@yamandogus251/ojs-nutrition-app-geli%C5%9Ftirme-ser%C3%BCvenim-65912226e368",
    image: "/ojsmt.png",
  },
  {
    id: 3,
    title: "Müşteri Temsilciliğinden Frontend Gelişim Yolculuğuna",
    link: "https://medium.com/@yamandogus251/m%C3%BC%C5%9Fteri-temsilcili%C4%9Finden-frontend-geli%C5%9Fim-yolculu%C4%9Fuma-145d9ad9cc35",
    image: "/mtfront.png",
  },
];

const MediumCard: React.FC<{ post: MediumPost }> = ({ post }) => (
  <Card variant="glass" className="group overflow-hidden h-full">
    <Link href={post.link} target="_blank" rel="noopener noreferrer">
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
        <div className="absolute top-4 right-4 p-2 rounded-full bg-background/80 text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="h-4 w-4" />
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-foreground font-semibold text-sm md:text-base leading-tight group-hover:text-primary transition-colors duration-200">
          {post.title}
        </h3>
      </CardContent>
    </Link>
  </Card>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const Medium = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-16"
    >
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          <span className="gradient-text">Medium Articles</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Yazılım geliştirme yolculuğumda yazdığım makaleler
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {mediumPosts.map((post) => (
          <motion.div key={post.id} variants={itemVariants}>
            <MediumCard post={post} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};
