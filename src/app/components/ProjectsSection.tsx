"use client";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
   {
    title: "Rotaly - Hotel Reservation System",
    description: "Next.js 15, React 19, TypeScript ve PostgreSQL kullanılarak geliştirilmiş kapsamlı bir otel rezervasyon platformu. Çok dilli destek, gerçek zamanlı iletişim, AI destekli müşteri desteği, güvenli ödeme sistemi ve responsive tasarım ile 1000+ otel seçeneği sunar. JWT kimlik doğrulama, Redux state management ve Socket.IO ile modern bir rezervasyon deneyimi.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Redux Toolkit",
      "Socket.IO",
      "Tailwind CSS",
      "Prisma ORM",
      "OpenAI API"
    ],
    liveUrl: "https://rotaly-xyz-wvbz.vercel.app/en",
    githubUrl: "https://github.com/yamandogus/Rotaly-XYZ",
    imageUrl: "/rotaly.png",
  },
  {
    title: "OJS Nutrition",
    description:
      "React, Vite, TypeScript, SCSS, React Router DOM, Zustand, Blaze Slider, Material UI kullanılarak geliştirilmiş kapsamlı bir alışveriş uygulaması. Uygulama tamamen duyarlı olup, mobil, tablet ve web üzerinde sorunsuz bir deneyim sunar.",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "Bootstrap",
      "Zustand",
      "Styled Components",
    ],
    liveUrl: "https://dogus-yaman-nutrition.vercel.app/",
    githubUrl: "https://github.com/yamandogus/final-project.git",
    imageUrl: "/ojs.png",
  },
  {
    title: "Weather Map Dashboard",
    description:
      "Gerçek zamanlı hava durumu bilgileri sunan, interaktif bir arayüze sahip Next.js 13 ve NextUI ile geliştirilmiş modern bir hava durumu paneli. Uygulama, masaüstü ve mobil görünümler için duyarlı bir tasarıma, animasyonlu hava durumu göstergelerine ve 5 günlük ayrıntılı hava tahminlerine sahiptir.",
    technologies: [
      "Next.js 13",
      "TypeScript",
      "Tailwind CSS",
      "NextUI",
      "Framer Motion",
      "Lottie Animations",
      "Axios",
      "React",
    ],
    liveUrl: "https://water-map-project.vercel.app/",
    githubUrl: "https://github.com/yamandogus/water-map-project.git",
    imageUrl: "/WaterMap.png",
  },
  {
    title: "Chow Responsive App",
    description:
      "Next.js ve modern web teknolojileri ile geliştirilmiş kapsamlı bir yemek sipariş platformu. Kullanıcılar hesap oluşturabilir, restoranları keşfedebilir ve siparişlerini yönetebilir. NextUI ve Tailwind CSS ile modern bir arayüz, Next Auth ile güvenli kimlik doğrulama sistemi sunulmuştur.",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "NextUI",
      "Tailwind CSS",
      "Redux Toolkit",
      "Next Auth",
      "Framer Motion",
      "Swiper.js",
      "FontAwesome",
    ],
    liveUrl: "https://chow-responsive-app.vercel.app/",
    githubUrl: "https://github.com/yamandogus/chow-responsive-app.git",
    imageUrl: "/crew.png",
  },
  {
    title: "LingoNote - Mobile Note App",
    description:
      "React Native, Expo ve TypeScript kullanılarak geliştirilmiş kullanıcı dostu bir mobil not alma uygulaması. Kullanıcılar notlarını renkli kategorilere ayırabilir, etiketlerle düzenleyebilir ve istatistiklerini takip edebilir. Koyu/açık tema desteği, iOS ve Android uyumluluğu ile cross-platform deneyim sunar. React Navigation ve NativeWind ile modern mobil arayüz tasarımı.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Navigation",
      "NativeWind",
      "Expo Linear Gradient",
      "React Native Toast"
    ],
    liveUrl: "",
    githubUrl: "https://github.com/yamandogus/LingoNote.git",
    imageUrl: "/lingonote.jpeg",
  },
  {
    title: "Star Wars API",
    description:
      "JavaScript ile geliştirilen dinamik bir Star Wars uygulaması. Kullanıcı deneyimini geliştirme için gezegene göre filtreleme özelliği sunar. Karakterler, geldikleri gezegenlere göre listelenir ve filtrelenebilir.",
    technologies: ["JavaScript", "CSS", "HTML"],
    liveUrl: "https://star-wars-inky.vercel.app/",
    githubUrl: "https://github.com/yamandogus/Star-Wars.git",
    imageUrl: "/starwars.png",
  },
  {
    title: "Responsive Web Design",
    description:
      "Bu proje, Figma tasarımını HTML, Sass ve Bootstrap kullanarak koda dökmeyi amaçlamaktadır. Tasarımın görsel olarak etkileyici olması hedeflenmiştir. Teknik açıdan zorlayıcı bir proje olmasa da belirli teknik detaylar konusunda yardıma ihtiyaç duyulabilir.",
    technologies: ["HTML", "CSS/SCSS", "CSS", "Bootstrap"],
    liveUrl: "https://nefa-responsive-web.vercel.app/",
    githubUrl: "https://github.com/yamandogus/Nefa-Responsive-Web.git",
    imageUrl: "/responsive-web.png",
  },
  {
    title: "Placeholder-React",
    description:
      "TypeScript, Bootstrap ve React-Router kullanarak özel bir Placeholder API klonu geliştirdim. Bu uygulama, belirli bir kullanıcıya ait gönderileri ve albümleri görüntüler. Ayrıca kullanıcıların gönderileri beğenmelerine ve kaydetmelerine olanak tanıyarak bunları localStorage'a kaydetmelerini sağlar.",
    technologies: [
      "React",
      "TypeScript",
      "SCSS",
      "Bootstrap",
      "Zustand",
      "Styled Components",
    ],
    liveUrl: "https://placeholder-react-api.vercel.app/",
    githubUrl: "https://github.com/yamandogus/placeholder-react",
    imageUrl: "/placeholder.png",
  },
  {
    title: "GEMİNİ-APİ-CHATBOX",
    description: "Next.js ve Google'ın Gemini AI teknolojisi ile geliştirilmiş modern bir yapay zeka sohbet uygulaması. Kullanıcılar yapay zeka ile etkileşime girebilir, sohbetlerini kaydedebilir ve yönetebilir. Karanlık/aydınlık tema desteği ve gradient animasyonları ile modern bir kullanıcı deneyimi sunar.",
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini AI",
      "HeroUI",
      "React Simple Typewriter"
    ],
    liveUrl: "https://gemine-api-chatbox.vercel.app/",
    githubUrl: "https://github.com/yamandogus/gemine-api-chatbox",
    imageUrl: "/gemini.png",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-4">
          Featured Projects
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Geliştirdiğim projeler ve çalışmalarım
        </p>
      </div>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </motion.div>
    </section>
  );
}
