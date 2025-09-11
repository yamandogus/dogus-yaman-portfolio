"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";

export default function HeroSection() {
  return (
    <section className="min-h-[80vh] flex items-center justify-between">
      <div className="flex flex-col-reverse md:flex-row items-center gap-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 space-y-6 text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-700 sm:text-center md:text-left leading-tight tracking-tight">
            DOĞUŞ YAMAN
          </h1>
          <div className="h-16 sm:h-12 md:h-16 flex items-center">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-blue-600 font-semibold">
              <Typewriter
                words={["Junior Frontend Developer", "React.js Developer", "Web Developer"]}
                loop={Infinity}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={60}
                delaySpeed={1500}
              />
            </h2>
          </div>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl leading-relaxed">
            Sağlık Yönetimi geçmişine ve yazılım ile telekomünikasyon
            alanlarında deneyime sahip biri olarak, kullanıcı davranışına dair
            derin bir anlayış ve benzersiz bir bakış açısı sunuyorum. OnlyJS
            Academy&apos;de Front-End geliştirme eğitimi aldım ve bu alandaki
            bilgimi sürekli genişletiyorum. Öğrenmeye olan istekliliğim ve
            azmimle kendimi bu alanda geliştiriyorum.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="mailto:yamandogus251@gmail.com" target="_blank">
              <Image
                width="35"
                className="cursor-pointer hover:rotate-12 duration-300 transition all"
                height="35"
                src="https://img.icons8.com/color/30/gmail-new.png"
                alt="gmail-new"
              />
            </Link>
            <Link
              href="https://www.linkedin.com/in/dogusyaman/"
              target="_blank"
            >
              <Image
                width="35"
                className="cursor-pointer hover:rotate-12 duration-300 transition all"
                height="35"
                src="https://img.icons8.com/fluency/48/linkedin.png"
                alt="linkedin"
              />
            </Link>
            <Link href="https://github.com/yamandogus" target="_blank">
             <div className="bg-gray-400 rounded-full">
             <Image
                width="35"
                className="cursor-pointer hover:rotate-12 duration-300 transition all text-gray-600"
                height="35"
                src="https://img.icons8.com/ios-glyphs/30/github.png"
                alt="github"
              />
             </div>
            </Link>
            <a href="CV.pdf" download="CV.pdf">
              <svg
                width="35"
                height="35"
                viewBox="0 0 24 24"
                className="cursor-pointer hover:rotate-12 duration-300 transition all fill-gray-400"
              >
                <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"/>
                <path fill="#1f2937" d="M14 2V8H20L14 2Z"/>
                <text
                  x="8"
                  y="16"
                  className="text-xs font-bold"
                  fill="white"
                  style={{ fontSize: '6px', fontWeight: 'bold' }}
                >
                  CV
                </text>
              </svg>
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex justify-center"
        >
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden md:block relative w-80 h-80 rounded-full overflow-hidden border-4 border-gray-200"
          >
            <Image
              src="/profile.jpg"
              alt="Doğuş Yaman"
              fill
              className="object-cover hover:scale-105 transition duration-300 ease-in-out"
              priority
            />
          </motion.div>
          <div className="block md:hidden relative w-[150px] h-[150px] rounded-full overflow-hidden border-4 border-gray-200">
            <Image
              src="/profile.jpg"
              alt="Doğuş Yaman"
              fill
              className="object-cover hover:scale-105 transition duration-300 ease-in-out"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
