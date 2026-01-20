import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Github, ExternalLink, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Swiper styles
// @ts-ignore
import "swiper/css";
// @ts-ignore
import "swiper/css/pagination";

const projectsData = [
  {
    id: 1,
    title: "Social Development Platform",
    category: "Web Application",
    description:
      "A clean, focused checkout UI for a Social Development platform designed to reduce friction.",
    image: "https://i.ibb.co.com/h1F6FCv1/Social.png",
    github: "https://github.com/skghosh87?tab=repositories",
    demo: "https://socialdevelopmenteventproject.netlify.app/",
    stack: ["React", "Tailwind CSS", "Firebase", "MongoDB"],
    challenges:
      "Managing state for multiple event types and ensuring responsive grid layouts.",
    future: "Add a real-time chat feature for event organizers.",
  },
  {
    id: 2,
    title: "Garments Tracker Web Platform",
    category: "Web Application",
    description:
      "Garments Order & Production Tracker System is a web-based platform designed to help small and medium-sized garment factories manage orders, production stages, and delivery tracking efficiently.",
    image: "https://i.ibb.co.com/YF1z7ZCF/Garments.png",
    github: "https://github.com/skghosh87?tab=repositories",
    demo: "https://assignment11-garments-tracker.netlify.app/",
    stack: ["React", "Tailwind CSS", "Firebase", "MongoDB"],
    challenges:
      "Implementing real-time production stage tracking and complex role-based access.",
    future: "Integrate automated email notifications for buyers and managers.",
  },
  {
    id: 3,
    title: "GreenNest Indoor Care Web Platform",
    category: "Web Application",
    description:
      "Green Nest is an indoor plant care web application that helps users select, care for, and manage their indoor plants effectively with personalized plant recommendations.",
    image: "https://i.ibb.co.com/FLqRc2jX/Green-nest.png",
    github: "https://github.com/skghosh87?tab=repositories",
    demo: "https://assignment09-greennest-indoor-care.netlify.app/",
    stack: ["React", "Tailwind CSS", "Firebase"],
    challenges:
      "Developing a calculation logic for plant care schedules and responsive UI.",
    future: "Add an AI-powered plant disease diagnostic tool via image upload.",
  },
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState("Web Application");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filteredProjects = projectsData.filter((p) => p.category === filter);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" id="projects">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          My Projects
        </h2>

        {/* ফিল্টার বাটন */}
        <div className="flex justify-center gap-4 mb-10">
          {["Web Application", "Mobile Application"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition-all cursor-pointer ${
                filter === cat
                  ? "bg-brand-purple border-brand-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                  : "border-white/10 text-zinc-400 hover:border-brand-purple/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* স্লাইডার সেকশন */}
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        // !h-auto Swiper এর ডিফল্ট হাইট ইস্যু ফিক্স করে
        className="pb-14 !h-auto"
      >
        {filteredProjects.map((project) => (
          <SwiperSlide key={project.id} className="!h-auto flex">
            {/* কার্ড কন্টেইনার - flex flex-col এবং h-full কার্ডকে সমান লম্বা করে */}
            <div className="glass-card rounded-3xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm group flex flex-col h-full w-full">
              {/* ইমেজ */}
              <div
                className="relative overflow-hidden rounded-2xl aspect-video mb-5 cursor-pointer shrink-0"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Info className="text-white w-10 h-10" />
                </div>
              </div>

              {/* টাইটেল */}
              <h3 className="text-xl font-bold mb-2 text-white">
                {project.title}
              </h3>

              {/* ডেসক্রিপশন - flex-grow খালি জায়গা পূরণ করে বাটনকে নিচে পুশ করে */}
              <p className="text-zinc-400 text-sm mb-6 line-clamp-3 flex-grow">
                {project.description}
              </p>

              {/* বাটন সেকশন - mt-auto সব সময় নিচে ফিক্সড থাকবে */}
              <div className="flex gap-3 mt-auto pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 rounded-full border-white/20 hover:border-brand-purple/50 cursor-pointer"
                  asChild
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Repo <Github className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button
                  size="sm"
                  className="flex-1 rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-white cursor-pointer"
                  asChild
                >
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Demo <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* মডাল (Details Page) */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-zinc-900 border border-white/10 p-6 md:p-10 rounded-3xl max-w-3xl w-full relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={30} />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover rounded-2xl mb-8 border border-white/5"
            />

            <h3 className="text-3xl font-bold text-white mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-brand-purple font-medium mb-6">
              {selectedProject.category}
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-2">
                  Main Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack?.map((s: string) => (
                    <span
                      key={s}
                      className="bg-brand-purple/10 text-brand-purple px-3 py-1 rounded-full text-xs border border-brand-purple/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1">Description:</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <h4 className="text-white font-semibold mb-2">
                    Challenges Faced:
                  </h4>
                  <p className="text-zinc-500 text-xs italic">
                    {selectedProject.challenges}
                  </p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <h4 className="text-white font-semibold mb-2">
                    Future Plans:
                  </h4>
                  <p className="text-zinc-500 text-xs italic">
                    {selectedProject.future}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  className="bg-brand-purple hover:bg-brand-purple/80 flex-1"
                  asChild
                >
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Project
                  </a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Repo
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
