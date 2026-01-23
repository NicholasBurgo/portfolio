import { useEffect, useRef, useState } from "react";

const subtitles = [
  "Machine Learning Developer",
  "Full Stack Developer",
  "UI/UX Designer",
];

export default function Home() {
  const nameRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const [allLetters, setAllLetters] = useState<HTMLSpanElement[]>([]);
  const [currentSubtitle, setCurrentSubtitle] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Initialize name
    const nameElement = nameRef.current;
    if (!nameElement) return;

    const fullName = "NICHOLAS BURGO";
    const letters: HTMLSpanElement[] = [];

    nameElement.innerHTML = "";
    const nameWrapper = document.createElement("div");
    nameWrapper.style.display = "inline-flex";
    nameWrapper.style.gap = "0";
    nameWrapper.style.transform = "rotate(-2deg)";

    fullName.split("").forEach((char) => {
      const span = document.createElement("span");
      span.className = "text-4xl sm:text-5xl md:text-[5rem]";

      const letterSpan = document.createElement("span");
      if (char === " ") {
        letterSpan.innerHTML = "&nbsp;";
        letterSpan.classList.add("mx-2");
      } else {
        letterSpan.textContent = char;
      }

      letterSpan.style.display = "inline-block";
      letterSpan.style.transition = "transform 0.2s ease-out";

      span.appendChild(letterSpan);
      nameWrapper.appendChild(span);
      letters.push(letterSpan);
    });

    nameElement.appendChild(nameWrapper);
    setAllLetters(letters);

    // Glitch in animation
    setTimeout(() => {
      nameWrapper.classList.add("glitch-in");
    }, 500);
  }, []);

  useEffect(() => {
    // Mouse-over effect for name and subtitle
    const handleMouseMove = (e: MouseEvent) => {
      // Get all subtitle letters dynamically
      const subtitleLetters = subtitleRef.current?.querySelectorAll<HTMLSpanElement>(".subtitle-letter") || [];
      const allElements = [...allLetters, ...Array.from(subtitleLetters)];

      allElements.forEach((letter) => {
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
  }, [allLetters]);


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

  useEffect(() => {
    // Cycle through subtitles with smooth fade
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentSubtitle((prev) => (prev + 1) % subtitles.length);
        setIsVisible(true);
      }, 600);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section
        id="home"
        className="section-bg home-bg min-h-screen flex flex-col items-center justify-between px-4 text-center pt-26 pb-8 relative"
      >
        <div className="flex-1 flex flex-col items-center justify-center relative z-10">
          <div className="animate-scale-in">
            <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white mb-2 whitespace-nowrap relative">
              <div id="name" ref={nameRef} className="flex justify-center gap-0"></div>
            </h2>
            <div
              ref={subtitleRef}
              className={`text-lg sm:text-xl md:text-2xl font-medium tracking-[0.15em] text-white/70 transition-opacity duration-500 ease-in-out flex justify-center ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transform: "rotate(-2deg)" }}
            >
              {subtitles[currentSubtitle].split("").map((char, i) => (
                <span
                  key={`${currentSubtitle}-${i}`}
                  className="subtitle-letter inline-block transition-transform duration-200 ease-out"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
