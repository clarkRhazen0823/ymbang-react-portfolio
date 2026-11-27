import {
  LuCode,
  LuGraduationCap,
  LuLayers,
  LuTerminal,
} from 'react-icons/lu';

const highlights = [
  {
    icon: LuCode,
    title: 'Web Development',
    description:
      'Building responsive websites and clean user interfaces using HTML, CSS, Tailwind CSS, JavaScript, and React.',
  },
  {
    icon: LuTerminal,
    title: 'Java & Core Programming',
    description:
      'Developing problem-solving and object-oriented skills through Java, Python, and C/C++ applications.',
  },
  {
    icon: LuLayers,
    title: 'Hands-On Projects',
    description:
      'Turning ideas into working software, from a PHP and Supabase voting platform to a school website.',
  },
  {
    icon: LuGraduationCap,
    title: 'Continuous Learning',
    description:
      'First-year BSIT student actively learning fundamentals of programming in Java',
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center ">
          {/* Left Column */}
          <div className="space-y-8 ">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <br />
              <span className="font-serif italic font-normal text-white">
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm Clark Rhazen Ymbang, a first-year Bachelor of Science in
                Information Technology student based in Santa Barbara, Iloilo,
                Philippines. I enjoy building clean, responsive websites and
                writing structured Java applications that solve practical
                problems.
              </p>
              <p>
                My current focus spans front-end web development with HTML, CSS,
                Tailwind CSS, JavaScript, and React, alongside core programming
                in Java, Python, and C/C++. Using tools like Git, GitHub, VS
                Code, and JetBrains IDEs, I'm steadily growing from classroom
                fundamentals to real-world projects.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Every project is a chance to write cleaner code, understand how
                things work under the hood, and build something genuinely
                useful."
              </p>
            </div>
          </div>
          {/* Right Column - 	Highlights */}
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
