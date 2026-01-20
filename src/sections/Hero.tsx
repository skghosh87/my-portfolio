import React from "react";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import picture from "../assets/Samir.jpg";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 py-12 max-w-7xl mx-auto overflow-hidden">
      {/* বাম দিকের কন্টেন্ট */}
      <div className="z-10 w-full md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Hi, I’m <br />
          <span className="text-white text-6xl">Samir Kumar Ghosh</span>
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent">
          Full stack developer
        </h2>
        <p className="text-zinc-400 text-lg max-w-md mx-auto md:mx-0">
          Crafting modern, responsive, and user-friendly websites with passion
          and precision.
        </p>

        {/* বাটন এবং সোশ্যাল আইকন */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-4">
          <Button className="bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 rounded-full px-8 py-6 text-lg transition-all animate-float">
            Download Resume <Download className="ml-2 h-5 w-5" />
          </Button>

          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-brand-purple/20 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-brand-purple/20 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-brand-purple/20 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* ডান দিকের ইমেজ অংশ (লোগো অ্যানিমেশন সহ) */}
      <div className="relative mt-16 md:mt-0 flex justify-center w-full md:w-1/2">
        <div className="relative w-64 h-64 md:w-96 md:h-96">
          {/* ব্যাকগ্রাউন্ড গ্লো */}
          <div className="absolute inset-0 bg-brand-purple/30 blur-[100px] rounded-full" />

          {/* মেইন ইমেজ */}
          <div className="relative w-full h-full rounded-full border-2 border-white/10 overflow-hidden shadow-2xl z-10">
            <img
              src={picture}
              alt="Samir"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* ফ্লোটিং টেক লোগোস */}

          {/* JS - Top Right */}
          <div className="absolute -top-4 -right-4 p-3 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl animate-float z-20">
            <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center text-yellow-500 font-bold text-xs">
              JS
            </div>
          </div>

          {/* React - Middle Left */}
          <div
            className="absolute top-1/4 -left-10 p-3 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl animate-float z-20"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-bold text-xs italic">
              React
            </div>
          </div>

          {/* Node.js - Bottom Right */}
          <div
            className="absolute bottom-10 -right-8 p-3 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl animate-float z-20"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center text-green-500 font-bold text-[10px]">
              NODE
            </div>
          </div>

          {/* MongoDB - Bottom Left */}
          <div
            className="absolute -bottom-4 left-10 p-3 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl animate-float z-20"
            style={{ animationDelay: "1.8s" }}
          >
            <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400 font-bold text-[10px]">
              DB
            </div>
          </div>

          {/* Express - Top Left */}
          <div
            className="absolute -top-8 left-1/4 p-3 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl animate-float z-20"
            style={{ animationDelay: "2.2s" }}
          >
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold text-[10px]">
              EX
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
