const root = document.documentElement;
const body = document.body;
const header = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress");
const navLinks = document.getElementById("nav-links");
const menuToggle = document.getElementById("menu-toggle");
const themeToggle = document.getElementById("theme-toggle");
const navButtons = [...document.querySelectorAll("[data-scroll-target]")];
const sectionIds = ["home", "about", "experience", "projects", "skills", "education", "certifications", "contact"];
const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  root.classList.add("dark");
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const offset = 82;
  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
  navLinks.classList.remove("open");
  body.classList.remove("menu-open");
  header.classList.remove("menu-active");
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => scrollToSection(button.dataset.scrollTarget));
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  body.classList.toggle("menu-open");
  header.classList.toggle("menu-active");
});

themeToggle.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
});

function updateHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 50);

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  const current = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 110 && rect.bottom >= 110;
  });

  if (current) {
    document.querySelectorAll(".nav-links button").forEach((button) => {
      button.classList.toggle("active", button.dataset.scrollTarget === current.id);
    });
  }
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("resize", updateHeaderState);
updateHeaderState();

const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const shouldShow = filter === "All" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const skills = [
  { name: "React.js", level: "Intermediate" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Express.js", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "JavaScript", level: "Advanced" },
  { name: "Flutter", level: "Beginner" },
  { name: "Dart", level: "Beginner" },
  { name: "HTML5", level: "Advanced" },
  { name: "CSS3", level: "Advanced" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Git", level: "Beginner" },
  { name: "GitHub", level: "Beginner" },
  { name: "REST API", level: "Advanced" },
  { name: "Socket.io", level: "Intermediate" },
];

const skillCloud = document.getElementById("skill-cloud");
skills.forEach((skill) => {
  const pill = document.createElement("button");
  pill.className = "skill-pill";
  pill.type = "button";
  pill.textContent = skill.name;
  pill.dataset.level = skill.level;
  skillCloud.appendChild(pill);
});

function setupParticles() {
  const canvas = document.getElementById("particle-canvas");
  const context = canvas.getContext("2d");
  const particles = [];
  const particleCount = 50;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();

  for (let index = 0; index < particleCount; index += 1) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
    });
  }

  function animate() {
    context.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = "rgba(16, 218, 250, 0.3)";
      context.fill();
    });

    particles.forEach((first, index) => {
      particles.slice(index + 1).forEach((second) => {
        const dx = first.x - second.x;
        const dy = first.y - second.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          context.beginPath();
          context.strokeStyle = `rgba(16, 218, 250, ${0.2 * (1 - distance / 150)})`;
          context.lineWidth = 0.5;
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      });
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  animate();
}
// Initialize Lucide icons
if (window.lucide) {
  lucide.createIcons();
}

setupParticles();
