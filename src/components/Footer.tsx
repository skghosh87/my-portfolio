import React from "react";
import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#050505]/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* বাম পাশ: লোগো এবং ছোট বর্ণনা */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">
              Samir<span className="text-brand-purple">.dev</span>
            </h2>
            <p className="text-zinc-500 max-w-xs text-sm">
              Building digital experiences with passion and precision. Let's
              create something amazing together.
            </p>
          </div>

          {/* মাঝখান: সোশ্যাল মিডিয়া লিঙ্কস */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-zinc-400 hover:text-brand-purple transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-brand-purple transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-brand-purple transition-colors"
            >
              <Twitter size={20} />
            </a>
            <a
              href="mailto:your@email.com"
              className="text-zinc-400 hover:text-brand-purple transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* ডান পাশ: ব্যাক টু টপ বাটন */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-all bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-brand-purple/50"
          >
            <span className="text-sm font-medium">Back to top</span>
            <ArrowUp
              size={16}
              className="group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </div>

        {/* নিচের অংশ: কপিরাইট */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-xs uppercase tracking-widest">
          <p>
            © {new Date().getFullYear()} Samir Kumar Ghosh. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* নিচের কোণায় একটি হালকা গ্লোয়িং ইফেক্ট */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent blur-md" />
    </footer>
  );
};

export default Footer;
