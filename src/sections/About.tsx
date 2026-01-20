import React from "react";
import { Monitor, Smartphone, Lightbulb } from "lucide-react";
import picture from "../assets/Samir.jpg";

const About: React.FC = () => {
  return (
    <section
      className="py-20 px-6 max-w-7xl mx-auto flex flex-col items-center gap-16"
      id="about"
    >
      {/* শিরোনাম */}
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
        About Me
      </h2>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
        {/* বাম দিকের ইমেজ */}
        <div className="relative group">
          {/* ইমেজের পেছনের গ্লোয়িং বর্ডার */}
          <div className="absolute inset-0 bg-brand-purple/40 blur-[50px] rounded-full scale-110 group-hover:bg-brand-pink/40 transition-all duration-500" />

          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-brand-purple/30 p-2">
            <img
              src={picture}
              alt="About Samir"
              className="w-full h-full object-cover object-top rounded-full "
            />
          </div>
        </div>

        {/* ডান দিকের টেক্সট কন্টেন্ট */}
        <div className="lg:w-1/2 space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-pink">
              I'm Samir Kumar Ghosh
            </h3>
            <p className="text-zinc-300 leading-relaxed text-lg">
              I am a{" "}
              <span className="text-brand-purple font-semibold">
                Junior Full Stack Developer
              </span>
              . I have successfully completed my{" "}
              <span className="text-white/90">Diploma in Computer Science</span>
              .
            </p>
            <p className="text-zinc-400">
              Currently, I am working at a school while passionately building
              modern web applications. I specialize in creating tailored digital
              solutions using the MERN stack (MongoDB, Express, React, Node.js)
              and other cutting-edge technologies.
            </p>
          </div>

          {/* কার্ডের মতো কাজের ক্ষেত্রগুলো */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-brand-purple/50 transition-colors group">
              <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                <Monitor className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">
                Web Application Development
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-brand-pink/50 transition-colors group">
              <div className="p-3 rounded-xl bg-brand-pink/10 text-brand-pink group-hover:bg-brand-pink group-hover:text-white transition-all">
                <Smartphone className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">
                Mobile Application Development
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-brand-purple/50 transition-colors group">
              <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                <Lightbulb className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">Problem Solving</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
