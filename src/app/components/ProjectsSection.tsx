"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { Separator } from "@/components/ui/separator";

const projects = [
  {
    title: "Representative Dashboard (TGB)",
    description:
      "Müşteri temsilcileri için geliştirilmiş, ekran geçişlerini ve manuel iş yükünü azaltan çok modüllü iç dashboard projesi. Kullanılabilirlik ve gerçek iş ihtiyaçlarına odaklanan modern bir arayüz.",
    myRole:
      "Projenin frontend mimarisini tasarladım ve geliştirdim. Kullanıcı deneyimini iyileştirmek için component-based bir yapı kurdum, Shadcn UI ile modern ve erişilebilir bir arayüz oluşturdum. Dashboard'un performansını optimize ettim ve responsive tasarım uyguladım.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Component Architecture",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/yamandogus",
    imageUrl: "/representative_dashboard_placeholder.png",
  },
  {
    title: "Rotaly - Hotel Reservation System",
    description:
      "Next.js 15, React 19, TypeScript ve PostgreSQL kullanılarak geliştirilmiş kapsamlı bir otel rezervasyon platformu. Çok dilli destek, gerçek zamanlı iletişim, AI destekli müşteri desteği, güvenli ödeme sistemi ve responsive tasarım ile 1000+ otel seçeneği sunar.",
    myRole:
      "Full-stack geliştirme sürecinde frontend tarafını tamamen ben üstlendim. Redux Toolkit ile state management yapısını kurdum, Socket.IO ile gerçek zamanlı iletişim özelliklerini entegre ettim. Çok dilli (i18n) yapıyı implemente ettim ve OpenAI API ile AI destekli müşteri desteği özelliğini geliştirdim. Responsive tasarım ve kullanıcı deneyimi optimizasyonlarını yaptım.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Redux Toolkit",
      "Socket.IO",
      "Tailwind CSS",
      "Prisma ORM",
      "OpenAI API",
    ],
    liveUrl: "https://rotaly-xyz-wvbz.vercel.app/en",
    githubUrl: "https://github.com/yamandogus/Rotaly-XYZ",
    imageUrl: "/rotaly.png",
  },
  {
    title: "OJS Nutrition",
    description:
      "React, Vite, TypeScript, SCSS, React Router DOM, Zustand, Blaze Slider, Material UI kullanılarak geliştirilmiş kapsamlı bir alışveriş uygulaması. Uygulama tamamen duyarlı olup, mobil, tablet ve web üzerinde sorunsuz bir deneyim sunar.",
    myRole:
      "E-ticaret uygulamasının tüm frontend geliştirmesini yaptım. Zustand ile state management yapısını kurdum, React Router DOM ile sayfa yönlendirmelerini implemente ettim. Material UI ve Bootstrap ile responsive tasarım oluşturdum. Ürün filtreleme, sepet yönetimi ve kullanıcı arayüzü optimizasyonlarını gerçekleştirdim.",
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
      "Gerçek zamanlı hava durumu bilgileri sunan, interaktif bir arayüze sahip Next.js 13 ve NextUI ile geliştirilmiş modern bir hava durumu paneli. Uygulama, masaüstü ve mobil görünümler için duyarlı bir tasarıma sahiptir.",
    myRole:
      "Hava durumu dashboard'unun tüm geliştirmesini yaptım. API entegrasyonlarını Axios ile gerçekleştirdim, Framer Motion ile animasyonlar ekledim. Lottie Animations ile görsel zenginlik sağladım. NextUI ile modern ve kullanıcı dostu bir arayüz tasarladım. Harita entegrasyonu ve gerçek zamanlı veri güncellemelerini implemente ettim.",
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
      "Next.js ve modern web teknolojileri ile geliştirilmiş kapsamlı bir yemek sipariş platformu. Kullanıcılar hesap oluşturabilir, restoranları keşfedebilir ve siparişlerini yönetebilir.",
    myRole:
      "Yemek sipariş platformunun frontend geliştirmesini tamamladım. Next Auth ile kimlik doğrulama sistemi kurdum, Redux Toolkit ile global state management implemente ettim. Swiper.js ile carousel bileşenleri oluşturdum. Restoran arama, filtreleme ve sipariş yönetimi özelliklerini geliştirdim. Framer Motion ile sayfa geçiş animasyonları ekledim.",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "NextUI",
      "Tailwind CSS",
      "Redux Toolkit",
      "Next Auth",
      "Framer Motion",
      "Swiper.js",
    ],
    liveUrl: "https://chow-responsive-app.vercel.app/",
    githubUrl: "https://github.com/yamandogus/chow-responsive-app.git",
    imageUrl: "/crew.png",
  },
  {
    title: "LingoNote - Mobile Note App",
    description:
      "React Native, Expo ve TypeScript kullanılarak geliştirilmiş kullanıcı dostu bir mobil not alma uygulaması. Kullanıcılar notlarını renkli kategorilere ayırabilir, etiketlerle düzenleyebilir ve istatistiklerini takip edebilir.",
    myRole:
      "Mobil uygulamanın tüm geliştirmesini React Native ve Expo ile yaptım. React Navigation ile sayfa yönlendirmelerini kurdum, NativeWind ile Tailwind CSS benzeri styling uyguladım. Not kategorilendirme, etiketleme ve istatistik takip özelliklerini implemente ettim. Expo Linear Gradient ile görsel tasarımı zenginleştirdim ve kullanıcı deneyimini optimize ettim.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Navigation",
      "NativeWind",
      "Expo Linear Gradient",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/yamandogus/LingoNote.git",
    imageUrl: "/lingonote.jpeg",
  },
  {
    title: "Star Wars API",
    description:
      "JavaScript ile geliştirilen dinamik bir Star Wars uygulaması. Kullanıcı deneyimini geliştirme için gezegene göre filtreleme özelliği sunar. Karakterler, geldikleri gezegenlere göre listelenir ve filtrelenebilir.",
    myRole:
      "Vanilla JavaScript ile Star Wars API'sini kullanarak dinamik bir uygulama geliştirdim. API'den veri çekme, filtreleme ve görüntüleme özelliklerini implemente ettim. Gezegene göre karakter filtreleme sistemi kurdum. Responsive tasarım ve kullanıcı arayüzü optimizasyonlarını yaptım.",
    technologies: ["JavaScript", "CSS", "HTML"],
    liveUrl: "https://star-wars-inky.vercel.app/",
    githubUrl: "https://github.com/yamandogus/Star-Wars.git",
    imageUrl: "/starwars.png",
  },
  {
    title: "GEMİNİ-APİ-CHATBOX",
    description:
      "Next.js ve Google'ın Gemini AI teknolojisi ile geliştirilmiş modern bir yapay zeka sohbet uygulaması. Kullanıcılar yapay zeka ile etkileşime girebilir, sohbetlerini kaydedebilir ve yönetebilir.",
    myRole:
      "AI sohbet uygulamasının tüm geliştirmesini yaptım. Google Gemini AI API'sini entegre ettim ve sohbet akışını optimize ettim. Sohbet geçmişi kaydetme ve yönetme özelliklerini implemente ettim. HeroUI ile modern bir arayüz tasarladım. Kullanıcı deneyimini iyileştirmek için gerçek zamanlı mesajlaşma ve animasyonlar ekledim.",
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini AI",
      "HeroUI",
    ],
    liveUrl: "https://gemine-api-chatbox.vercel.app/",
    githubUrl: "https://github.com/yamandogus/gemine-api-chatbox",
    imageUrl: "/gemini.png",
  },
];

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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="section-title">
          <span className="gradient-text">Featured Projects</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Geliştirdiğim projeler ve çalışmalarım. Her biri farklı teknolojiler
          ve yaklaşımlarla oluşturulmuş özenli tasarımlar.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {projects.map((project) => (
          <motion.div key={project.title} variants={itemVariants}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
