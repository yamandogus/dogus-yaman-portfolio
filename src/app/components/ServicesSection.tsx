"use client";
import { Button } from "@nextui-org/react";
import GitHubCalendar from "react-github-calendar";

export default function ServicesSection() {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-4">
          GitHub Activity
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        <p className="text-gray-600 mt-4 mb-8 max-w-2xl mx-auto leading-relaxed">
          Repolarımı görmek istersen{" "}
          <a
            className="text-blue-600 hover:text-blue-800 font-semibold hover:underline duration-300 transition ease-in-out"
            href="https://github.com/yamandogus"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          sayfamı kontrol edebilirsin.
        </p>
        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg px-8 py-3 font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          GitHub Calendar
        </Button>
        <div className="flex justify-center items-center font-bold text-gray-400 mt-8">
          <GitHubCalendar
            username="yamandogus"
            colorScheme="dark"
            blockSize={12}
            blockMargin={4}
            showWeekdayLabels
            hideColorLegend={false}
          />
        </div>
      </div>
    </section>
  );
}
