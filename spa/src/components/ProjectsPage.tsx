import { useState, useEffect, useMemo } from 'react';
import { projectsData, Project, ProjectCategory } from '../data/projectsData';

const categories: ProjectCategory[] = ['ai-ml', 'web', 'game', 'tools'];

const categoryLabels: Record<ProjectCategory, string> = {
  'ai-ml': 'AI/ML',
  'web': 'Web',
  'game': 'Games',
  'tools': 'Tools',
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [orbRotationX, setOrbRotationX] = useState(0);
  const [orbRotationY, setOrbRotationY] = useState(0);

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projectsData;
    }
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Auto-select first project on mount or filter change
  useEffect(() => {
    if (filteredProjects.length > 0) {
      const isActiveInFilter = activeId && filteredProjects.some((p) => p.id === activeId);
      
      if (!isActiveInFilter) {
        const firstProjectId = filteredProjects[0].id;
        setActiveId(firstProjectId);
        const index = projectsData.findIndex((p) => p.id === firstProjectId);
        if (index !== -1) {
          const { phi, theta } = getSphericalPosition(index, projectsData.length);
          setOrbRotationY(-theta * (180 / Math.PI));
          setOrbRotationX(-phi * (180 / Math.PI) + 90);
        }
      }
    } else {
      setActiveId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  // Get active project
  const activeProject = useMemo(() => {
    if (!activeId) return null;
    return projectsData.find((p) => p.id === activeId) || null;
  }, [activeId]);

  // Calculate spherical position for dots on orb
  const getSphericalPosition = (index: number, total: number) => {
    // Fibonacci sphere for even distribution
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const i = index + 0.5;
    const phi = Math.acos(1 - (2 * i) / total);
    const theta = 2 * Math.PI * i / goldenRatio;
    return { phi, theta };
  };

  // Convert spherical to 3D cartesian
  const sphericalTo3D = (phi: number, theta: number, radius: number) => {
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    return { x, y, z };
  };

  // Handle project selection
  const handleProjectClick = (project: Project) => {
    setActiveId(project.id);
    const index = projectsData.findIndex((p) => p.id === project.id);
    if (index !== -1) {
      const { phi, theta } = getSphericalPosition(index, projectsData.length);
      setOrbRotationY(-theta * (180 / Math.PI));
      setOrbRotationX(-phi * (180 / Math.PI) + 90);
    }
  };

  // Handle category change
  const handleCategoryChange = (category: ProjectCategory | 'all') => {
    setActiveCategory(category);
    setActiveId(null);
  };


  return (
    <section className="min-h-screen bg-gradient-to-b from-[#020810] via-[#0a1628] to-[#061018] text-white relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl transform -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-blue-500/6 rounded-full blur-3xl transform -translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-white tracking-tight">
            PROJECTS
          </h1>
          <p className="text-white/60 text-lg sm:text-xl tracking-wide">
            Navigate through my work
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-6">
          {/* Left Panel - Bixby Style Orb */}
          <div className="w-full lg:w-[55%] relative order-2 lg:order-1">
            <div className="hidden lg:flex items-center justify-center h-[550px] relative">
              {/* Bixby Orb Container */}
              <div 
                className="relative w-full h-full flex items-center justify-center"
                style={{ 
                  perspective: '1500px',
                  perspectiveOrigin: 'center center',
                }}
              >
                {/* 3D Orb with dots on surface */}
                <div
                  className="relative"
                  style={{
                    width: 300,
                    height: 300,
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${orbRotationX}deg) rotateY(${orbRotationY}deg)`,
                    transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* 3D Sphere Shadow */}
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full"
                    style={{
                      width: 220,
                      height: 60,
                      background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.4) 0%, transparent 70%)',
                      transform: 'translateY(110px) rotateX(90deg)',
                      transformStyle: 'preserve-3d',
                      filter: 'blur(20px)',
                      opacity: 0.6,
                    }}
                  />

                  {/* Main 3D Sphere */}
                  <div 
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Outer sphere with 3D shading */}
                    <div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bixby-orb"
                      style={{
                        width: 220,
                        height: 220,
                        background: `
                          radial-gradient(circle at 30% 30%, 
                            rgba(255, 255, 255, 0.6) 0%,
                            rgba(79, 195, 247, 0.8) 25%,
                            rgba(99, 102, 241, 0.7) 50%,
                            rgba(79, 195, 247, 0.5) 75%,
                            rgba(34, 211, 238, 0.3) 100%
                          )
                        `,
                        boxShadow: `
                          0 0 100px rgba(99, 102, 241, 0.5),
                          0 0 150px rgba(79, 195, 247, 0.3),
                          inset 50px 50px 100px rgba(255, 255, 255, 0.15),
                          inset -50px -50px 100px rgba(0, 0, 0, 0.4),
                          inset 20px -20px 60px rgba(79, 195, 247, 0.2)
                        `,
                        border: '2px solid rgba(255, 255, 255, 0.15)',
                        transformStyle: 'preserve-3d',
                      }}
                    />

                    {/* 3D Grid/Wireframe pattern */}
                    <div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        width: 220,
                        height: 220,
                        transformStyle: 'preserve-3d',
                        pointerEvents: 'none',
                      }}
                    >
                      {/* Latitude lines */}
                      {[-60, -30, 0, 30, 60].map((lat) => {
                        const radius = Math.cos((lat * Math.PI) / 180) * 110;
                        const y = Math.sin((lat * Math.PI) / 180) * 110;
                        return (
                          <div
                            key={`lat-${lat}`}
                            className="absolute left-1/2 -translate-x-1/2 rounded-full border border-white/10"
                            style={{
                              width: radius * 2,
                              height: radius * 2,
                              top: '50%',
                              transform: `translateY(${y - 110}px)`,
                              transformStyle: 'preserve-3d',
                            }}
                          />
                        );
                      })}
                      
                      {/* Longitude lines */}
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((lon) => (
                        <div
                          key={`lon-${lon}`}
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                          style={{
                            width: 2,
                            height: 220,
                            background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.08), transparent)',
                            transform: `rotateY(${lon}deg) rotateX(90deg)`,
                            transformStyle: 'preserve-3d',
                            transformOrigin: 'center center',
                          }}
                        />
                      ))}
                    </div>

                    {/* Inner glow core */}
                    <div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        width: 150,
                        height: 150,
                        background: 'radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.5) 0%, rgba(79, 195, 247, 0.4) 50%, transparent 100%)',
                        boxShadow: 'inset 0 0 50px rgba(255, 255, 255, 0.25)',
                        transformStyle: 'preserve-3d',
                      }}
                    />

                    {/* Dots on orb surface - 3D positioned */}
                    {projectsData.map((project, index) => {
                      const { phi, theta } = getSphericalPosition(index, projectsData.length);
                      const { x, y, z } = sphericalTo3D(phi, theta, 110);
                      const isActive = activeId === project.id;
                      const isVisible = filteredProjects.some((p) => p.id === project.id);

                      // Calculate scale and opacity based on z depth for 3D effect
                      const depthScale = 0.7 + ((z + 110) / 220) * 0.4;
                      const opacity = isVisible ? Math.max(0.4, 0.4 + (z / 110 + 1) * 0.4) : 0.1;
                      const brightness = 0.7 + ((z + 110) / 220) * 0.5;

                      return (
                        <button
                          key={project.id}
                          onClick={() => isVisible && handleProjectClick(project)}
                          disabled={!isVisible}
                          className={`absolute left-1/2 top-1/2 transition-all duration-300 ${
                            isVisible ? 'cursor-pointer' : 'cursor-not-allowed'
                          }`}
                          style={{
                            transform: `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%) scale(${isActive ? 1.6 : depthScale})`,
                            transformStyle: 'preserve-3d',
                            opacity: isActive ? 1 : opacity,
                            filter: isActive ? 'brightness(1.5)' : `brightness(${brightness})`,
                            zIndex: Math.round(z + 150),
                          }}
                        >
                          {/* Dot with 3D shadow */}
                          <div className="relative">
                            {/* Shadow cast by dot */}
                            <div
                              className="absolute rounded-full"
                              style={{
                                width: isActive ? 14 : 10,
                                height: isActive ? 14 : 10,
                                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.6) 0%, transparent 70%)',
                                transform: `translate(${Math.sin(theta) * 2}px, ${Math.cos(phi) * 2}px) scale(1.5)`,
                                filter: 'blur(4px)',
                                opacity: 0.5,
                                zIndex: -1,
                              }}
                            />
                            
                            {/* Main dot */}
                            <div
                              className={`rounded-full transition-all duration-300 ${
                                isActive ? 'bixby-dot-active' : ''
                              }`}
                              style={{
                                width: isActive ? 14 : 10,
                                height: isActive ? 14 : 10,
                                background: isActive
                                  ? 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 1) 0%, rgba(79, 195, 247, 0.95) 40%, rgba(99, 102, 241, 0.85) 100%)'
                                  : `radial-gradient(circle at ${30 + Math.sin(theta) * 20}% ${30 + Math.cos(phi) * 20}%, rgba(255, 255, 255, 0.6) 0%, rgba(79, 195, 247, 0.8) 50%, rgba(99, 102, 241, 0.6) 100%)`,
                                boxShadow: isActive
                                  ? '0 0 25px rgba(79, 195, 247, 1), 0 0 50px rgba(99, 102, 241, 0.7), inset 0 0 12px rgba(255, 255, 255, 0.6), inset -2px -2px 8px rgba(0, 0, 0, 0.3)'
                                  : '0 0 10px rgba(79, 195, 247, 0.6), inset 0 0 6px rgba(255, 255, 255, 0.3), inset -1px -1px 4px rgba(0, 0, 0, 0.2)',
                                border: isActive ? '1px solid rgba(255, 255, 255, 0.9)' : '1px solid rgba(255, 255, 255, 0.4)',
                                transformStyle: 'preserve-3d',
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}

                    {/* Connecting lines to active dot - 3D */}
                    {activeId && (() => {
                      const activeIndex = projectsData.findIndex((p) => p.id === activeId);
                      if (activeIndex === -1) return null;
                      const { phi, theta } = getSphericalPosition(activeIndex, projectsData.length);
                      const { x, y, z } = sphericalTo3D(phi, theta, 110);
                      const lineLength = Math.sqrt(x * x + y * y + z * z);
                      return (
                        <div
                          className="absolute left-1/2 top-1/2"
                          style={{
                            width: 2,
                            height: lineLength,
                            background: 'linear-gradient(to top, rgba(79, 195, 247, 0.5), rgba(79, 195, 247, 0.2), transparent)',
                            transform: `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -100%) rotateX(${-phi * (180 / Math.PI) + 90}deg) rotateY(${theta * (180 / Math.PI)}deg)`,
                            transformStyle: 'preserve-3d',
                            transformOrigin: 'center top',
                            boxShadow: '0 0 10px rgba(79, 195, 247, 0.4)',
                            zIndex: Math.round(z + 149),
                          }}
                        />
                      );
                    })()}
                  </div>
                </div>

                {/* Active project label */}
                {activeProject && (
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center animate-fadeIn pointer-events-none">
                    <div className="text-cyan-400 font-bold text-lg tracking-wide drop-shadow-lg">
                      {activeProject.name}
                    </div>
                    <div className="text-white/50 text-sm mt-1">
                      {categoryLabels[activeProject.category]}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile: Bixby orb */}
            <div className="lg:hidden flex justify-center py-8">
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full bixby-orb"
                  style={{
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.6) 0%, rgba(79, 195, 247, 0.7) 50%, rgba(99, 102, 241, 0.4) 100%)',
                    boxShadow: '0 0 60px rgba(79, 195, 247, 0.5), 0 0 100px rgba(99, 102, 241, 0.3)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Navigation & Details */}
          <div className="w-full lg:w-[45%] space-y-6 order-1 lg:order-2">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeCategory === 'all'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                    : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80'
                  }`}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>

            {/* Project List */}
            <div className="space-y-2 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredProjects.length === 0 ? (
                <div className="text-center py-8 text-white/40">
                  No projects in this category
                </div>
              ) : (
                filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => handleProjectClick(project)}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-300 border ${
                      activeId === project.id
                        ? 'bg-cyan-500/15 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                        : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.06] hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-8 rounded-full transition-all duration-300 ${
                          activeId === project.id
                            ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50'
                            : 'bg-white/20'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm text-white truncate">
                          {project.name}
                        </h3>
                        <p className="text-xs text-white/50 truncate">
                          {project.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Details Panel */}
            {activeProject && (
              <div className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-xl p-5 animate-fadeIn">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">
                      {activeProject.name}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 rounded text-xs font-medium border border-cyan-500/30">
                        {categoryLabels[activeProject.category]}
                      </span>
                      <span className="text-cyan-400/80 text-xs">
                        {activeProject.impact}
                      </span>
                    </div>
                  </div>

                  <p className="text-white/60 text-sm leading-relaxed">
                    {activeProject.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-white/5 text-white/70 rounded text-xs border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {activeProject.links && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {activeProject.links.github && (
                        <a
                          href={activeProject.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg text-sm font-medium transition-all duration-300 border border-cyan-500/40"
                        >
                          GitHub
                        </a>
                      )}
                      {activeProject.links.live && (
                        <a
                          href={activeProject.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg text-sm font-medium transition-all duration-300 border border-cyan-500/40"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.4;
          }
          25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-40px) translateX(-5px);
            opacity: 0.4;
          }
          75% {
            transform: translateY(-20px) translateX(-10px);
            opacity: 0.6;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
        
        .bixby-orb {
          animation: bixbyPulse 4s ease-in-out infinite;
        }
        
        .bixby-dot-active {
          animation: bixbyDotPulse 2s ease-in-out infinite;
        }
        
        @keyframes bixbyPulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            filter: brightness(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.02);
            filter: brightness(1.15);
          }
        }
        
        @keyframes bixbyDotPulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(79, 195, 247, 1), 0 0 40px rgba(99, 102, 241, 0.6), inset 0 0 10px rgba(255, 255, 255, 0.5);
          }
          50% {
            box-shadow: 0 0 30px rgba(79, 195, 247, 1), 0 0 60px rgba(99, 102, 241, 0.8), 0 0 80px rgba(79, 195, 247, 0.4), inset 0 0 15px rgba(255, 255, 255, 0.7);
          }
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(79, 195, 247, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(79, 195, 247, 0.5);
        }
      `}</style>
    </section>
  );
}
