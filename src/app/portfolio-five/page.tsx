export default function PortfolioFive() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-black">
      {/* Header Section */}
      <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 bg-gradient-to-br from-slate-800 via-red-900 to-slate-900 relative overflow-hidden">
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
                <span className="inline-block bg-gradient-to-r from-red-500/20 to-orange-600/20 text-red-400 text-sm font-semibold px-4 py-2 rounded-full border border-red-500/30 mb-4">
                  🌟 Creative Solutions Portfolio
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 md:mb-6 leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                  Waseem Shahzad
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light mb-6 md:mb-8 max-w-2xl lg:max-w-none mx-auto lg:mx-0 leading-relaxed">
                <span className="text-red-400 font-medium">
                  Innovative Web Developer
                </span>{" "}
                - Transforming ideas into exceptional digital experiences
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Creative Design</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span>Technical Excellence</span>
                </div>
              </div>

              <div className="w-24 md:w-32 lg:w-40 h-1 md:h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 mx-auto lg:mx-0 rounded-full shadow-lg"></div>
            </div>

            {/* Right Side - Portfolio Stats */}
            <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="bg-gradient-to-br from-red-500/20 to-orange-600/20 p-8 rounded-3xl border border-red-500/30 backdrop-blur-sm">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🌟</div>
                  <div className="text-white text-2xl font-bold">100%</div>
                  <div className="text-red-400 text-lg">
                    Client Satisfaction
                  </div>
                  <div className="text-green-400 text-xl font-semibold">
                    25+ Clients
                  </div>
                  <div className="text-gray-300 text-sm">Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Performance Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-red-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Key Achievements
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎯",
                value: "100%",
                label: "Client Satisfaction",
                change: "Consistent",
              },
              {
                icon: "⚡",
                value: "Fast",
                label: "Delivery Time",
                change: "2-4 weeks",
              },
              {
                icon: "🚀",
                value: "25+",
                label: "Projects Delivered",
                change: "On Time",
              },
              {
                icon: "💡",
                value: "Innovative",
                label: "Solutions",
                change: "Creative",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-red-800/50 p-6 rounded-2xl border border-red-500/20 backdrop-blur-sm hover:border-red-400/40 transition-all duration-300 hover:scale-105"
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-red-400 text-3xl font-bold mb-2">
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

      {/* Featured Creative Projects Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-red-900 via-slate-900 to-red-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Creative Project Showcase
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Interactive Dashboard",
                tech: "React, D3.js, WebGL",
                duration: "8 weeks",
                team: "Solo project",
                image: "📊",
                category: "Data Visualization",
              },
              {
                title: "3D Product Configurator",
                tech: "Three.js, React, WebGL",
                duration: "12 weeks",
                team: "3 developers",
                image: "🎨",
                category: "3D Web App",
              },
              {
                title: "Real-time Chat Platform",
                tech: "Socket.io, React, Node.js",
                duration: "6 weeks",
                team: "2 developers",
                image: "💬",
                category: "Communication Tool",
              },
              {
                title: "AI Image Generator",
                tech: "OpenAI API, React, Python",
                duration: "10 weeks",
                team: "Solo project",
                image: "🤖",
                category: "AI Application",
              },
              {
                title: "Virtual Reality Experience",
                tech: "WebXR, Three.js, React",
                duration: "16 weeks",
                team: "4 developers",
                image: "🥽",
                category: "VR Web App",
              },
              {
                title: "Blockchain Portfolio",
                tech: "Web3.js, React, Solidity",
                duration: "14 weeks",
                team: "3 developers",
                image: "⛓️",
                category: "DeFi Application",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-red-800/50 p-6 rounded-2xl border border-red-500/20 backdrop-blur-sm hover:border-red-400/40 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <h3 className="text-white text-xl font-bold mb-2 text-center">
                  {project.title}
                </h3>
                <p className="text-red-400 text-sm mb-1 text-center">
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
                    <span className="text-red-400 font-semibold">Live</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-red-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-red-600 hover:to-orange-700 transition-all duration-300 hover:scale-105">
                  View Demo
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Features Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800 via-red-900 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              What Makes Me Different
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎨",
                title: "Creative Vision",
                description: "Unique design perspectives",
              },
              {
                icon: "⚡",
                title: "Fast Execution",
                description: "Quick turnaround times",
              },
              {
                icon: "🔧",
                title: "Technical Expertise",
                description: "Cutting-edge technologies",
              },
              {
                icon: "🤝",
                title: "Client Focus",
                description: "Your success is my priority",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-red-800/50 p-6 rounded-2xl border border-red-500/20 backdrop-blur-sm text-center hover:border-red-400/40 transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-white text-lg font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Timeline Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-800 via-red-900 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Recent Project Timeline
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-red-800/50 p-8 rounded-3xl border border-red-500/20 backdrop-blur-sm">
            <div className="space-y-8">
              {[
                {
                  month: "Oct 2024",
                  action: "AI Chat App",
                  status: "Completed",
                  feedback: "Excellent",
                },
                {
                  month: "Nov 2024",
                  action: "3D Configurator",
                  status: "In Progress",
                  feedback: "On Track",
                },
                {
                  month: "Dec 2024",
                  action: "VR Experience",
                  status: "Planning",
                  feedback: "Ready to Start",
                },
                {
                  month: "Jan 2025",
                  action: "Blockchain App",
                  status: "Proposed",
                  feedback: "Client Approved",
                },
                {
                  month: "Feb 2025",
                  action: "Next Project",
                  status: "Available",
                  feedback: "Open for New Work",
                },
              ].map((timeline, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-red-400 font-semibold">
                          {timeline.month}
                        </span>
                        <span className="text-white ml-3">
                          {timeline.action}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">
                          {timeline.status}
                        </div>
                        <div className="text-green-400 text-sm">
                          {timeline.feedback}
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
      <section className="py-24 px-6 bg-gradient-to-br from-red-900 via-slate-900 to-black">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-gradient-to-br from-slate-800/50 to-red-800/50 p-12 rounded-3xl border border-red-500/20 backdrop-blur-sm">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-gray-300 text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Let's collaborate to bring your vision to life. I specialize in
              creating innovative, user-centric web applications that stand out
              from the crowd.
            </p>
            <button className="bg-gradient-to-r from-red-500 to-orange-600 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:from-red-600 hover:to-orange-700 transition-all duration-300 hover:scale-105 shadow-2xl">
              Start Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
