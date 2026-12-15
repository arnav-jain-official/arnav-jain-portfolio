import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Welth - AI-Powered Personal Finance Platform",
    description:
      "A full-stack finance platform for multiple accounts, transactions, budgets, and dashboard reporting. Includes Gemini-powered receipt scanning, recurring transactions, budget alerts, and monthly AI reports.",
    image: "/projects/welth.png",
    tags: ["Next.js 15", "React", "Prisma", "PostgreSQL", "Gemini", "Clerk"],
    link: "https://sem-v-college-project.vercel.app/",
    linkLabel: "Live App",
    github: "https://github.com/arnav-jain-official/Sem-V-College-Project",
  },
  {
    title: "Vehicle Parking Management System",
    description:
      "A role-based parking platform with real-time spot availability, booking/release workflows, reservation history, dashboards, REST APIs, CSV exports, and analytics. Uses Redis caching and Celery for scheduled jobs.",
    image: "/projects/parking.png",
    tags: ["Python", "Flask", "Vue.js 3", "SQLite", "Redis", "Celery"],
    link: "https://github.com/22f3002052/vehicle_parking_app_v2_22f3002052",
    linkLabel: "Repository",
    github: "https://github.com/22f3002052/vehicle_parking_app_v2_22f3002052",
  },
  {
    title: "Pixel Clear - Image Restoration Platform",
    description:
      "An image restoration platform combining FSRCNN-based 4x super-resolution with custom deblurring. Built with a Flask dashboard and REST API workflow for upload, processing, and retrieval.",
    image: "/projects/pixel-clear.png",
    tags: ["Python", "FSRCNN", "OpenCV", "Flask", "REST APIs"],
    link: "https://pixel-clear.onrender.com/",
    linkLabel: "Live Demo",
    github: "https://github.com/ArnavJain0/Pixel-Clear",
  },
  {
    title: "Workspace Rental Price Tier Prediction",
    description:
      "A machine learning project for multiclass rental-price tier prediction. Performed EDA, feature engineering, and built a LightGBM-CatBoost ensemble evaluated with 5-fold StratifiedGroupKFold (0.71535 OOF Macro F1).",
    image: "/projects/workspace-rental.jpg",
    tags: ["Python", "Pandas", "Scikit-learn", "LightGBM", "CatBoost"],
    link: "https://www.kaggle.com/code/ds22f3002052/22f3002052-notebook-2026t3",
    linkLabel: "Notebook",
    github: "",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects I've
            <span className="font-serif italic font-normal text-white">
              {" "}
              built & learned from.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of projects from my learning journey — spanning AI,
            machine learning, and full-stack web development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.linkLabel}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  {project.github && project.github !== project.link && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.linkLabel}
                    className="text-muted-foreground hover:text-primary transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </a>
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton
            href="https://github.com/arnav-jain-official"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
