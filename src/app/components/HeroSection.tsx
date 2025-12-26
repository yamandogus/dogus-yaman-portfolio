"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { Mail, Linkedin, Github, FileText, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <section className="min-h-screen flex items-center justify-center pt-16 sm:pt-20 pb-8 sm:pb-12 px-4 sm:px-6">
      <div className="section-container w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 space-y-4 sm:space-y-6 text-center lg:text-left"
          >
            {/* Name with gradient */}
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-primary font-medium text-xs sm:text-sm md:text-base tracking-wider uppercase"
              >
                Merhaba, Ben
              </motion.p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">
                <span className="gradient-text">DOĞUŞ YAMAN</span>
              </h1>
            </div>

            {/* Typewriter */}
            <div className="h-10 sm:h-12 md:h-14 flex items-center justify-center lg:justify-start">
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-accent font-semibold">
                <Typewriter
                  words={[
                    "Frontend Developer",
                    "React.js Developer",
                    "React Native Developer",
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0 px-2 sm:px-0 space-y-3"
            >
              <p>
                Sağlık yönetimi geçmişim ve kullanıcı odaklı arayüz geliştirme tutkum sayesinde, her projede kullanıcı deneyimini ön planda tutuyorum. Turkcell&apos;de müşteri temsilcisi olarak edindiğim deneyim, güçlü iletişim ve problem çözme becerileri geliştirmeme yardımcı oldu ve kariyerimi frontend geliştirmeye yönlendirmeme neden oldu.
              </p>
              <p>
                OnlyJS Academy ve çeşitli staj deneyimlerim sayesinde React, Next.js, TypeScript, Tailwind CSS, Material UI ve Shadcn/ui gibi modern web teknolojileriyle pratik deneyim kazandım. Projelerimde, responsive, kullanıcı dostu ve erişilebilir arayüzler oluşturmaya odaklanıyorum; Zustand ve React Hook Form gibi araçlarla sürdürülebilir ve dinamik frontend yapıları kuruyorum.
              </p>
              <p>
                Sürekli öğrenme ve kendimi geliştirme motivasyonumla, çalıştığım her projede daha etkili ve yaratıcı çözümler sunmayı hedefliyorum.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              {socialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  className={`p-2.5 sm:p-3 rounded-full glass text-muted-foreground ${link.color} transition-colors duration-300`}
                  aria-label={link.label}
                >
                  <link.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              ))}
              <Link
                href="/DogusYamanCV.pdf"
                download
                className="p-2.5 sm:p-3 rounded-full glass text-muted-foreground hover:text-green-400 transition-colors duration-300"
                aria-label="Download CV"
              >
                <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              <Link href="#projects" className="w-full sm:w-auto">
                <Button variant="default" size="lg" className="w-full sm:w-auto flex flex-row items-center justify-center gap-2 text-sm sm:text-base">
                  Projelerimi Gör
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#contact" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto flex flex-row items-center justify-center gap-2 text-sm sm:text-base">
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
            className="flex-shrink-0 flex justify-center w-full lg:w-auto"
          >
            {/* Desktop Image */}
            <div className="hidden md:block border-1 border-border rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/profile.jpeg"
                alt="Doğuş Yaman"
                width={320}
                height={400}
                className="w-auto h-auto max-w-[280px] lg:max-w-[320px] max-h-[350px] lg:max-h-[400px] object-cover"
                priority
              />
            </div>

            {/* Mobile Image */}
            <div className="block md:hidden border-1 border-border rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/profile.jpeg"
                alt="Doğuş Yaman"
                width={180}
                height={225}
                className="w-auto h-auto max-w-[180px] max-h-[225px] object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
