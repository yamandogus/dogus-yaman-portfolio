import Link from "next/link";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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
  <div className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 ease-in-out hover:scale-105 overflow-hidden">
    <Link href={post.link} target="_blank" rel="noopener noreferrer">
      <div className="flex flex-col h-full">
        <div className="relative w-full h-48">
          <Image 
            src={post.image} 
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4 flex-grow">
          <h3 className="text-gray-800 font-semibold text-sm md:text-base leading-tight hover:text-blue-600 transition-colors duration-200">
            {post.title}
          </h3>
        </div>
      </div>
    </Link>
  </div>
);

export const Medium = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-16"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-4">
          Medium Articles
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Yazılım geliştirme yolculuğumda yazdığım makaleler
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {mediumPosts.map((post) => (
          <MediumCard key={post.id} post={post} />
        ))}
      </div>
    </motion.div>
  );
};
