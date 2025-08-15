export default function PortfolioFour() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-black">
      {/* Header Section */}
      <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 bg-gradient-to-br from-slate-800 via-emerald-900 to-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-8">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left flex-1 order-2 lg:order-1">
              <div className="mb-6">
                <span className="inline-block bg-gradient-to-r from-emerald-500/20 to-green-600/20 text-emerald-400 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-500/30 mb-4">
                  🚀 Full-Stack Development Portfolio
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 md:mb-6 leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-white via-emerald-100 to-white bg-clip-text text-transparent">
                  Waseem Shahzad
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light mb-6 md:mb-8 max-w-2xl lg:max-w-none mx-auto lg:mx-0 leading-relaxed">
                <span className="text-emerald-400 font-medium">
                  Senior Full-Stack Developer
                </span>{" "}
                - Crafting innovative web solutions with cutting-edge
                technologies
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>React & Next.js</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Node.js & Python</span>
                </div>
              </div>

              <div className="w-24 md:w-32 lg:w-40 h-1 md:h-1.5 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 mx-auto lg:mx-0 rounded-full shadow-lg"></div>
            </div>

            {/* Right Side - Portfolio Stats */}
            <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="bg-gradient-to-br from-emerald-500/20 to-green-600/20 p-8 rounded-3xl border border-emerald-500/30 backdrop-blur-sm">
                <div className="text-center space-y-4">
                  <div className="text-6xl">💻</div>
                  <div className="text-white text-2xl font-bold">5+ Years</div>
                  <div className="text-emerald-400 text-lg">Experience</div>
                  <div className="text-green-400 text-xl font-semibold">
                    50+ Projects
                  </div>
                  <div className="text-gray-300 text-sm">Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Performance Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Skills & Expertise
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "⚛️",
                value: "React",
                label: "Frontend Framework",
                change: "Expert Level",
              },
              {
                icon: "🔷",
                value: "Next.js",
                label: "Full-Stack Framework",
                change: "Advanced",
              },
              {
                icon: "🐍",
                value: "Python",
                label: "Backend Language",
                change: "Proficient",
              },
              {
                icon: "💾",
                value: "MongoDB",
                label: "Database",
                change: "Advanced",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-emerald-800/50 p-6 rounded-2xl border border-emerald-500/20 backdrop-blur-sm hover:border-emerald-400/40 transition-all duration-300 hover:scale-105"
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-emerald-400 text-3xl font-bold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm mb-2">{stat.label}</div>
                  <div className="text-green-400 text-sm font-semibold">
                    {stat.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Featured Projects
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "E-Commerce Platform",
                tech: "React, Node.js, MongoDB",
                duration: "6 months",
                team: "5 developers",
                image: "🛒",
                category: "Full-Stack Web App",
              },
              {
                title: "AI Chat Application",
                tech: "Next.js, OpenAI API, PostgreSQL",
                duration: "4 months",
                team: "3 developers",
                image: "🤖",
                category: "AI Integration",
              },
              {
                title: "Portfolio Website",
                tech: "React, Tailwind CSS, Framer Motion",
                duration: "2 months",
                team: "Solo project",
                image: "🎨",
                category: "Personal Portfolio",
              },
              {
                title: "Task Management System",
                tech: "React, Express.js, MySQL",
                duration: "3 months",
                team: "4 developers",
                image: "✅",
                category: "Productivity Tool",
              },
              {
                title: "Real-time Dashboard",
                tech: "Next.js, Socket.io, Redis",
                duration: "5 months",
                team: "6 developers",
                image: "📊",
                category: "Analytics Platform",
              },
              {
                title: "Mobile App Backend",
                tech: "Node.js, Express, MongoDB",
                duration: "4 months",
                team: "3 developers",
                image: "📱",
                category: "API Development",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-emerald-800/50 p-6 rounded-2xl border border-emerald-500/20 backdrop-blur-sm hover:border-emerald-400/40 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <h3 className="text-white text-xl font-bold mb-2 text-center">
                  {project.title}
                </h3>
                <p className="text-emerald-400 text-sm mb-1 text-center">
                  {project.tech}
                </p>
                <p className="text-gray-400 text-xs mb-4 text-center">
                  {project.category}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Duration:</span>
                    <span className="text-white font-semibold">
                      {project.duration}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Team Size:</span>
                    <span className="text-white">{project.team}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Status:</span>
                    <span className="text-emerald-400 font-semibold">
                      Completed
                    </span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-green-700 transition-all duration-300 hover:scale-105">
                  View Project
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800 via-emerald-900 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Technical Skills
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎯",
                title: "Frontend Development",
                description: "React, Next.js, TypeScript, Tailwind CSS",
              },
              {
                icon: "⚙️",
                title: "Backend Development",
                description: "Node.js, Express, Python, Django",
              },
              {
                icon: "🗄️",
                title: "Database Management",
                description: "MongoDB, PostgreSQL, MySQL, Redis",
              },
              {
                icon: "🚀",
                title: "DevOps & Deployment",
                description: "Docker, AWS, Vercel, CI/CD",
              },
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-emerald-800/50 p-6 rounded-2xl border border-emerald-500/20 backdrop-blur-sm text-center hover:border-emerald-400/40 transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl mb-4">{skill.icon}</div>
                <h3 className="text-white text-lg font-bold mb-2">
                  {skill.title}
                </h3>
                <p className="text-white/70 text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800 via-emerald-900 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Career Timeline
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-emerald-800/50 p-8 rounded-3xl border border-emerald-500/20 backdrop-blur-sm">
            <div className="space-y-8">
              {[
                {
                  month: "2020",
                  action: "Junior Developer",
                  company: "Tech Startup",
                  role: "Full-Stack Development",
                },
                {
                  month: "2021",
                  action: "Mid-Level Developer",
                  company: "Digital Agency",
                  role: "React & Node.js Specialist",
                },
                {
                  month: "2022",
                  action: "Senior Developer",
                  company: "E-commerce Company",
                  role: "Lead Frontend Developer",
                },
                {
                  month: "2023",
                  action: "Full-Stack Developer",
                  company: "FinTech Startup",
                  role: "Full-Stack Development",
                },
                {
                  month: "2024",
                  action: "Current Position",
                  company: "Freelance",
                  role: "Senior Full-Stack Developer",
                },
              ].map((timeline, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-emerald-400 font-semibold">
                          {timeline.month}
                        </span>
                        <span className="text-white ml-3">
                          {timeline.action}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">
                          {timeline.company}
                        </div>
                        <div className="text-green-400 text-sm">
                          {timeline.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-emerald-900 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-gradient-to-br from-slate-800/50 to-emerald-800/50 p-12 rounded-3xl border border-emerald-500/20 backdrop-blur-sm">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Ready to Work Together?
            </h2>
            <p className="text-gray-300 text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              I'm passionate about creating innovative web solutions and always
              excited to take on new challenges. Let's discuss how we can bring
              your ideas to life.
            </p>
            <button className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 hover:scale-105 shadow-2xl">
              Get In Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
