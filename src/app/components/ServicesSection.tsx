"use client";

import { motion } from "framer-motion";
import GitHubCalendar from "react-github-calendar";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function ServicesSection() {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="section-title">
          <span className="gradient-text">GitHub Activity</span>
        </h2>
        <Separator gradient className="max-w-xs mx-auto mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Repolarımı görmek istersen{" "}
          <Link
            className="text-primary hover:text-primary/80 font-semibold hover:underline transition-colors"
            href="https://github.com/yamandogus"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>{" "}
          sayfamı kontrol edebilirsin.
        </p>

        <Button variant="glow" size="lg" asChild className="gap-2">
          <Link href="https://github.com/yamandogus" target="_blank" className="flex flex-row items-center gap-2">
            <Github className="h-5 w-5" />
            GitHub Profile
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card variant="glass" className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex justify-center overflow-x-auto">
              <GitHubCalendar
                username="yamandogus"
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                showWeekdayLabels
                hideColorLegend={false}
                style={{
                  color: "hsl(var(--muted-foreground))",
                }}
                theme={{
                  dark: [
                    "hsl(var(--muted))",
                    "hsl(217 91% 60% / 0.3)",
                    "hsl(217 91% 60% / 0.5)",
                    "hsl(217 91% 60% / 0.7)",
                    "hsl(217 91% 60%)",
                  ],
                }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
