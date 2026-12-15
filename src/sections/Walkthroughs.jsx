import { PlayCircle, Clock, ArrowUpRight } from "lucide-react";

const walkthroughs = [
  {
    title: "Welth - AI-Powered Personal Finance Platform",
    description:
      "A quick walkthrough of the dashboard, transactions, receipt scanning, and budgeting flow.",
    link: "https://sem-v-college-project.vercel.app/",
    linkLabel: "Live App",
  },
  {
    title: "Vehicle Parking Management System",
    description:
      "A demo of booking, spot availability, admin management, and reporting workflows.",
    link: "https://github.com/22f3002052/vehicle_parking_app_v2_22f3002052",
    linkLabel: "Repository",
  },
  {
    title: "Pixel Clear - Image Restoration Platform",
    description:
      "A walkthrough of image upload, restoration processing, and result retrieval.",
    link: "https://pixel-clear.onrender.com/",
    linkLabel: "Live Demo",
  },
  {
    title: "Workspace Rental Price Tier Prediction",
    description:
      "An overview of the problem, feature engineering approach, and model evaluation.",
    link: "https://www.kaggle.com/code/ds22f3002052/22f3002052-notebook-2026t3",
    linkLabel: "Notebook",
  },
];

export const Walkthroughs = () => {
  return (
    <section id="walkthroughs" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Video Walkthroughs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            See the projects
            <span className="font-serif italic font-normal text-white">
              {" "}
              in action.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            I&apos;m preparing short walkthrough videos for my projects. For now,
            you can explore the live demos and repositories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {walkthroughs.map((item, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl overflow-hidden animate-fade-in border border-primary/10"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Video Placeholder */}
              <div className="relative aspect-video bg-surface/60 border-b border-border/50 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-highlight/10" />
                <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="relative text-center px-6">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full glass flex items-center justify-center border border-primary/30">
                    <PlayCircle className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">Video coming soon</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    Walkthrough not uploaded yet
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline pt-1"
                >
                  {item.linkLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
