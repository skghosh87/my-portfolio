import React from "react";
import {
  Code2,
  FileJson,
  Atom,
  Server,
  Layout,
  Globe,
  Star,
} from "lucide-react";

interface Skill {
  name: string;
  level: number; // ১ থেকে ১০ এর মধ্যে রেটিং
  colorClass: string;
  icon: React.ReactNode;
}

const skillsData: Skill[] = [
  {
    name: "HTML5",
    level: 8,
    colorClass: "text-orange-500",
    icon: <Globe size={24} />,
  },
  {
    name: "CSS3",
    level: 7,
    colorClass: "text-blue-500",
    icon: <Layout size={24} />,
  },
  {
    name: "JS",
    level: 9,
    colorClass: "text-yellow-400",
    icon: <FileJson size={24} />,
  },
  {
    name: "React",
    level: 8,
    colorClass: "text-cyan-400",
    icon: <Atom size={24} />,
  },
  {
    name: "Node.js",
    level: 6,
    colorClass: "text-green-500",
    icon: <Server size={24} />,
  },
  {
    name: "Tailwind",
    level: 9,
    colorClass: "text-sky-400",
    icon: <Code2 size={24} />,
  },
];

const SkillItem: React.FC<{ skill: Skill }> = ({ skill }) => {
  return (
    <div className="flex flex-col gap-4 p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-purple/20 transition-all group backdrop-blur-sm">
      {/* উপরের অংশ: আইকন এবং নাম */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`${skill.colorClass} group-hover:scale-110 transition-transform duration-300`}
          >
            {skill.icon}
          </div>
          <span className="text-white font-semibold text-lg">{skill.name}</span>
        </div>
        {/* রেটিং নাম্বার প্রদর্শন */}
        <span className="text-zinc-500 text-sm font-mono">
          {skill.level}/10
        </span>
      </div>

      {/* স্টার রেটিং অংশ */}
      <div className="flex gap-1">
        {[...Array(10)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={`transition-all duration-500 ${
              i < skill.level
                ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                : "text-gray-100 opacity-30 fill-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" id="skills">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Technical Skills
        </h2>
        <p className="text-zinc-400">My proficiency in various technologies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillsData.map((skill, index) => (
          <SkillItem key={index} skill={skill} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
