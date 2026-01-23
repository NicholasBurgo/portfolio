import { useEffect, useRef, useState } from "react";
import { projectData, Project } from "../lib/projectData";

export default function Projects() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [titleLetters, setTitleLetters] = useState<HTMLSpanElement[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    // Initialize title with letter animation
    const titleElement = titleRef.current;
    if (!titleElement) return;

    const titleText = "PROJECTS";
    const letters: HTMLSpanElement[] = [];

    titleElement.innerHTML = "";
    const titleWrapper = document.createElement("div");
    titleWrapper.style.display = "inline-flex";
    titleWrapper.style.gap = "0";

    titleText.split("").forEach((char) => {
      const span = document.createElement("span");
      span.className = "text-4xl sm:text-5xl md:text-6xl font-extrabold";

      const letterSpan = document.createElement("span");
      if (char === " ") {
        letterSpan.innerHTML = "&nbsp;";
        letterSpan.classList.add("mx-2");
      } else {
        letterSpan.textContent = char;
      }

      letterSpan.style.display = "inline-block";
      letterSpan.style.transition = "transform 0.2s ease-out";
      letterSpan.style.color = "#ffffff";

      span.appendChild(letterSpan);
      titleWrapper.appendChild(span);
      letters.push(letterSpan);
    });

    titleElement.appendChild(titleWrapper);
    setTitleLetters(letters);

    // Glitch in animation
    setTimeout(() => {
      titleWrapper.classList.add("glitch-in");
    }, 300);
  }, []);

  useEffect(() => {
    // Mouse-over effect for title
    if (titleLetters.length === 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      titleLetters.forEach((letter) => {
        const rect = letter.getBoundingClientRect();
        const letterX = rect.left + rect.width / 2;
        const letterY = rect.top + rect.height / 2;

        const distX = e.clientX - letterX;
        const distY = e.clientY - letterY;
        const distance = Math.sqrt(distX ** 2 + distY ** 2);

        if (distance < 80) {
          const angle = Math.atan2(distY, distX);
          const offset = (80 - distance) / 3;
          letter.style.transform = `translate(${-Math.cos(angle) * offset}px, ${-Math.sin(angle) * offset}px)`;
        } else {
          letter.style.transform = "translate(0, 0)";
        }
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [titleLetters]);

  useEffect(() => {
    // Background activation
    const updateActiveBackground = () => {
      const section = document.querySelector(".home-bg");
      if (section) {
        section.classList.add("active");
      }
    };

    updateActiveBackground();
    window.addEventListener("scroll", updateActiveBackground);
    return () => window.removeEventListener("scroll", updateActiveBackground);
  }, []);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section
        className="section-bg home-bg min-h-screen flex flex-col items-center px-4 py-20 sm:py-32 relative"
      >
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 ref={titleRef} className="flex justify-center gap-0 mb-8"></h1>
            <p className="text-white/70 text-lg sm:text-xl tracking-wide">
              A collection of my work and projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projectData.map((project, index) => (
              <div
                key={index}
                className="project-card p-6 rounded-2xl cursor-pointer transform transition-all duration-300 hover:scale-105"
                onClick={() => handleProjectClick(project)}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-xl mb-4 border border-white/20"
                  />
                ) : (
                  <div className="w-full h-48 bg-gradient-to-br from-[#4fc3f7]/20 to-[#4fc3f7]/5 rounded-xl mb-4 border border-white/20 flex items-center justify-center">
                    <span className="text-4xl text-[#4fc3f7]/40">📁</span>
                  </div>
                )}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-white/80 text-sm sm:text-base mb-4 line-clamp-3">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="tech-tag text-xs sm:text-sm px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="bg-[#0a0f1a] border border-[#4fc3f7]/30 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {selectedProject.title}
              </h2>
              <button
                onClick={closeModal}
                className="text-white/70 hover:text-white text-2xl transition-colors"
              >
                ×
              </button>
            </div>

            {selectedProject.thumbnail && (
              <img
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="w-full h-64 object-cover rounded-xl mb-6 border border-white/20"
              />
            )}

            <div
              className="text-white/80 mb-6 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: selectedProject.longDesc }}
            />

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="tech-tag text-sm px-3 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.links.length > 0 && (
              <div className="flex gap-4">
                {selectedProject.links.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#4fc3f7]/20 hover:bg-[#4fc3f7]/30 border border-[#4fc3f7]/40 rounded-lg text-white transition-colors"
                  >
                    {link.type === "github" ? "GitHub" : "Demo"}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
