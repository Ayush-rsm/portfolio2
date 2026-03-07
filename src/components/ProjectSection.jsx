import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "QuickShow",
    description:
      "Full-stack movie ticket booking platform with seat-based reservations, secure multi-provider authentication via Clerk, admin dashboard management, and background workflows powered by Inngest.",
    image: "/Quickshow.png",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Clerk", "Inngest"],
    demoUrl: "#",
    githubUrl: "https://github.com/Ayush-rsm/Quickshowwwww",
  },
  {
    id: 2,
    title: "Hospital Management System | IIT Roorkee",
    description:
      "Full-stack hospital management platform with multi-level authentication (Patient/Doctor/Admin), appointment scheduling, secure online payments, and responsive dashboards powered by scalable REST APIs.",
    image: "/Hospital-Management-System.png",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
    demoUrl: "#",
    githubUrl: "https://github.com/Ayush-rsm/Hospital-Management-System",
  },
  {
    id: 3,
    title: "Input-Box Extension",
    description:
      "AI-powered Firefox extension that enhances typing UX with overlay input boxes, real-time keystroke mirroring, and intelligent CSS-based webpage transformations.",
    image: "/Custom-Input-Box.png",
    tags: ["JavaScript", "Firefox Extension APIs", "Gemini API"],
    demoUrl: "#",
    githubUrl: "https://github.com/Ayush-rsm/InputBox",
  },
  {
    id: 4,
    title: "Mini Browser Engine",
    description:
      "Built a simplified browser engine implementing HTML parsing, DOM tree construction, CSS selector-based styling, and a custom render-layout-paint pipeline using Canvas API.",
    image: "/Mini-Browser-Engine.png",
    tags: ["JavaScript", "HTML", "Canvas API", "Rendering Engine"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="relative py-24 px-4 bg-[#050A0F] text-[#EAEAEA] overflow-hidden select-none"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured{" "}
          <span className="text-[#00E6FF] drop-shadow-[0_0_1px_rgba(0,230,255,0.6)]">
            Projects
          </span>
        </h2>

        <p className="text-center text-[#9CA3AF] mb-14 max-w-2xl mx-auto">
          Production-level applications showcasing full-stack engineering,
          AI workflows, and scalable system architecture.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden 
                         bg-white/5 backdrop-blur-xl
                         border border-white/10
                         transition-all duration-500
                         hover:-translate-y-3
                         hover:border-cyan-400/40
                         hover:shadow-[0_0_40px_rgba(0,230,255,0.25)]"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs font-medium 
                                 bg-cyan-500/10 text-cyan-300 
                                 border border-cyan-400/20 
                                 rounded-full backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[#9CA3AF] text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex items-center gap-5">
                  {/* <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a> */}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="text-center mt-16">
          <a
            href="https://github.com/Ayush-rsm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full 
                       border border-cyan-400 text-cyan-400 
                       hover:bg-cyan-400 hover:text-black 
                       hover:shadow-[0_0_25px_rgba(0,230,255,0.5)]
                       transition-all duration-300"
          >
            Explore More on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};