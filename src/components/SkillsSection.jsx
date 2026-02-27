import {
  SiHtml5,
  SiCss3,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGraphql,
  SiDocker,
  SiGit,
  SiFigma,
  SiRemix,
} from "react-icons/si";

export const SkillsSection = () => {
  const skills = [
    { icon: <SiHtml5 />, name: "HTML" },
    { icon: <SiCss3 />, name: "CSS" },
    { icon: <SiReact />, name: "React" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiNodedotjs />, name: "Node.js" },
    { icon: <SiExpress />, name: "Express" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiGraphql />, name: "GraphQL" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <SiGit />, name: "Git" },
    { icon: <SiFigma />, name: "Figma" },
    { icon: <SiRemix />, name: "Remix" },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 px-4 bg-[#050A0F] select-none"
    >

      <div className="container mx-auto max-w-6xl text-center">

        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-[#EAEAEA]">
          My{" "}
          <span className="text-[#00E6FF] drop-shadow-[0_0_1px_#00E6FF]">
            Tech Stack
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-10">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="group flex flex-col items-center"
            >
              <div
                className="w-20 h-20 flex items-center justify-center 
                rounded-2xl bg-white/5 backdrop-blur-md
                text-4xl text-[#EAEAEA]
                border border-cyan-500/10
                transition-all duration-300
                group-hover:bg-cyan-500/10
                group-hover:text-[#00E6FF]
                group-hover:scale-110
                group-hover:border-cyan-400/40
                group-hover:shadow-[0_0_20px_rgba(0,230,255,0.25)]"
              >
                {skill.icon}
              </div>

              <p className="mt-3 text-sm text-[#9CA3AF] group-hover:text-[#EAEAEA] transition-colors">
                {skill.name}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};