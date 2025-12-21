"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { Mail, Linkedin, Github, FileText, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

const socialLinks = [
  {
    href: "mailto:yamandogus251@gmail.com",
    icon: Mail,
    label: "Email",
    color: "hover:text-red-400",
  },
  {
    href: "https://www.linkedin.com/in/dogusyaman/",
    icon: Linkedin,
    label: "LinkedIn",
    color: "hover:text-blue-400",
  },
  {
    href: "https://github.com/yamandogus",
    icon: Github,
    label: "GitHub",
    color: "hover:text-purple-400",
  },
];

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <div className="section-container w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 space-y-6 text-center lg:text-left"
          >
            {/* Name with gradient */}
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-primary font-medium text-sm sm:text-base tracking-wider uppercase"
              >
                Merhaba, Ben
              </motion.p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold">
                <span className="gradient-text">DOĞUŞ YAMAN</span>
              </h1>
            </div>

            {/* Typewriter */}
            <div className="h-12 sm:h-14 flex items-center justify-center lg:justify-start">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-accent font-semibold">
                <Typewriter
                  words={[
                    "Junior Frontend Developer",
                    "React.js Developer",
                    "Next.js Developer",
                    "Web Developer",
                  ]}
                  loop={Infinity}
                  cursor
                  cursorStyle="|"
                  typeSpeed={80}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </h2>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0"
            >
              Sağlık Yönetimi geçmişine ve yazılım ile telekomünikasyon
              alanlarında deneyime sahip biri olarak, kullanıcı davranışına dair
              derin bir anlayış ve benzersiz bir bakış açısı sunuyorum. OnlyJS
              Academy&apos;de Front-End geliştirme eğitimi aldım ve bu alandaki
              bilgimi sürekli genişletiyorum.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-row items-center justify-center lg:justify-start gap-4"
            >
              {socialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  className={`p-3 rounded-full glass text-muted-foreground ${link.color} transition-colors duration-300`}
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </Link>
              ))}
              <Link
                href="/DogusYamanCV.pdf"
                download
                className="p-3 rounded-full glass text-muted-foreground hover:text-green-400 transition-colors duration-300"
                aria-label="Download CV"
              >
                <FileText className="h-5 w-5" />
              </Link>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <Link href="#projects">
                <Button variant="default" size="xl" className="flex flex-row items-center gap-2">
                  Projelerimi Gör
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button variant="outline" size="xl" className="flex flex-row items-center gap-2">
                  İletişime Geç
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-shrink-0"
          >
            {/* Desktop Image */}
            <div className="hidden md:block border-1 border-border rounded-lg overflow-hidden">
              <Image
                src="/profile.jpeg"
                alt="Doğuş Yaman"
                width={320}
                height={400}
                className="w-auto h-auto max-w-[320px] max-h-[400px]"
                priority
              />
            </div>

            {/* Mobile Image */}
            <div className="block md:hidden border-1 border-border rounded-lg overflow-hidden">
              <Image
                src="/profile.jpeg"
                alt="Doğuş Yaman"
                width={200}
                height={250}
                className="w-auto h-auto max-w-[200px] max-h-[250px]"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
