"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const experiences = [
  {
    company: "Turkcell Global Bilgi",
    position: "Müşteri Temsilcisi",
    duration: "Mayıs 2021 - Devam Ediyor",
    type: "work",
    description:
      "Son 3.5 yıldır Müşteri Hizmetleri Temsilcisi olarak hem çağrı merkezi operasyonlarında hem de yazılı iletişimde görev almaktayım.",
    responsibilities: [
      "Çözüm odaklı müşteri hizmeti sunma",
      "Çağrı merkezi operasyonlarını yönetme",
      "Yazılı iletişimi yönetme",
      "Teknolojik gelişmeleri takip etme",
    ],
  },
  {
    company: "OnlyJS Academy",
    position: "Frontend Geliştirme Kursiyeri",
    duration: "Ocak 2023 - Devam Ediyor",
    type: "education",
    description:
      "OnlyJS Academy'de React.js, TypeScript, JavaScript, Bootstrap, Material-UI ve CSS-in-JS konularında uzmanlık kazandım. HTML, CSS, SASS ve CSSNext ile geliştirme sürecini optimize ediyorum.",
  },
  {
    company: "Yazaki Otomotiv",
    position: "Üretim Personeli",
    duration: "Şubat 2018 - Temmuz 2018",
    type: "work",
    description:
      "Otomotiv sektöründe çalıştım, uluslararası projelere katıldım ve bir yıl yurtdışında bulundum. Yenilikçi çözümler geliştirme ve global iş ortamında deneyim kazanma fırsatı elde ettim.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

export default function WorkExperience() {
  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="section-title">
          <span className="gradient-text">Work Experience</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Profesyonel deneyimlerim ve kariyer yolculuğum
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-background hidden md:block z-10" />

              <Card
                variant="glass"
                className="md:ml-16 overflow-hidden group"
              >
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${exp.type === "education" ? "bg-secondary/20" : "bg-primary/20"}`}>
                        {exp.type === "education" ? (
                          <GraduationCap className="h-5 w-5 text-secondary" />
                        ) : (
                          <Briefcase className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {exp.company}
                        </h3>
                        <p className="text-muted-foreground font-medium">
                          {exp.position}
                        </p>
                      </div>
                    </div>
                    <Badge variant="glass" className="gap-1 w-fit">
                      <Calendar className="h-3 w-3" />
                      {exp.duration}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.responsibilities && (
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
