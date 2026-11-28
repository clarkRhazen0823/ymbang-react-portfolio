import {
  LuCode,
  LuLayoutDashboard,
  LuServer,
  LuTerminal,
} from 'react-icons/lu';

const highlights = [
  {
    icon: LuCode,
    title: 'Web Development & Deployment',
    description:
      'Building responsive websites and portfolios with HTML, CSS, Tailwind CSS, JavaScript, and React, with hands-on hosting, DNS setup, and GitHub Pages/InfinityFree deployment.',
  },
  {
    icon: LuServer,
    title: 'Web & Voting Systems',
    description:
      'Developing role-based web applications and structured backends—such as Click to Vote using .NET technologies and Supabase—to replace manual workflows.',
  },
  {
    icon: LuLayoutDashboard,
    title: 'Interactive UI & Dashboards',
    description:
      'Crafting intuitive interfaces and live telemetry dashboards with dynamic data rendering, backed by a 92.50 System Usability Scale (SUS) score.',
  },
  {
    icon: LuTerminal,
    title: 'Programming & Dev Workflow',
    description:
      'Writing clean code in Java, Python, and C/C++ using VS Code, Apache NetBeans, JetBrains IDEs, Git/GitHub, XAMPP, and Python virtual environments.',
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Professional Summary */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Practical web solutions,
              <br />
              <span className="font-serif italic font-normal text-white">
                built from real-world projects.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm Clark Rhazen G. Ymbang, a Bachelor of Science in Information
                Technology student at West Visayas State University based in
                Santa Barbara, Iloilo, Philippines. I focus on web development,
                responsive user interfaces, and reliable software that
                streamlines everyday workflows.
              </p>
              <p>
                Through my work immersion at Iloilo Science and Technology
                University and my capstone project, Click to Vote, I've deployed
                live websites, built role-based platforms with .NET and
                Supabase, and worked across Java, Python, C/C++, HTML, CSS,
                Tailwind CSS, JavaScript, and React.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Great things in business are never done by one person; they're
                done by a team of people." – Steve Jobs
              </p>
            </div>
          </div>

          {/* Right Column - Highlights & Capabilities */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
